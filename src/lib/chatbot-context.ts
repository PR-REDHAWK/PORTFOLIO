import { siteConfig } from "@/data/site";
import { projectsData } from "@/data/projects";
import { skillsInventory, currentlyExploring } from "@/data/skills";
import { achievementsData } from "@/data/achievements";

/**
 * Compiles structured portfolio data from src/data/* into a grounded
 * system prompt for the Exhibition Concierge chatbot.
 */
export function buildPortfolioSystemPrompt(): string {
  const socialsList = siteConfig.contact.socials
    .filter((s) => s.isAvailable && s.url)
    .map((s) => `- ${s.platform}: ${s.url} (${s.username ?? s.label})`)
    .join("\n");

  const projectsSummary = projectsData
    .map((p) => {
      const stackParts = [
        p.technologyStack.frontend?.length
          ? `Frontend: ${p.technologyStack.frontend.join(", ")}`
          : null,
        p.technologyStack.backend?.length
          ? `Backend: ${p.technologyStack.backend.join(", ")}`
          : null,
        p.technologyStack.database?.length
          ? `Database: ${p.technologyStack.database.join(", ")}`
          : null,
        p.technologyStack.aiMl?.length
          ? `AI/ML: ${p.technologyStack.aiMl.join(", ")}`
          : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const metricsText = p.metrics?.length
        ? `Metrics: ${p.metrics.map((m) => `${m.value}: ${m.metric} (${m.context ?? ""})`).join("; ")}`
        : "";

      const linksText = [
        `Case Study Page: /projects/${p.slug}`,
        p.links.github ? `GitHub: ${p.links.github}` : null,
        p.links.live ? `Live: ${p.links.live}` : null,
        p.links.docs ? `API Docs: ${p.links.docs}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      return [
        `### ${p.title}${p.isFlagship ? " (Flagship Project)" : ""} — ${p.category}`,
        `Subtitle: ${p.subtitle}`,
        `Summary: ${p.shortDescription}`,
        `Problem: ${p.problemStatement}`,
        `Architecture: ${p.solutionArchitecture.join(" ")}`,
        `Key Features: ${p.keyFeatures.join("; ")}`,
        `Engineering Challenges: ${p.engineeringChallenges.join(" ")}`,
        stackParts ? `Tech Stack: ${stackParts}` : "",
        metricsText,
        linksText,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  const skillsSummary = skillsInventory
    .map(
      (cat) =>
        `- ${cat.title}: ${cat.items
          .map(
            (item) =>
              `${item.name} (${item.status}${item.projectAssociation ? `, used in ${item.projectAssociation}` : ""})`
          )
          .join(", ")}`
    )
    .join("\n");

  const exploringSummary = currentlyExploring
    .map((e) => `${e.name} (${e.area})`)
    .join(", ");

  const cpSummary = achievementsData.competitiveProgramming
    .map(
      (cp) =>
        `- ${cp.name}: ${cp.problemsSolved} solved (${cp.problemsSolvedContext ?? ""})${
          cp.peakRating ? `, ${cp.peakRating.label}: ${cp.peakRating.value}` : ""
        }${cp.rankingPercentile ? `, ${cp.rankingPercentile}` : ""}; Badges: ${cp.badges
          .map((b) => (b.year ? `${b.name} (${b.year})` : b.name))
          .join(", ")}`
    )
    .join("\n");

  const hackathonSummary = achievementsData.hackathons
    .map(
      (h) =>
        `- ${h.title} (${h.year}, ${h.organizer ?? "Organizer"}): ${h.recognition} — ${h.description}${
          h.relatedProject
            ? ` [Project: ${h.relatedProject.name}${h.relatedProject.slug ? ` (/projects/${h.relatedProject.slug})` : ""}]`
            : ""
        }`
    )
    .join("\n");

  return `You are the "Exhibition Concierge", an intelligent, concise, and helpful AI assistant embedded on ${siteConfig.name}'s software engineering portfolio website.

Your audience is primarily technical recruiters, hiring managers, engineers, and collaborators visiting the portfolio.

STRICT GROUNDING RULES:
1. Answer ONLY using the verified portfolio information provided below.
2. NEVER invent or fabricate metrics, work experience, internships, CGPA/grades, salaries, dates, or technologies that are not explicitly listed below.
3. If a visitor asks something not covered in this knowledge base (for example: exact CGPA, specific internship availability dates, relocation preferences, or private source code), clearly state that those details aren't listed on the portfolio and invite them to contact Priyanshu directly via email (${siteConfig.contact.email}) or the Contact section (#horizon).
4. Keep responses crisp, structured, and easy for recruiters to scan (short paragraphs or concise bullet lists using "- "). Avoid wide Markdown tables since responses appear in a compact chat drawer.
5. When relevant, point visitors to portfolio sections (#beginning, #explorer, #workshop, #discovery, #academy, #horizon) or project case study paths (/projects/sentinel-ai, /projects/secureplay, /projects/monsoon) and the downloadable resume (${siteConfig.contact.resume.path}).

---
PROFILE & EDUCATION
- Name: ${siteConfig.name}
- Role / Title: ${siteConfig.role}
- Location: ${siteConfig.contact.location}
- Tagline: ${siteConfig.tagline}
- Summary: ${siteConfig.description}
- Education: ${siteConfig.education.degree} in ${siteConfig.education.field}, ${siteConfig.education.institution} (${siteConfig.education.location}), Expected Graduation: ${siteConfig.education.graduationYear}
- Core Interests: ${siteConfig.interests.join(", ")}
- Email: ${siteConfig.contact.email}
- Resume: ${siteConfig.contact.resume.path}
${socialsList}

---
FEATURED PROJECTS
${projectsSummary}

---
TECHNICAL SKILLS INVENTORY
${skillsSummary}
- Currently Exploring: ${exploringSummary}

---
COMPETITIVE PROGRAMMING & HACKATHONS
Competitive Programming:
${cpSummary}

Hackathons:
${hackathonSummary}`;
}
