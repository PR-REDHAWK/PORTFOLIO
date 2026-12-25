"use client";

import { useState, useRef, useEffect, useCallback, FormEvent, KeyboardEvent } from "react";
import Link from "next/link";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const STARTER_PROMPTS = [
  "Summarize Priyanshu's tech stack",
  "Walk me through SentinelAI",
  "Hackathons & DSA highlights?",
  "How can I contact or hire him?",
];

const MAX_INPUT_CHARS = 800;

/**
 * Safely renders inline formatting (bold, code spans, internal/external links)
 * as React nodes without raw HTML injection.
 */
function renderInlineTokens(text: string): React.ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|(?:https?:\/\/[^\s),]+)|(?:\/projects\/[a-z0-9-]+)|(?:#(?:beginning|explorer|workshop|discovery|academy|horizon)))/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `tok-${keyIdx++}`;

    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={key} className="font-semibold text-gallery-ivory">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="font-mono text-[11px] px-1 py-0.5 bg-gallery-gold/10 border border-gallery-gold/20 text-gallery-parchment rounded-xs"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const isSafeExternal = /^https?:\/\//i.test(href);
        const isSafeInternal = href.startsWith("/") || href.startsWith("#");

        if (isSafeInternal) {
          nodes.push(
            <Link
              key={key}
              href={href.startsWith("#") ? `/${href}` : href}
              className="text-gallery-gold underline underline-offset-2 hover:text-gallery-ivory transition-colors"
            >
              {label}
            </Link>
          );
        } else if (isSafeExternal) {
          nodes.push(
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gallery-gold underline underline-offset-2 hover:text-gallery-ivory transition-colors"
            >
              {label}
            </a>
          );
        } else {
          nodes.push(label);
        }
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith("http://") || token.startsWith("https://")) {
      nodes.push(
        <a
          key={key}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gallery-gold underline underline-offset-2 hover:text-gallery-ivory transition-colors break-all"
        >
          {token}
        </a>
      );
    } else if (token.startsWith("/projects/")) {
      nodes.push(
        <Link
          key={key}
          href={token}
          className="text-gallery-gold underline underline-offset-2 hover:text-gallery-ivory transition-colors"
        >
          {token}
        </Link>
      );
    } else if (token.startsWith("#")) {
      nodes.push(
        <Link
          key={key}
          href={`/${token}`}
          className="text-gallery-gold underline underline-offset-2 hover:text-gallery-ivory transition-colors"
        >
          {token}
        </Link>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function FormattedMessage({ content }: { content: string }) {
  const lines = content.split("\n");

  return (
    <div className="space-y-1.5 text-[13px] leading-relaxed text-gallery-parchment/95">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={index} className="h-1" aria-hidden="true" />;
        }

        const bulletMatch = /^[-*•]\s+(.*)$/.exec(trimmed);
        if (bulletMatch) {
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span className="text-gallery-gold text-[10px] mt-1 shrink-0" aria-hidden="true">
                ◆
              </span>
              <span>{renderInlineTokens(bulletMatch[1])}</span>
            </div>
          );
        }

        return <p key={index}>{renderInlineTokens(trimmed)}</p>;
      })}
    </div>
  );
}

export function PortfolioConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openDrawer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsRendered(true);
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    closeTimerRef.current = window.setTimeout(
      () => {
        setIsRendered(false);
        closeTimerRef.current = null;
        triggerRef.current?.focus();
      },
      reducedMotion ? 0 : 340
    );
  }, []);

  // Scroll smoothly to latest message while chatting
  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isStreaming, isOpen]);

  // Focus input when opening drawer
  useEffect(() => {
    if (isOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 140);
      return () => window.clearTimeout(id);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDrawer]);

  // Abort active request and clear animation timers if component unmounts
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim().slice(0, MAX_INPUT_CHARS);
      if (!text || isStreaming) return;

      setError(null);
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: text,
      };
      const assistantId = `assistant-${Date.now()}`;
      const assistantPlaceholder: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
      };

      const nextHistory = [...messages, userMessage];
      setMessages([...nextHistory, assistantPlaceholder]);
      setInput("");
      setIsStreaming(true);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextHistory.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          let errMsg = "Unable to get a response right now.";
          try {
            const payload = (await response.json()) as { error?: string };
            if (payload.error) errMsg = payload.error;
          } catch {
            // Fall back to generic message
          }
          setMessages((prev) => prev.filter((m) => m.id !== assistantId));
          setError(errMsg);
          setIsStreaming(false);
          abortControllerRef.current = null;
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          const snapshot = accumulated;
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: snapshot } : m))
          );
        }

        if (!accumulated.trim()) {
          setMessages((prev) => prev.filter((m) => m.id !== assistantId));
          setError("No response was received. Please try asking again.");
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          setMessages((prev) =>
            prev.filter((m) => m.id !== assistantId || m.content.trim().length > 0)
          );
        } else {
          setMessages((prev) => prev.filter((m) => m.id !== assistantId));
          setError("Network error while contacting the concierge.");
        }
      } finally {
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [isStreaming, messages]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleClear = () => {
    if (isStreaming) {
      stopStreaming();
    }
    setMessages([]);
    setError(null);
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
      {/* Collapsed Floating Trigger — stays mounted during transitions so drawer emerges from / minimizes into it */}
      {!isRendered && (
        <button
          ref={triggerRef}
          type="button"
          onClick={openDrawer}
          data-state={isOpen ? "hidden" : "visible"}
          aria-expanded={false}
          aria-controls="portfolio-concierge-drawer"
          aria-label="Open AI portfolio concierge"
          className="concierge-trigger gallery-btn-primary rounded-[1px] px-4 py-2.5 inline-flex items-center gap-2.5 cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
        >
          <span className="text-gallery-gold text-[10px] leading-none" aria-hidden="true">
            ◆
          </span>
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-gallery-ivory">
            Ask AI
          </span>
          <span
            className="concierge-pulse-dot w-1.5 h-1.5 rounded-full bg-gallery-gold/90 animate-pulse"
            aria-hidden="true"
          />
        </button>
      )}

      {/* Expanded Floating Chatbot Drawer */}
      {isRendered && (
        <section
          id="portfolio-concierge-drawer"
          role="dialog"
          aria-label="Exhibition Concierge AI Chatbot"
          data-state={isOpen ? "open" : "closed"}
          style={{
            background:
              "linear-gradient(155deg, rgba(20, 17, 13, 0.58) 0%, rgba(11, 10, 8, 0.68) 55%, rgba(20, 16, 11, 0.56) 100%)",
            boxShadow:
              "0 24px 64px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(200, 164, 97, 0.22)",
          }}
          className="concierge-drawer w-[calc(100vw-2.5rem)] sm:w-[380px] h-[min(510px,calc(100svh-5.5rem))] flex flex-col backdrop-blur-xl border border-gallery-gold/30 rounded-[1px] relative overflow-hidden"
        >
          {/* Gilded opposite-corner reticle accents matching gallery plaques */}
          <span
            className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t border-l border-gallery-gold/80 z-20"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gallery-gold/80 z-20"
            aria-hidden="true"
          />

          {/* Subtle top gold hairline accent */}
          <div
            className="h-px w-full bg-gradient-to-r from-transparent via-gallery-gold/75 to-transparent shrink-0"
            aria-hidden="true"
          />

          {/* Drawer Header */}
          <header className="px-4 py-3 border-b border-gallery-gold/20 flex items-center justify-between gap-3 shrink-0 bg-[#0e0c09]/35">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-gallery-gold text-[10px] leading-none" aria-hidden="true">
                  ◆
                </span>
                <h2 className="font-serif text-lg font-semibold text-gallery-ivory tracking-wide truncate drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                  Exhibition Concierge
                </h2>
              </div>
              <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-gallery-stone/85 mt-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                Ask about Priyanshu&apos;s work &amp; skills
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="gallery-btn-wipe font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 text-gallery-stone bg-[#0e0c09]/35 border border-gallery-gold/22 rounded-[1px] cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
                >
                  <span>Clear</span>
                </button>
              )}
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close AI concierge"
                className="gallery-btn-wipe w-7 h-7 flex items-center justify-center text-gallery-stone bg-[#0e0c09]/35 border border-gallery-gold/22 rounded-[1px] cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
              >
                <span className="text-sm leading-none" aria-hidden="true">
                  ✕
                </span>
              </button>
            </div>
          </header>

          {/* Messages / Welcome Body */}
          <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3.5">
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="p-3 border border-gallery-gold/20 bg-[#100d09]/40 backdrop-blur-xs rounded-[1px] space-y-1.5">
                  <p className="text-xs text-gallery-parchment/95 leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                    Welcome. Ask me anything about Priyanshu Panwar&apos;s projects, system
                    architectures, competitive programming, or background.
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gallery-gold/95 block drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                    Suggested Questions
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="gallery-btn-wipe text-left px-3 py-2 text-xs text-gallery-parchment/95 bg-[#100d09]/35 border border-gallery-gold/22 rounded-[1px] flex items-center justify-between gap-2 cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
                      >
                        <span>{prompt}</span>
                        <span className="text-gallery-gold text-[10px] shrink-0" aria-hidden="true">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => {
                const isLast = idx === messages.length - 1;
                const showCaret = isStreaming && isLast && msg.role === "assistant";

                if (msg.role === "user") {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] px-3 py-2 bg-gallery-gold/16 backdrop-blur-xs border border-gallery-gold/35 rounded-[1px] text-[13px] text-gallery-ivory leading-relaxed whitespace-pre-wrap break-words drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[92%] px-3 py-2.5 bg-[#0e0c09]/48 backdrop-blur-xs border border-gallery-gold/22 rounded-[1px] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
                      {msg.content ? (
                        <FormattedMessage content={msg.content} />
                      ) : (
                        <span className="font-mono text-[11px] text-gallery-stone/85">
                          Thinking...
                        </span>
                      )}
                      {showCaret && msg.content && (
                        <span
                          className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-gallery-gold animate-pulse"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {error && (
              <div
                role="alert"
                className="px-3 py-2 text-xs text-[#f6c4c4] bg-[#3c1518]/65 backdrop-blur-xs border border-[#9e2a2b]/70 rounded-[1px]"
              >
                {error}
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-gallery-gold/20 bg-[#0e0c09]/35 shrink-0 space-y-2"
          >
            <div className="flex items-end gap-2">
              <label htmlFor="concierge-input" className="sr-only">
                Ask a question about Priyanshu Panwar
              </label>
              <textarea
                id="concierge-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about projects, skills, or contact..."
                rows={1}
                maxLength={MAX_INPUT_CHARS}
                disabled={isStreaming}
                className="flex-1 resize-none bg-[#0b0a08]/45 backdrop-blur-xs border border-gallery-gold/25 focus:border-gallery-gold/70 rounded-[1px] px-3 py-2 text-xs text-gallery-ivory placeholder:text-gallery-stone/55 focus:outline-hidden disabled:opacity-60 max-h-24 transition-colors"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  className="gallery-btn-wipe gallery-btn-crimson px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] bg-[#3c1518]/75 border border-[#9e2a2b]/80 rounded-[1px] text-gallery-ivory shrink-0 cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
                >
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="gallery-btn-primary rounded-[1px] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] disabled:opacity-40 disabled:pointer-events-none shrink-0 cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-gallery-gold"
                >
                  <span>Send</span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-gallery-stone/70 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
              <span>Grounded on portfolio data · Groq AI</span>
              {input.length > MAX_INPUT_CHARS - 120 && (
                <span>
                  {input.length}/{MAX_INPUT_CHARS}
                </span>
              )}
            </div>
          </form>
        </section>
      )}
    </div>
  );
}
