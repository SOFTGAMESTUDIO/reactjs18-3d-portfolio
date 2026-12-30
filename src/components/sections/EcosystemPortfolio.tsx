import { useEffect, useMemo, useRef, useState } from "react";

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

export type TLayerKey =
  | "leadership"
  | "operations"
  | "quality"
  | "analytics"
  | "connect";

type TLayerDef = {
  id: TLayerKey;
  code: string;
  tier: string;
  title: string;
  summary: string;
  metric: string;
  keywords: string;
  enabled: boolean;
  indentClass: string;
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
    description: "Performance reviews, management updates, and executive decks.",
  },
  "Microsoft Power BI": {
    category: "Analytics",
    application: "Dashboards & visualization",
    description: "Interactive dashboards, KPI tracking, and performance insights.",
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
    description: "Structured root cause elimination (5 Whys) and action plans.",
  },
  "KPI & Performance": {
    category: "Analytics",
    application: "Target monitoring",
    description: "Tracking productivity, quality, adherence, and shrinkage.",
  },
  "DMAIC Methodology": {
    category: "Quality",
    application: "Structured improvement",
    description: "Define, Measure, Analyze, Improve, and Control methodology.",
  },
  "CAPA & Audits": {
    category: "Operations",
    application: "Compliance governance",
    description: "Corrective and preventive actions with routine audits.",
  },
};

function LeadershipLayer() {
  const closingQuote =
    config.about.paragraphs[config.about.paragraphs.length - 1];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-7">
          <p className="text-[14.5px] leading-[1.7] text-cream-muted">
            Operations and People Management professional with 5+ years across Customer Service, Backend Operations, Insurance Operations, Client Relationship Management, Quality Assurance, and Team Leadership.
          </p>
          <p className="text-[14.5px] leading-[1.7] text-cream-muted">
            {config.philosophy.visionParagraphs[0]}
          </p>
        </div>
        <div className="rounded-md border border-outline-warm/40 bg-surface-card p-4 lg:col-span-5">
          <p className="font-serif text-[18px] leading-[1.45] text-gold">
            &ldquo;{closingQuote}&rdquo;
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3">
        {philosophyPillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-md border border-outline-warm/35 bg-surface-card p-3.5"
          >
            <span className="font-mono text-[10.5px] text-gold">{pillar.tag}</span>
            <h4 className="mt-1 font-serif text-[17px] font-semibold text-cream">
              {pillar.title}
            </h4>
            <p className="mt-1 text-[12px] leading-snug text-cream-muted">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-outline-warm/30 pt-4">
        {config.philosophy.strengths.map((strength) => (
          <span
            key={strength}
            className="rounded border border-outline-warm/45 bg-primary px-2.5 py-1 text-[12px] text-cream-muted"
          >
            {strength.replace(/\.$/, "")}
          </span>
        ))}
      </div>
    </div>
  );
}

function OperationsLayer() {
  const [showAll, setShowAll] = useState(false);
  const role = experiences[0];
  const opsAreas = expertiseAreas.filter((area) =>
    [
      "Operations & Business Management",
      "People & Team Management",
      "Customer & Client Management",
    ].includes(area.title)
  );
  const visiblePoints = showAll ? role.points : role.points.slice(0, 6);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={role.icon}
            alt={role.companyName}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <div>
            <h4 className="font-serif text-[23px] font-semibold leading-tight text-cream">
              {role.title} — {role.companyName}
            </h4>
            <p className="font-mono text-[11.5px] text-secondary">
              {role.date}
            </p>
          </div>
        </div>
        <span className="rounded bg-teal-container px-2.5 py-0.5 font-mono text-[10.5px] uppercase text-teal">
          Current role
        </span>
      </div>

      <p className="max-w-3xl text-[14.5px] leading-relaxed text-cream-muted">
        {role.summary}
      </p>

      <ul className="grid gap-2 sm:grid-cols-2">
        {visiblePoints.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 rounded border border-outline-warm/25 bg-surface-card px-3.5 py-2.5 text-[13px] leading-snug text-cream/90"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setShowAll((prev) => !prev)}
        className="rounded border border-outline-warm/60 bg-surface-card px-3.5 py-1.5 font-mono text-[11.5px] text-gold transition-colors hover:border-gold"
      >
        {showAll
          ? "Show fewer responsibilities"
          : `Show all ${role.points.length} responsibilities`}
      </button>

      <div className="grid gap-3 border-t border-outline-warm/30 pt-4 sm:grid-cols-3">
        {opsAreas.map((area) => (
          <div key={area.title}>
            <p className="font-mono text-[11px] uppercase tracking-wider text-teal">
              {area.title}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {area.items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-outline-warm/35 bg-primary px-2 py-0.5 text-[11.5px] text-cream-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QualityLayer() {
  const [showAll, setShowAll] = useState(false);
  const role = experiences[1];
  const visiblePoints = showAll ? role.points : role.points.slice(0, 4);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={role.icon}
            alt={role.companyName}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <div>
            <h4 className="font-serif text-[23px] font-semibold leading-tight text-cream">
              {role.title}
            </h4>
            <p className="font-mono text-[11.5px] text-secondary">
              {role.date}
            </p>
          </div>
        </div>
        <span className="rounded border border-gold/40 bg-gold/10 px-2.5 py-0.5 font-mono text-[10.5px] text-gold">
          Six Sigma Yellow Belt
        </span>
      </div>

      <p className="max-w-3xl text-[14.5px] leading-relaxed text-cream-muted">
        {role.summary}
      </p>

      <ul className="grid gap-2 sm:grid-cols-2">
        {visiblePoints.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 rounded border border-outline-warm/25 bg-surface-card px-3.5 py-2.5 text-[13px] leading-snug text-cream/90"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setShowAll((prev) => !prev)}
        className="rounded border border-outline-warm/60 bg-surface-card px-3.5 py-1.5 font-mono text-[11.5px] text-gold transition-colors hover:border-gold"
      >
        {showAll ? "Show fewer" : `Show all ${role.points.length} responsibilities`}
      </button>

      <div className="border-t border-outline-warm/30 pt-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-teal">
          Governance &amp; process improvement methods
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {config.expertise.qualityItems.map((item) => (
            <span
              key={item}
              className="rounded border border-outline-warm/40 bg-primary px-2.5 py-1 text-[12px] text-cream-muted"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnalyticsLayer() {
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`min-h-[34px] rounded border px-3 py-1 font-mono text-[11.5px] transition-colors ${
                category === cat
                  ? "border-gold bg-gold text-on-gold font-medium"
                  : "border-outline-warm/50 bg-surface-card text-cream-muted hover:border-gold/50 hover:text-cream"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <p className="font-mono text-[11px] text-secondary">
          Drag cube to roll. Double-click to reset.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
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

      <div className="flex flex-col gap-2 rounded-md border border-outline-warm/40 bg-surface-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src={active.icon} alt="" className="h-8 w-8 object-contain" />
          <div>
            <p className="font-mono text-[10.5px] uppercase text-teal">
              {active.category} • {active.application}
            </p>
            <p className="text-[14.5px] font-semibold text-cream">
              {active.name}
            </p>
          </div>
        </div>
        <p className="max-w-md text-[13px] text-cream-muted">
          {active.description}
        </p>
      </div>
    </div>
  );
}

function ConnectLayer() {
  // Single form handler: edit `src/lib/formHandler.ts` or `.env` to configure globally.
  const form = useManagedForm("contact");
  const { links } = config;
  const hasLinks = Boolean(
    links.email || links.phone || links.linkedin || links.location
  );

  return (
    <div className="rounded-md border border-outline-warm/35 bg-surface-card/75 backdrop-blur-sm">
      <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="text-[14px] leading-relaxed text-cream-muted">
            {config.contact.intro}
          </p>

          <div className="rounded border border-outline-warm/40 bg-primary/80 p-3.5">
            <p className="font-mono text-[10.5px] uppercase text-secondary">
              Education
            </p>
            <p className="mt-1 text-[14.5px] font-semibold text-cream">
              Bachelor of Commerce (B.Com)
            </p>
            <p className="text-[12.5px] text-cream-muted">Panjab University</p>
          </div>

          {hasLinks && (
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
              {links.email && (
                <a href={`mailto:${links.email}`} className="text-cream hover:text-gold">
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
            <label htmlFor="eco-website">Website</label>
            <input
              id="eco-website"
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
                htmlFor="eco-name"
                className="mb-1 block text-[12px] font-medium text-cream"
              >
                Name
              </label>
              <input
                id="eco-name"
                type="text"
                name="name"
                value={form.values.name}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                aria-invalid={Boolean(form.errors.name)}
                aria-describedby={form.errors.name ? "eco-name-err" : undefined}
                placeholder="Your full name"
                className={`min-h-[42px] w-full rounded border bg-primary/90 px-3 py-2 text-[16px] text-cream placeholder:text-secondary/70 outline-none focus:border-gold sm:text-[13.5px] ${
                  form.errors.name ? "border-terracotta" : "border-outline-warm/60"
                }`}
              />
              {form.errors.name && (
                <p id="eco-name-err" role="alert" className="mt-1 text-[11.5px] text-terracotta">
                  {form.errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="eco-email"
                className="mb-1 block text-[12px] font-medium text-cream"
              >
                Email
              </label>
              <input
                id="eco-email"
                type="email"
                name="email"
                value={form.values.email}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                aria-invalid={Boolean(form.errors.email)}
                aria-describedby={form.errors.email ? "eco-email-err" : undefined}
                placeholder="you@company.com"
                className={`min-h-[42px] w-full rounded border bg-primary/90 px-3 py-2 text-[16px] text-cream placeholder:text-secondary/70 outline-none focus:border-gold sm:text-[13.5px] ${
                  form.errors.email ? "border-terracotta" : "border-outline-warm/60"
                }`}
              />
              {form.errors.email && (
                <p id="eco-email-err" role="alert" className="mt-1 text-[11.5px] text-terracotta">
                  {form.errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="eco-topic"
              className="mb-1 block text-[12px] font-medium text-cream"
            >
              Topic
            </label>
            <select
              id="eco-topic"
              name="topic"
              value={form.values.topic}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              className="min-h-[42px] w-full rounded border border-outline-warm/60 bg-primary/90 px-3 py-2 text-[16px] text-cream outline-none focus:border-gold sm:text-[13.5px]"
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
                htmlFor="eco-message"
                className="text-[12px] font-medium text-cream"
              >
                Message
              </label>
              <span className="font-mono text-[10.5px] text-secondary">
                {form.values.message.length}/{form.maxMessageLength}
              </span>
            </div>
            <textarea
              id="eco-message"
              rows={3}
              name="message"
              value={form.values.message}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              aria-invalid={Boolean(form.errors.message)}
              aria-describedby={form.errors.message ? "eco-msg-err" : undefined}
              placeholder="Write a brief message"
              className={`w-full rounded border bg-primary/90 px-3 py-2 text-[16px] text-cream placeholder:text-secondary/70 outline-none focus:border-gold sm:text-[13.5px] ${
                form.errors.message ? "border-terracotta" : "border-outline-warm/60"
              }`}
            />
            {form.errors.message && (
              <p id="eco-msg-err" role="alert" className="mt-1 text-[11.5px] text-terracotta">
                {form.errors.message}
              </p>
            )}
          </div>

          <div className="flex items-center pt-1">
            <button
              type="submit"
              disabled={form.isSubmitting}
              className="min-h-[42px] w-full rounded bg-gold px-6 py-2 text-[13.5px] font-semibold text-on-gold transition-colors hover:bg-gold-dim disabled:opacity-60 sm:w-auto"
            >
              {form.isSubmitting ? "Sending..." : "Send message"}
            </button>
          </div>

          {form.feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded border px-3.5 py-2.5 text-[12.5px] ${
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

type TEcosystemPortfolioProps = {
  openLayer: TLayerKey | null;
  onChangeLayer: (layer: TLayerKey | null) => void;
};

const EcosystemPortfolio = ({
  openLayer,
  onChangeLayer,
}: TEcosystemPortfolioProps) => {
  const [query, setQuery] = useState("");
  const stackRef = useRef<HTMLDivElement>(null);

  const layers: TLayerDef[] = useMemo(
    () => [
      {
        id: "leadership",
        code: "L01",
        tier: "Direction layer",
        title: "Leadership & About",
        summary: "People-first philosophy, core strengths, and strategic vision.",
        metric: "6 pillars",
        keywords: "chirag dua about leadership philosophy people first accountability coaching strengths vision insurance backend",
        enabled: config.sectionsEnabled.about || config.sectionsEnabled.leadership,
        indentClass: "",
      },
      {
        id: "operations",
        code: "L02",
        tier: "Execution layer",
        title: "Team Operations — Alorica",
        summary: "Leading 20+ professionals, daily operations, and client alignment.",
        metric: "Current role",
        keywords: "alorica team manager 20+ operations client relationship escalation coaching attendance shrinkage kpi",
        enabled: config.sectionsEnabled.experience || config.sectionsEnabled.expertise,
        indentClass: "",
      },
      {
        id: "quality",
        code: "L03",
        tier: "Governance layer",
        title: "Quality & Compliance",
        summary: "QA Analyst specialization, calibrations, 5 Whys, DMAIC, and CAPA.",
        metric: "~2 yrs QA",
        keywords: "quality assurance analyst audits calibrations six sigma dmaic 5 whys capa root cause compliance",
        enabled: config.sectionsEnabled.experience || config.sectionsEnabled.expertise,
        indentClass: "",
      },
      {
        id: "analytics",
        code: "L04",
        tier: "Intelligence layer",
        title: "Performance & Analytics",
        summary: "Interactive 3D skill cubes for Excel, Power BI, PowerPoint, and MIS.",
        metric: `${technologies.length} tools`,
        keywords: "excel power bi powerpoint mis reporting dashboard kpi data analysis six sigma yellow belt",
        enabled: config.sectionsEnabled.skills,
        indentClass: "",
      },
      {
        id: "connect",
        code: "L05",
        tier: "Foundation layer",
        title: "Education & Connect",
        summary: "B.Com (Panjab University) and direct inquiry form.",
        metric: "Open",
        keywords: "b.com panjab university education connect contact email message networking",
        enabled: config.sectionsEnabled.contact,
        indentClass: "",
      },
    ],
    []
  );

  const visibleLayers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return layers.filter((layer) => {
      if (!layer.enabled) return false;
      if (!q) return true;
      return (
        layer.title.toLowerCase().includes(q) ||
        layer.summary.toLowerCase().includes(q) ||
        layer.tier.toLowerCase().includes(q) ||
        layer.keywords.includes(q)
      );
    });
  }, [layers, query]);

  useEffect(() => {
    if (!openLayer) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onChangeLayer(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onChangeLayer, openLayer]);

  const toggleLayer = (id: TLayerKey) => {
    onChangeLayer(openLayer === id ? null : id);
  };

  const renderContent = (id: TLayerKey) => {
    if (id === "leadership") return <LeadershipLayer />;
    if (id === "operations") return <OperationsLayer />;
    if (id === "quality") return <QualityLayer />;
    if (id === "analytics") return <AnalyticsLayer />;
    return <ConnectLayer />;
  };

  return (
    <section
      id="ecosystem"
      ref={stackRef}
      className={`mx-auto max-w-6xl ${styles.paddingX} py-10 sm:py-14`}
    >
      {/* Architecture header + system flow line + search */}
      <div className="flex flex-col gap-4 border-b border-outline-warm/30 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label-sm text-gold">Operating ecosystem</p>
          <h2 className="mt-1 font-serif text-[28px] font-semibold leading-tight text-cream sm:text-[36px]">
            Career architecture
          </h2>
          <p className="mt-2 font-mono text-[11px] text-secondary">
            People → Operations → Quality → Analytics → Impact
          </p>
        </div>

        <div className="relative w-full md:max-w-xs">
          <label htmlFor="ecosystem-search" className="sr-only">
            Search career layers
          </label>
          <input
            id="ecosystem-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter layers (e.g. Alorica, Excel, QA)"
            className="min-h-[40px] w-full rounded-md border border-outline-warm/55 bg-surface-low px-3.5 py-2 text-[13.5px] text-cream placeholder:text-secondary/70 outline-none transition-colors focus:border-gold"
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

      {/* Stepped stairwell-style interconnected ecosystem stack (ONLY 1 open at a time) */}
      <div className="relative mt-6">
        {/* Continuous vertical architecture spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-[18px] top-4 w-px bg-outline-warm/45 sm:left-[22px]"
        />

        {visibleLayers.length === 0 ? (
          <div className="rounded-md border border-outline-warm/40 bg-surface-low p-6 text-center text-[14px] text-cream-muted">
            No layers match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleLayers.map((layer) => {
              const isOpen = openLayer === layer.id;

              return (
                <div
                  key={layer.id}
                  className="relative pl-9 sm:pl-11"
                >
                  {/* Node marker on architecture spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[13px] top-[22px] h-[11px] w-[11px] rounded-full border transition-colors sm:left-[17px] ${
                      isOpen
                        ? "border-gold bg-gold"
                        : "border-outline-warm bg-primary"
                    }`}
                  />

                  <div
                    className={`overflow-hidden rounded-md border backdrop-blur-md transition-colors duration-150 ${
                      isOpen
                        ? "border-gold/75 bg-surface-low/92"
                        : "border-outline-warm/45 bg-surface-low/72 hover:border-outline-warm hover:bg-surface-low/86"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleLayer(layer.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5 sm:py-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-medium text-gold">
                            {layer.code}
                          </span>
                          <span className="font-mono text-[10.5px] uppercase tracking-wider text-secondary">
                            {layer.tier}
                          </span>
                        </div>
                        <h3 className="mt-0.5 font-serif text-[21px] font-semibold leading-snug text-cream sm:text-[24px]">
                          {layer.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] text-cream-muted">
                          {layer.summary}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="hidden rounded border border-outline-warm/45 bg-surface-card px-2 py-0.5 font-mono text-[10.5px] text-teal sm:inline-block">
                          {layer.metric}
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded border border-outline-warm/50 font-mono text-[14px] leading-none text-cream">
                          {isOpen ? "−" : "+"}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        role="region"
                        aria-label={`${layer.title} details`}
                        className="border-t border-outline-warm/30 bg-primary/45 px-4 py-5 sm:px-6"
                      >
                        {renderContent(layer.id)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default EcosystemPortfolio;
