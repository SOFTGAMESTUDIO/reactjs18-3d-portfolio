import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";

import { styles } from "../../constants/styles";
import { config } from "../../constants/config";
import {
  experiences,
  expertiseAreas,
  philosophyPillars,
  technologies,
} from "../../constants";
import { SkillGlassCube } from "../canvas/Ball";
import { useManagedForm } from "../../lib/formHandler";

const EarthCanvas = lazy(() => import("../canvas/Earth"));

type TSectionKey =
  | "about"
  | "experience"
  | "tools"
  | "expertise"
  | "philosophy"
  | "contact";

type TOverviewItem = {
  id: TSectionKey;
  index: string;
  title: string;
  summary: string;
  meta: string;
  keywords: string;
  enabled: boolean;
};

type TSkillCategory = "All" | "Quality" | "Analytics" | "Operations";

const SKILL_CATEGORIES: TSkillCategory[] = [
  "All",
  "Quality",
  "Analytics",
  "Operations",
];

const SKILL_META: Record<
  string,
  { category: Exclude<TSkillCategory, "All">; application: string; description: string }
> = {
  "Six Sigma – Yellow Belt": {
    category: "Quality",
    application: "Process improvement",
    description: "Waste reduction, efficiency, and quality management principles.",
  },
  "Microsoft Excel": {
    category: "Analytics",
    application: "Data analysis & reporting",
    description: "Spreadsheets, formulas, data analysis, and KPI tracking.",
  },
  "Microsoft PowerPoint": {
    category: "Operations",
    application: "Business presentations",
    description: "Performance reviews, management updates, and operational decks.",
  },
  "Microsoft Power BI": {
    category: "Analytics",
    application: "Dashboards & visualization",
    description: "Interactive dashboards, KPI tracking, and visual analysis.",
  },
  "Quality Calibrations": {
    category: "Quality",
    application: "Evaluation consistency",
    description: "Internal and external calibrations for scoring consistency.",
  },
  "MIS & Reporting": {
    category: "Operations",
    application: "Operational tracking",
    description: "Operational reports, summaries, and management dashboards.",
  },
  "Root Cause Analysis": {
    category: "Quality",
    application: "Issue resolution",
    description: "Finding root causes (5 Whys) and building corrective plans.",
  },
  "KPI & Performance": {
    category: "Analytics",
    application: "Target monitoring",
    description: "Tracking productivity, quality, adherence, and shrinkage.",
  },
  "DMAIC Methodology": {
    category: "Quality",
    application: "Structured improvement",
    description: "Define, Measure, Analyze, Improve, and Control workflow.",
  },
  "CAPA & Audits": {
    category: "Operations",
    application: "Compliance governance",
    description: "Corrective and preventive actions with routine quality audits.",
  },
};

function AboutPanel() {
  const closingQuote = config.about.paragraphs[config.about.paragraphs.length - 1];
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-7">
        <p className="text-[15px] leading-[1.7] text-cream-muted">
          Results-driven Operations and People Management professional with 5+ years across Customer Service, Backend Operations, Insurance Operations, Client Relationship Management, and Quality Assurance.
        </p>
        <p className="text-[15px] leading-[1.7] text-cream-muted">
          Currently Team Manager at {config.html.currentCompany}, leading 20+ professionals, coaching talent, maintaining client alignment, and improving workflows through data and Six Sigma principles. Bachelor of Commerce (B.Com), Panjab University.
        </p>
      </div>
      <div className="quiet-card flex items-center rounded-xl p-5 lg:col-span-5">
        <p className="font-serif text-[19px] font-medium leading-[1.45] text-gold">
          &ldquo;{closingQuote}&rdquo;
        </p>
      </div>
    </div>
  );
}

function ExperiencePanel() {
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {experiences.map((role) => {
        const isCurrent = role.roleNumber === "01";
        const isExpanded = expandedRole === role.roleNumber;
        const limit = isCurrent ? 5 : 4;
        const points = isExpanded ? role.points : role.points.slice(0, limit);
        const hidden = role.points.length - limit;

        return (
          <div key={role.roleNumber} className="quiet-card rounded-xl p-5">
            <div className="flex flex-wrap items-center gap-2">
              {isCurrent ? (
                <span className="rounded-md bg-teal-container px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase text-teal">
                  Current role
                </span>
              ) : (
                <span className="rounded-md border border-outline-warm/60 bg-surface-low px-2.5 py-0.5 font-mono text-[11px] text-gold">
                  {role.roleNumber}
                </span>
              )}
              <span className="font-mono text-[11px] text-secondary">
                {role.date}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <img
                src={role.icon}
                alt={role.companyName}
                className="h-9 w-9 shrink-0 object-contain"
              />
              <div>
                <h4 className="font-serif text-[22px] font-semibold leading-tight text-cream">
                  {role.title}
                </h4>
                <p className="text-[13px] font-medium text-gold">
                  {role.companyName}
                </p>
              </div>
            </div>

            <p className="mt-3 text-[13.5px] leading-relaxed text-cream-muted">
              {role.summary}
            </p>

            <ul className="ml-4 mt-3 list-disc space-y-1.5">
              {points.map((point) => (
                <li
                  key={point}
                  className="text-[13px] leading-relaxed text-cream/90"
                >
                  {point}
                </li>
              ))}
            </ul>

            {hidden > 0 && (
              <button
                type="button"
                onClick={() =>
                  setExpandedRole(isExpanded ? null : role.roleNumber)
                }
                className="mt-3 rounded-md border border-outline-warm/60 bg-surface-low px-3 py-1.5 font-mono text-[11px] font-medium text-gold transition-colors hover:border-gold/60 hover:bg-surface-high"
              >
                {isExpanded ? "Show less" : `Show ${hidden} more`}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SkillsPanel() {
  const [category, setCategory] = useState<TSkillCategory>("All");
  const [activeName, setActiveName] = useState(technologies[0].name);

  const items = useMemo(
    () =>
      technologies.map((tech) => ({
        name: tech.name,
        icon: tech.icon,
        ...(SKILL_META[tech.name] ?? {
          category: "Operations" as const,
          application: "Operations",
          description: "",
        }),
      })),
    []
  );

  const filtered =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  const active =
    filtered.find((item) => item.name === activeName) ?? filtered[0] ?? items[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`min-h-[36px] rounded-lg border px-3.5 py-1 text-[12.5px] font-medium transition-colors duration-150 ${
              category === cat
                ? "border-gold bg-gold text-on-gold"
                : "border-outline-warm/60 bg-surface-card text-cream-muted hover:border-gold/50 hover:text-cream"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] text-secondary">
        Drag any glass cube to roll it in 3D. Tap to inspect. Double-click to reset.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {filtered.map((skill, idx) => (
          <SkillGlassCube
            key={skill.name}
            icon={skill.icon}
            name={skill.name}
            accent={idx % 2 === 0 ? "red" : "blue"}
            active={skill.name === active.name}
            onClick={() => setActiveName(skill.name)}
          />
        ))}
      </div>

      <div className="quiet-card mt-4 flex flex-col gap-2.5 rounded-xl px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src={active.icon} alt="" className="h-8 w-8 object-contain" />
          <div>
            <p className="label-sm text-teal">{active.category}</p>
            <p className="text-[15px] font-semibold text-cream">{active.name}</p>
          </div>
        </div>
        <p className="max-w-lg text-[13.5px] text-cream-muted">
          {active.description}
        </p>
      </div>
    </div>
  );
}

function ExpertisePanel() {
  return (
    <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {expertiseAreas.map((area) => (
        <div key={area.title} className="quiet-card rounded-xl p-4 sm:p-5">
          <h4 className="font-serif text-[20px] font-semibold leading-snug text-cream">
            {area.title}
          </h4>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {area.items.map((item) => (
              <span
                key={item}
                className="rounded-md border border-outline-warm/45 bg-surface-low px-2.5 py-1 text-[12px] text-cream-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function LeadershipPanel() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {philosophyPillars.map((pillar) => (
          <div key={pillar.title} className="quiet-card rounded-xl p-4">
            <span className="font-mono text-[11px] font-medium text-gold">
              {pillar.tag}
            </span>
            <h4 className="mt-1 font-serif text-[18px] font-semibold text-cream">
              {pillar.title}
            </h4>
            <p className="mt-1 text-[12.5px] leading-snug text-cream-muted">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-3.5 lg:grid-cols-12">
        <div className="quiet-card rounded-xl p-4 sm:p-5 lg:col-span-7">
          <p className="label-sm text-teal">Key strengths</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {config.philosophy.strengths.map((s) => (
              <span
                key={s}
                className="rounded-md border border-outline-warm/45 bg-surface-low px-2.5 py-1 text-[12px] text-cream"
              >
                {s.replace(/\.$/, "")}
              </span>
            ))}
          </div>
        </div>
        <div className="quiet-card rounded-xl p-4 sm:p-5 lg:col-span-5">
          <p className="label-sm text-terracotta">Vision</p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-cream-muted">
            {config.philosophy.visionParagraphs[0]}
          </p>
        </div>
      </div>
    </div>
  );
}

function ConnectPanel() {
  // Single form handler: edit `src/lib/formHandler.ts` or `.env` to configure globally.
  const form = useManagedForm("contact");
  const { links } = config;
  const hasLinks = Boolean(
    links.email || links.phone || links.linkedin || links.location
  );

  return (
    <div className="relative overflow-hidden rounded-xl border border-outline-warm/40 bg-surface-lowest">
      {/* Dotted Monochrome Globe strictly as subtle BACKGROUND behind the form */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <EarthCanvas />
        </Suspense>
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-surface-lowest/90 via-surface-lowest/70 to-surface-lowest/85" />

      <div className="relative z-10 grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="text-[14.5px] leading-relaxed text-cream-muted">
            {config.contact.intro}
          </p>

          <div className="quiet-card rounded-xl p-4">
            <p className="label-sm text-secondary">Education</p>
            <p className="mt-1.5 text-[15px] font-semibold text-cream">
              Bachelor of Commerce (B.Com)
            </p>
            <p className="text-[13px] text-cream-muted">Panjab University</p>
          </div>

          {hasLinks && (
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
              {links.email && (
                <a
                  href={`mailto:${links.email}`}
                  className="text-cream hover:text-gold"
                >
                  {links.email}
                </a>
              )}
              {links.phone && (
                <a
                  href={`tel:${links.phone.replace(/\s+/g, "")}`}
                  className="font-mono text-cream hover:text-gold"
                >
                  {links.phone}
                </a>
              )}
              {links.linkedin && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream hover:text-gold"
                >
                  LinkedIn
                </a>
              )}
              {links.location && (
                <span className="text-secondary">{links.location}</span>
              )}
            </div>
          )}
        </div>

        <form
          onSubmit={form.handleSubmit}
          noValidate
          className="flex flex-col gap-3 lg:col-span-7"
        >
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.values.website}
              onChange={form.handleChange}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-[12.5px] font-medium text-cream"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.values.name}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                aria-invalid={Boolean(form.errors.name)}
                aria-describedby={
                  form.errors.name ? "contact-name-error" : undefined
                }
                placeholder="Your full name"
                className={`min-h-[44px] w-full rounded-lg border bg-primary/90 px-3.5 py-2 text-[16px] text-cream placeholder:text-secondary/70 outline-none focus:border-gold sm:text-[14px] ${
                  form.errors.name
                    ? "border-terracotta"
                    : "border-outline-warm/65"
                }`}
              />
              {form.errors.name && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="mt-1 text-[12px] text-terracotta"
                >
                  {form.errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-[12.5px] font-medium text-cream"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.values.email}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                aria-invalid={Boolean(form.errors.email)}
                aria-describedby={
                  form.errors.email ? "contact-email-error" : undefined
                }
                placeholder="you@company.com"
                className={`min-h-[44px] w-full rounded-lg border bg-primary/90 px-3.5 py-2 text-[16px] text-cream placeholder:text-secondary/70 outline-none focus:border-gold sm:text-[14px] ${
                  form.errors.email
                    ? "border-terracotta"
                    : "border-outline-warm/65"
                }`}
              />
              {form.errors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1 text-[12px] text-terracotta"
                >
                  {form.errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-topic"
              className="mb-1 block text-[12.5px] font-medium text-cream"
            >
              Topic
            </label>
            <select
              id="contact-topic"
              name="topic"
              value={form.values.topic}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              className="min-h-[44px] w-full rounded-lg border border-outline-warm/65 bg-primary/90 px-3.5 py-2 text-[16px] text-cream outline-none focus:border-gold sm:text-[14px]"
            >
              {config.contact.openTo.map((topic) => (
                <option key={topic} value={topic} className="bg-surface-low">
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="contact-message"
                className="text-[12.5px] font-medium text-cream"
              >
                Message
              </label>
              <span className="font-mono text-[11px] text-secondary">
                {form.values.message.length}/{form.maxMessageLength}
              </span>
            </div>
            <textarea
              id="contact-message"
              rows={3}
              name="message"
              value={form.values.message}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              aria-invalid={Boolean(form.errors.message)}
              aria-describedby={
                form.errors.message ? "contact-message-error" : undefined
              }
              placeholder="Write a brief message"
              className={`w-full rounded-lg border bg-primary/90 px-3.5 py-2 text-[16px] text-cream placeholder:text-secondary/70 outline-none focus:border-gold sm:text-[14px] ${
                form.errors.message
                  ? "border-terracotta"
                  : "border-outline-warm/65"
              }`}
            />
            {form.errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="mt-1 text-[12px] text-terracotta"
              >
                {form.errors.message}
              </p>
            )}
          </div>

          <div className="flex items-center pt-1">
            <button
              type="submit"
              disabled={form.isSubmitting}
              className="min-h-[44px] w-full rounded-lg bg-gold px-6 py-2.5 text-[14px] font-semibold text-on-gold transition-colors hover:bg-gold-dim disabled:opacity-60 sm:w-auto"
            >
              {form.isSubmitting ? "Sending..." : "Send message"}
            </button>
          </div>

          {form.feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border px-4 py-2.5 text-[13px] ${
                form.status === "success"
                  ? "border-teal/40 bg-teal-container/70 text-teal"
                  : "border-terracotta/40 bg-terracotta/10 text-terracotta"
              }`}
            >
              {form.feedback}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

type TPortfolioHubProps = {
  openSection: TSectionKey | null;
  onChangeSection: (section: TSectionKey | null) => void;
};

const PortfolioHub = ({ openSection, onChangeSection }: TPortfolioHubProps) => {
  const [query, setQuery] = useState("");
  const detailRef = useRef<HTMLDivElement>(null);

  const overviewItems: TOverviewItem[] = useMemo(
    () => [
      {
        id: "about",
        index: "01",
        title: "About",
        summary: "Profile summary, leadership outlook, and education.",
        meta: "5+ yrs",
        keywords: "chirag dua about b.com panjab university operations insurance backend customer service alorica",
        enabled: config.sectionsEnabled.about,
      },
      {
        id: "experience",
        index: "02",
        title: "Experience",
        summary: "Team Manager at Alorica and Quality Assurance Analyst.",
        meta: "2 roles",
        keywords: "alorica team manager quality assurance qa analyst 20+ professionals coaching kpi mis",
        enabled: config.sectionsEnabled.experience,
      },
      {
        id: "tools",
        index: "03",
        title: "Skills & Tools",
        summary: "Interactive 3D glass cubes for tools and methodologies.",
        meta: `${technologies.length} tools`,
        keywords: "six sigma yellow belt excel powerpoint power bi calibration mis reporting rca 5 whys dmaic capa kpi",
        enabled: config.sectionsEnabled.skills,
      },
      {
        id: "expertise",
        index: "04",
        title: "Core Expertise",
        summary: "Operations, people, quality, client, and analytics.",
        meta: `${expertiseAreas.length} areas`,
        keywords: "operations people management quality compliance customer client analytics workflow optimization",
        enabled: config.sectionsEnabled.expertise,
      },
      {
        id: "philosophy",
        index: "05",
        title: "Leadership",
        summary: "Six pillars, key strengths, and long-term vision.",
        meta: `${philosophyPillars.length} pillars`,
        keywords: "leadership philosophy people first accountability coaching strengths vision collaboration",
        enabled: config.sectionsEnabled.leadership,
      },
      {
        id: "contact",
        index: "06",
        title: "Connect",
        summary: "Direct links, education, and message form.",
        meta: "Message",
        keywords: "connect contact email form networking leadership discussions b.com panjab university",
        enabled: config.sectionsEnabled.contact,
      },
    ],
    []
  );

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return overviewItems.filter((item) => {
      if (!item.enabled) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keywords.includes(q)
      );
    });
  }, [overviewItems, query]);

  useEffect(() => {
    if (!openSection) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChangeSection(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onChangeSection, openSection]);

  const handleToggle = (id: TSectionKey) => {
    if (openSection === id) {
      onChangeSection(null);
      return;
    }
    onChangeSection(id);
    window.setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  };

  const activeMeta = overviewItems.find((item) => item.id === openSection);

  const renderPanel = (id: TSectionKey) => {
    if (id === "about") return <AboutPanel />;
    if (id === "experience") return <ExperiencePanel />;
    if (id === "tools") return <SkillsPanel />;
    if (id === "expertise") return <ExpertisePanel />;
    if (id === "philosophy") return <LeadershipPanel />;
    return <ConnectPanel />;
  };

  return (
    <section
      id="portfolio-hub"
      className={`mx-auto max-w-6xl ${styles.paddingX} py-8 sm:py-12`}
    >
      {/* Header + Quick Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label-sm text-gold">Overview</p>
          <h2 className={`${styles.sectionHeadText} mt-1`}>
            Explore sections
          </h2>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <label htmlFor="section-search" className="sr-only">
            Search portfolio sections
          </label>
          <input
            id="section-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills, roles, tools..."
            className="min-h-[42px] w-full rounded-lg border border-outline-warm/60 bg-surface-low px-3.5 py-2 text-[14px] text-cream placeholder:text-secondary/75 outline-none transition-colors focus:border-gold"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-[11px] text-gold hover:text-cream"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Compact Overview Boxes (click to open 1 section at a time) */}
      {visibleItems.length === 0 ? (
        <div className="quiet-panel mt-5 rounded-xl p-6 text-center">
          <p className="text-[14px] text-cream-muted">
            No matching sections for &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const isOpen = openSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleToggle(item.id)}
                aria-expanded={isOpen}
                className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 sm:p-5 ${
                  isOpen
                    ? "border-gold bg-surface-high"
                    : "border-outline-warm/45 bg-surface-low hover:border-gold/50 hover:bg-surface-card"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono tabular-nums text-[12px] font-medium text-gold">
                    {item.index}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-teal-container px-2 py-0.5 font-mono text-[10.5px] font-medium text-teal">
                      {item.meta}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 items-center justify-center rounded-md border border-outline-warm/50 font-mono text-[14px] leading-none text-cream"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="font-serif text-[22px] font-semibold leading-snug text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-cream-muted">
                    {item.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Single Expanded Section Details Panel */}
      <div ref={detailRef} className="mt-5">
        {openSection && activeMeta && (
          <div
            role="region"
            aria-label={`${activeMeta.title} details`}
            className="quiet-panel rounded-xl p-5 sm:p-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-outline-warm/35 pb-4">
              <div>
                <p className="label-sm text-gold">Section {activeMeta.index}</p>
                <h3 className="mt-0.5 font-serif text-[26px] font-semibold text-cream sm:text-[30px]">
                  {activeMeta.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onChangeSection(null)}
                className="min-h-[38px] rounded-lg border border-outline-warm/60 bg-surface-card px-4 py-1.5 font-mono text-[12px] font-medium text-cream transition-colors hover:border-gold/60 hover:text-gold"
              >
                Close
              </button>
            </div>

            {renderPanel(openSection)}
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioHub;
