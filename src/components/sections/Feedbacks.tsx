import { motion } from "framer-motion";

import { fadeIn } from "../../utils/motion";
import { philosophyPillars } from "../../constants";
import { Header } from "../atoms/Header";
import { TPhilosophyPillar } from "../../types";
import { config } from "../../constants/config";
import { SectionWrapper } from "../../hoc";

const PillarCard: React.FC<{ index: number } & TPhilosophyPillar> = ({
  index,
  tag,
  title,
  description,
}) => (
  <motion.div
    variants={fadeIn("up", "tween", index * 0.03, 0.24)}
    className="quiet-card rounded-xl p-3.5 transition-colors duration-150 hover:border-gold/40 sm:p-5"
  >
    <span className="font-mono tabular-nums text-[11px] font-medium text-gold">
      {tag}
    </span>
    <h3 className="mt-1 font-serif text-[18px] font-semibold leading-snug text-cream sm:text-[21px]">
      {title}
    </h3>
    <p className="mt-1 text-[12.5px] leading-snug text-cream-muted sm:text-[13.5px] sm:leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <div className="quiet-panel rounded-xl p-4 sm:p-8">
      <Header useMotion={true} {...config.philosophy} />

      {/* Compact 2-column grid on mobile */}
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        {philosophyPillars.map((pillar, index) => (
          <PillarCard key={pillar.title} index={index} {...pillar} />
        ))}
      </div>

      {/* Compact Strengths chips + short Vision statement */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        <div className="quiet-card rounded-xl p-4 sm:p-6 lg:col-span-7">
          <p className="label-sm text-teal">Key strengths</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {config.philosophy.strengths.map((strength) => (
              <span
                key={strength}
                className="rounded-md border border-outline-warm/50 bg-surface-low px-2.5 py-1 text-[12.5px] text-cream"
              >
                {strength.replace(/\.$/, "")}
              </span>
            ))}
          </div>
        </div>

        <div className="quiet-card rounded-xl p-4 sm:p-6 lg:col-span-5">
          <p className="label-sm text-terracotta">Vision</p>
          <p className="mt-2.5 text-[14px] leading-[1.6] text-cream-muted">
            {config.philosophy.visionParagraphs[0]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "philosophy");
