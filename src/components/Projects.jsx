/**
 * Projects links
 * - Set `liveUrl` to your public demo (Vercel, Netlify, etc.) → shows “Live demo”.
 * - Leave `liveUrl: ''` for GitHub-only projects → only “View repository” shows.
 */
const GITHUB_USER = "Rai-jal";

const CURRENT_PROJECT = {
  id: "trashgo",
  title: "TrashGo",
  subtitle: "Waste management platform",
  insight:
    "Digital coordination for households, businesses, and collectors—pickup requests and clearer flows, shaped by surveys and Figma-first UX.",
  tech: ["Figma", "Service design", "UX research", "Sustainability"],
  image: "https://placehold.co/800x450/0a0a0a/737373?text=TrashGo",
  repoUrl: `https://github.com/Rai-jal/waitlist-trashgo`,
  liveUrl: "https://trashgosl.com/", // add public demo when deployed, e.g. 'https://trashgo.vercel.app'
};

const OTHER_PROJECTS = [
  {
    id: "tydline",
    title: "Tydline",
    subtitle: "AI shipment platform",
    insight:
      "AI-powered tracking and automation so shippers get real-time visibility and less friction in logistics.",
    tech: ["AI", "Logistics", "User research"],
    image: "https://placehold.co/600x340/0a0a0a/737373?text=Tydline",
    repoUrl: `https://github.com/Rai-jal/Tydline-Backend`,
    liveUrl: "https://www.tydline.com/", // set if you have a deployed frontend
  },
  {
    id: "finder",
    title: "Finder",
    subtitle: "AI opportunity matching",
    insight:
      "Matches startups to relevant opportunities and eases applications—built from founder interviews on overload and complexity.",
    tech: ["AI", "Startups", "Product"],
    image: "https://placehold.co/600x340/0a0a0a/737373?text=Finder",
    repoUrl: `https://github.com/${GITHUB_USER}/Finder-MVP`,
    liveUrl: "https://finder-founder.base44.app/", // set if hosted
  },
  {
    id: "insurx",
    title: "InsurX",
    subtitle: "AI risk for insurance",
    insight:
      "Data-driven risk prediction for pre-onboarding, focused on climate and property uncertainty.",
    tech: ["AI / ML", "Insurance", "Research"],
    image: "https://placehold.co/600x340/0a0a0a/737373?text=InsurX",
    repoUrl: `https://github.com/TeeMeeLehin/insurx-frontend`,
    liveUrl: "", // set if frontend is public
  },
  {
    id: "aplus",
    title: "A+Creation",
    subtitle: "AI dissertation support",
    insight:
      "Writing help, structure, and supervisor collaboration for students navigating long-form research.",
    tech: ["AI", "EdTech", "Collaboration"],
    image: "https://placehold.co/600x340/0a0a0a/737373?text=A%2BCreation",
    repoUrl: `https://github.com/Rai-jal/SSDS`,
    liveUrl: "", // repository only — no public demo yet
  },
  {
    id: "whcs",
    title: "WHCS",
    subtitle: "Women’s health access",
    insight:
      "Multi-access healthcare concept for low-resource settings—simple, inclusive paths to information.",
    tech: ["Accessibility", "Healthcare", "Research"],
    image: "https://placehold.co/600x340/0a0a0a/737373?text=WHCS",
    repoUrl: `https://github.com/Rai-jal/rural-health-platform`,
    liveUrl: "", // repository only — no public demo yet
  },
];

function hasUrl(url) {
  return Boolean(url && String(url).trim());
}

function ProjectLinks({ repoUrl, liveUrl }) {
  const showLive = hasUrl(liveUrl);
  const showRepo = hasUrl(repoUrl);

  if (!showLive && !showRepo) return null;

  return (
    <div className="flex flex-wrap gap-3 mt-4">
      {showLive && (
        <a
          href={liveUrl.trim()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground no-underline transition-colors hover:opacity-90"
        >
          Live demo
        </a>
      )}
      {showRepo && (
        <a
          href={repoUrl.trim()}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium no-underline transition-colors ${
            showLive
              ? "border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground"
              : "bg-primary text-primary-foreground hover:opacity-90"
          }`}
        >
          View repository
        </a>
      )}
    </div>
  );
}

function Projects() {
  return (
    <div className="section-padding bg-card">
      <div className="container-wide">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
          Projects
        </h2>

        <article className="mt-10 rounded-xl border border-border bg-background overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative aspect-video md:aspect-auto md:min-h-[260px] bg-muted">
              <img
                src={CURRENT_PROJECT.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1">
                Main project
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground">
                {CURRENT_PROJECT.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-0.5">
                {CURRENT_PROJECT.subtitle}
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {CURRENT_PROJECT.insight}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {CURRENT_PROJECT.tech.map((t) => (
                  <span key={t} className="text-xs text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <ProjectLinks
                repoUrl={CURRENT_PROJECT.repoUrl}
                liveUrl={CURRENT_PROJECT.liveUrl}
              />
            </div>
          </div>
        </article>

        <div className="mt-12">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-6">
            Other projects
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {OTHER_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-border bg-background overflow-hidden transition-colors hover:border-foreground/20"
              >
                <div className="relative aspect-video bg-muted">
                  <img
                    src={project.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {project.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {project.insight}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ProjectLinks
                    repoUrl={project.repoUrl}
                    liveUrl={project.liveUrl}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
