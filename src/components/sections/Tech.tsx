import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { SkillGlassCube } from "../canvas/Ball";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";

type TSkillCategory = "All" | "Analytics" | "Quality" | "Operations";

type TUnifiedSkill = {
  name: string;
  category: Exclude<TSkillCategory, "All">;
  application: string;
  description: string;
  icon: string;
};

const CATEGORIES: TSkillCategory[] = ["All", "Quality", "Analytics", "Operations"];

const SKILL_META: Record<
  string,
  Pick<TUnifiedSkill, "category" | "application" | "description">
> = {
  "Six Sigma – Yellow Belt": {
    category: "Quality",
    application: "Process improvement",
    description:
      "Process improvement methodologies, waste reduction, efficiency, and quality management principles.",
  },
  "Microsoft Excel": {
    category: "Analytics",
    application: "Data analysis & reporting",
    description:
      "Data management, spreadsheets, formulas, reporting, data analysis, and performance tracking.",
  },
  "Microsoft PowerPoint": {
    category: "Operations",
    application: "Business presentations",
    description:
      "Business presentations, performance reviews, management updates, and operational reporting.",
  },
  "Microsoft Power BI": {
    category: "Analytics",
    application: "Dashboards & visualization",
    description:
      "Data visualization, interactive dashboards, KPI tracking, and business performance analysis.",
  },
  "Quality Calibrations": {
    category: "Quality",
    application: "Evaluation consistency",
    description:
      "Internal and external calibration sessions to maintain consistent quality evaluation standards.",
  },
  "MIS & Reporting": {
    category: "Operations",
    application: "Operational tracking",
    description:
      "Operational reports, performance summaries, and management dashboards.",
  },
  "Root Cause Analysis": {
    category: "Quality",
    application: "Issue resolution",
    description:
      "Identifying underlying performance issues and developing corrective action plans.",
  },
  "KPI & Performance": {
    category: "Analytics",
    application: "Target monitoring",
    description:
      "Tracking productivity, quality, adherence, shrinkage, and operational performance.",
  },
  "DMAIC Methodology": {
    category: "Quality",
    application: "Structured improvement",
    description:
      "Define, Measure, Analyze, Improve, and Control approach to process standardization.",
  },
  "CAPA & Audits": {
    category: "Operations",
    application: "Compliance governance",
    description:
      "Corrective and preventive action plans paired with routine quality audits.",
  },
};

const Tech = () => {
  const [selectedCategory, setSelectedCategory] = useState<TSkillCategory>("All");
  const [activeName, setActiveName] = useState<string>(technologies[0].name);

  const unifiedSkills: TUnifiedSkill[] = useMemo(
    () =>
      technologies.map((item) => ({
        name: item.name,
        icon: item.icon,
        ...(SKILL_META[item.name] ?? {
          category: "Operations" as const,
          application: "Operational excellence",
          description: "",
        }),
      })),
    []
  );

  const filteredSkills = useMemo(
    () =>
      selectedCategory === "All"
        ? unifiedSkills
        : unifiedSkills.filter((skill) => skill.category === selectedCategory),
    [selectedCategory, unifiedSkills]
  );

  const activeSkill =
    filteredSkills.find((s) => s.name === activeName) ??
    filteredSkills[0] ??
    unifiedSkills[0];

  return (
    <>
      <Header useMotion={true} {...config.tech} />

      <motion.p
        variants={fadeIn("", "", 0.05, 0.24)}
        className="mt-2 max-w-2xl text-[14.5px] leading-[1.6] text-cream-muted sm:text-[16px]"
      >
        Tools and methodologies for analytics, quality governance, and reporting.
      </motion.p>

      {/* Filter tabs */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isSelected}
              className={`min-h-[36px] rounded-lg border px-3.5 py-1 text-[12.5px] font-medium transition-colors duration-150 ${
                isSelected
                  ? "border-gold bg-gold text-on-gold"
                  : "border-outline-warm/70 bg-surface-low text-cream-muted hover:border-gold/50 hover:text-cream"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Individual manual-roll 3D glass cubes (single source of skills on mobile) */}
      <p className="mt-4 font-mono text-[11px] text-secondary">
        Drag any cube to rotate in 3D. Tap to view details. Double-click to reset.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {filteredSkills.map((skill, idx) => (
          <SkillGlassCube
            key={skill.name}
            icon={skill.icon}
            name={skill.name}
            accent={idx % 2 === 0 ? "red" : "blue"}
            active={skill.name === activeSkill.name}
            onClick={() => setActiveName(skill.name)}
          />
        ))}
      </div>

      {/* Single selected skill detail panel */}
      <div className="quiet-panel mt-4 flex flex-col gap-2.5 rounded-xl px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <img
            src={activeSkill.icon}
            alt=""
            className="h-9 w-9 shrink-0 object-contain"
          />
          <div>
            <p className="label-sm text-teal">{activeSkill.category}</p>
            <h3 className="font-sans text-[15px] font-semibold text-cream">
              {activeSkill.name}
            </h3>
          </div>
        </div>
        <p className="max-w-xl text-[13.5px] leading-relaxed text-cream-muted">
          {activeSkill.description}
        </p>
      </div>

      {/* Desktop proficiency matrix (hidden on mobile to prevent repeating the cubes above) */}
      <div className="quiet-panel mt-6 hidden overflow-x-auto rounded-xl md:block">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-b border-outline-warm/40 bg-surface-card">
              <th className="label-sm px-6 py-3 text-secondary">
                Tool / Skill
              </th>
              <th className="label-sm px-6 py-3 text-secondary">
                Application
              </th>
              <th className="label-sm px-6 py-3 text-secondary">Category</th>
            </tr>
          </thead>
          <tbody>
            {filteredSkills.map((skill, index) => (
              <tr
                key={skill.name}
                onClick={() => setActiveName(skill.name)}
                className={`cursor-pointer transition-colors duration-150 ${
                  skill.name === activeSkill.name
                    ? "bg-surface-high"
                    : "hover:bg-surface-card"
                } ${
                  index !== filteredSkills.length - 1
                    ? "border-b border-outline-warm/25"
                    : ""
                }`}
              >
                <td className="px-6 py-3 text-[14px] font-medium text-cream">
                  {skill.name}
                </td>
                <td className="px-6 py-3 text-[14px] text-cream-muted">
                  {skill.application}
                </td>
                <td className="px-6 py-3">
                  <span className="inline-block rounded-md bg-teal-container px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal">
                    {skill.category}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tools");
