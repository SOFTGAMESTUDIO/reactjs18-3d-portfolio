import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

const About = () => {
  const shortIntro =
    "Results-driven Operations and People Management professional with 5+ years across Customer Service, Backend Operations, Insurance Operations, Client Relationship Management, and Quality Assurance.";
  const currentRoleSummary = `Currently Team Manager at ${config.html.currentCompany}, leading 20+ professionals, driving KPI performance, coaching talent, maintaining client alignment, and improving workflows using data and Six Sigma principles. Bachelor of Commerce (B.Com), Panjab University.`;
  const closingQuote =
    config.about.paragraphs[config.about.paragraphs.length - 1];

  return (
    <>
      <Header useMotion={true} {...config.about} />

      <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-stretch">
        <motion.div
          variants={fadeIn("", "", 0.05, 0.24)}
          className="space-y-3 lg:col-span-7"
        >
          <p className="text-[15px] leading-[1.65] text-cream-muted sm:text-[16px]">
            {shortIntro}
          </p>
          <p className="text-[15px] leading-[1.65] text-cream-muted sm:text-[16px]">
            {currentRoleSummary}
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn("up", "tween", 0.08, 0.24)}
          className="quiet-panel flex items-center rounded-xl p-5 sm:p-6 lg:col-span-5"
        >
          <p className="font-serif text-[19px] font-medium leading-[1.45] text-gold sm:text-[21px]">
            &ldquo;{closingQuote}&rdquo;
          </p>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
