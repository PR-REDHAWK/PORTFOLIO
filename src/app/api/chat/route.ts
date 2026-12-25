import { buildPortfolioSystemPrompt } from "@/lib/chatbot-context";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_GROQ_MODEL = "openai/gpt-oss-20b";

const MAX_HISTORY_MESSAGES = 10;
const MAX_MESSAGE_CHARS = 800;
const MAX_COMPLETION_TOKENS = 1024;

// Sliding-window in-memory rate limit: 20 requests per 10 minutes per IP
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const ipRequestLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  // Periodic cleanup to keep the map bounded
  if (ipRequestLog.size > 500) {
    for (const [key, timestamps] of ipRequestLog.entries()) {
      const fresh = timestamps.filter((t) => t > windowStart);
      if (fresh.length === 0) {
        ipRequestLog.delete(key);
      } else {
        ipRequestLog.set(key, fresh);
      }
    }
  }

  const timestamps = (ipRequestLog.get(ip) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = timestamps[0];
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeMessages(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) {
    return null;
  }

  const sanitized: ChatMessage[] = [];
  for (const item of raw.slice(-MAX_HISTORY_MESSAGES)) {
    if (!item || typeof item !== "object") {
      return null;
    }
    const candidate = item as { role?: unknown; content?: unknown };
    if (candidate.role !== "user" && candidate.role !== "assistant") {
      return null;
    }
    if (typeof candidate.content !== "string") {
      return null;
    }
    const trimmed = candidate.content.trim();
    if (!trimmed) {
      continue;
    }
    sanitized.push({
      role: candidate.role,
      content: trimmed.slice(0, MAX_MESSAGE_CHARS),
    });
  }

  if (sanitized.length === 0) {
    return null;
  }

  // Ensure the latest turn is from the user
  if (sanitized[sanitized.length - 1].role !== "user") {
    return null;
  }

  return sanitized;
}

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "AI Concierge is not configured yet. Add GROQ_API_KEY to your environment variables.",
      },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(request);
  const { allowed, retryAfterSec } = checkRateLimit(clientIp);
  if (!allowed) {
    return Response.json(
      {
        error: `Too many requests. Please wait ${retryAfterSec} seconds before asking again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSec) },
      }
    );
  }

  let body: { messages?: unknown };
  try {
    body = (await request.json()) as { messages?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const messages = sanitizeMessages(body.messages);
  if (!messages) {
    return Response.json(
      { error: "Please provide a valid message history ending with a user message." },
      { status: 400 }
    );
  }

  const model = process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL;
  const systemPrompt = buildPortfolioSystemPrompt();

  const requestPayload: Record<string, unknown> = {
    model,
    messages: [{ role: "system", content: systemPrompt }, ...messages],
    temperature: 0.3,
    max_completion_tokens: MAX_COMPLETION_TOKENS,
    stream: true,
  };

  if (model.startsWith("openai/gpt-oss")) {
    requestPayload.reasoning_effort = "low";
  }

  let groqResponse: Response;
  try {
    groqResponse = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(requestPayload),
      signal: request.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return new Response(null, { status: 499 });
    }
    return Response.json(
      { error: "Unable to reach the AI service right now. Please try again." },
      { status: 502 }
    );
  }

  if (!groqResponse.ok || !groqResponse.body) {
    const status = groqResponse.status;
    let errorMessage = "AI service returned an unexpected error.";
    if (status === 401) {
      errorMessage = "Invalid Groq API key configuration.";
    } else if (status === 429) {
      errorMessage = "AI rate limit reached. Please try again in a moment.";
    }
    return Response.json({ error: errorMessage }, { status: status >= 400 ? status : 502 });
  }

  const upstreamBody = groqResponse.body;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstreamBody.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line || !line.startsWith("data:")) continue;

            const payload = line.slice(5).trim();
            if (payload === "[DONE]") {
              controller.close();
              return;
            }

            try {
              const parsed = JSON.parse(payload) as {
                choices?: Array<{ delta?: { content?: string } }>;
              };
              const delta = parsed.choices?.[0]?.delta?.content;
              if (delta) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // Ignore malformed partial SSE frames
            }
          }
        }
        controller.close();
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          controller.close();
        } else {
          controller.error(err);
        }
      } finally {
        reader.releaseLock();
      }
    },
    cancel() {
      upstreamBody.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}
