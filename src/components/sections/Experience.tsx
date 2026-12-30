import React, { useState } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";

import { experiences } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { TExperience } from "../../types";
import { config } from "../../constants/config";

const ExperienceCard: React.FC<TExperience> = (experience) => {
  const isCurrent = experience.roleNumber === "01";
  const initialCount = isCurrent ? 5 : 4;
  const [expanded, setExpanded] = useState(false);

  const visiblePoints = expanded
    ? experience.points
    : experience.points.slice(0, initialCount);
  const hiddenCount = experience.points.length - initialCount;

  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#181C25",
        color: "#DFE2EF",
        border: "1px solid rgba(212, 196, 178, 0.14)",
        borderRadius: "12px",
        boxShadow: "none",
      }}
      contentArrowStyle={{ borderRight: "7px solid #181C25" }}
      iconStyle={{
        background: experience.iconBg,
        boxShadow: "0 0 0 1px rgba(212, 196, 178, 0.35)",
      }}
      icon={
        <div className="flex h-full w-full items-center justify-center">
          <img
            src={experience.icon}
            alt={experience.companyName}
            className="h-[68%] w-[68%] object-contain"
          />
        </div>
      }
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {isCurrent ? (
            <span className="inline-flex items-center rounded-md bg-teal-container px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-teal">
              Current role
            </span>
          ) : (
            <span className="rounded-md border border-outline-warm/70 bg-surface-card px-2.5 py-0.5 font-mono text-[11px] font-medium text-gold">
              {experience.roleNumber}
            </span>
          )}
          <span className="font-mono text-[11.5px] text-secondary">
            {experience.date}
          </span>
        </div>

        <h3 className="mt-2.5 font-serif text-[23px] font-semibold leading-tight text-cream sm:text-[26px]">
          {experience.title}
        </h3>
        <p
          className="font-sans text-[14px] font-medium text-gold sm:text-[15px]"
          style={{ margin: "2px 0 0 0" }}
        >
          {experience.companyName}
        </p>

        <p
          className="font-sans text-[13.5px] leading-relaxed text-cream-muted sm:text-[14.5px]"
          style={{ marginTop: "10px", fontWeight: 400 }}
        >
          {experience.summary}
        </p>
      </div>

      <ul className="ml-4 mt-4 list-disc space-y-1.5">
        {visiblePoints.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="pl-1 font-sans text-[13.5px] leading-relaxed text-cream/90 sm:text-[14px]"
          >
            {point}
          </li>
        ))}
      </ul>

      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-3 rounded-md border border-outline-warm/60 bg-surface-card px-3 py-1.5 font-mono text-[11.5px] font-medium text-gold transition-colors duration-150 hover:border-gold/60 hover:bg-surface-high"
        >
          {expanded
            ? "Show less"
            : `Show ${hiddenCount} more responsibilities`}
        </button>
      )}
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <Header useMotion={true} {...config.experience} />

      <div className="mt-6 flex flex-col sm:mt-8">
        <VerticalTimeline layout="1-column-left">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.roleNumber} {...experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
