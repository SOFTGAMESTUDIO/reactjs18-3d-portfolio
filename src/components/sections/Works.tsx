import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { expertiseAreas } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TExpertiseArea } from "../../types";

const ExpertiseCard: React.FC<{ index: number } & TExpertiseArea> = ({
  index,
  title,
  image,
  items,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "tween", index * 0.04, 0.24)}
      className="quiet-panel flex w-full flex-col rounded-xl p-4 transition-colors duration-150 hover:border-gold/40 sm:p-5 md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
    >
      {/* Hide decorative banner on mobile to keep page compact and scannable */}
      <div className="hidden overflow-hidden rounded-lg border border-outline-warm/30 md:block">
        <img src={image} alt={title} className="h-auto w-full object-cover" />
      </div>

      <div className="md:mt-4">
        <h3 className="font-serif text-[20px] font-semibold leading-snug text-cream sm:text-[22px]">
          {title}
        </h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-md border border-outline-warm/50 bg-surface-card px-2.5 py-1 text-[12px] text-cream-muted"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <Header useMotion={true} {...config.expertise} />

      <div className="mt-5 flex flex-wrap gap-3.5 sm:mt-8 sm:gap-6">
        {expertiseAreas.map((area, index) => (
          <ExpertiseCard key={area.title} index={index} {...area} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "expertise");
