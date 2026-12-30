import { siteEnv } from "../lib/siteEnv";
import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TExpertiseArea,
  TPhilosophyPillar,
  TTechnicalSkill,
  TProficiencyRow,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  excel,
  sixSigma,
  powerpoint,
  powerbiTool,
  calibration,
  misReporting,
  rca,
  kpi,
  dmaic,
  capa,
  alorica,
  qaExcellence,
  expertiseOps,
  expertisePeople,
  expertiseQa,
  expertiseCx,
  expertiseAnalytics,
} from "../assets";

export const navLinks: TNavLink[] = [
  { id: "leadership", title: "Leadership" },
  { id: "operations", title: "Operations" },
  { id: "quality", title: "Quality" },
  { id: "analytics", title: "Analytics" },
  { id: "connect", title: "Connect" },
].filter((link) => {
  if (link.id === "leadership") return siteEnv.sections.about || siteEnv.sections.leadership;
  if (link.id === "operations") return siteEnv.sections.experience || siteEnv.sections.expertise;
  if (link.id === "quality") return siteEnv.sections.experience || siteEnv.sections.expertise;
  if (link.id === "analytics") return siteEnv.sections.skills;
  if (link.id === "connect") return siteEnv.sections.contact;
  return true;
});

const services: TService[] = [
  {
    title: "Team & People Management",
    icon: web,
  },
  {
    title: "Business Operations",
    icon: mobile,
  },
  {
    title: "Quality Assurance & Six Sigma",
    icon: backend,
  },
  {
    title: "Client & Customer Experience",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "Six Sigma – Yellow Belt",
    icon: sixSigma,
  },
  {
    name: "Microsoft Excel",
    icon: excel,
  },
  {
    name: "Microsoft PowerPoint",
    icon: powerpoint,
  },
  {
    name: "Microsoft Power BI",
    icon: powerbiTool,
  },
  {
    name: "Quality Calibrations",
    icon: calibration,
  },
  {
    name: "MIS & Reporting",
    icon: misReporting,
  },
  {
    name: "Root Cause Analysis",
    icon: rca,
  },
  {
    name: "KPI & Performance",
    icon: kpi,
  },
  {
    name: "DMAIC Methodology",
    icon: dmaic,
  },
  {
    name: "CAPA & Audits",
    icon: capa,
  },
];

const technicalSkills: TTechnicalSkill[] = [
  {
    name: "Six Sigma – Yellow Belt",
    description:
      "Knowledge of process improvement methodologies, waste reduction, process efficiency, and quality management principles.",
    icon: sixSigma,
  },
  {
    name: "Microsoft Excel",
    description:
      "Data management, spreadsheets, formulas, reporting, data analysis, and performance tracking.",
    icon: excel,
  },
  {
    name: "Microsoft PowerPoint",
    description:
      "Business presentations, performance reviews, management updates, and operational reporting.",
    icon: powerpoint,
  },
  {
    name: "Microsoft Power BI",
    description:
      "Data visualization, interactive dashboards, KPI tracking, and business performance analysis.",
    icon: powerbiTool,
  },
  {
    name: "Quality Calibrations",
    description:
      "Conducting internal and external calibration sessions to maintain consistent quality evaluation standards.",
    icon: calibration,
  },
  {
    name: "MIS & Reporting",
    description:
      "Preparing operational reports, performance summaries, and management dashboards.",
    icon: misReporting,
  },
  {
    name: "Root Cause Analysis",
    description:
      "Identifying underlying performance issues and developing corrective action plans.",
    icon: rca,
  },
  {
    name: "KPI & Performance Management",
    description:
      "Tracking productivity, quality, adherence, shrinkage, and operational performance.",
    icon: kpi,
  },
];

const proficiencyTable: TProficiencyRow[] = [
  {
    tool: "Microsoft Excel",
    application: "Data analysis & reporting",
    category: "Analytics",
  },
  {
    tool: "Microsoft PowerPoint",
    application: "Business presentations",
    category: "Reporting",
  },
  {
    tool: "Microsoft Power BI",
    application: "Dashboards & visualization",
    category: "BI & KPIs",
  },
  {
    tool: "Six Sigma Yellow Belt",
    application: "Process improvement",
    category: "Excellence",
  },
  {
    tool: "Quality Calibrations",
    application: "Evaluation consistency",
    category: "Quality",
  },
  {
    tool: "MIS Reporting",
    application: "Operational performance tracking",
    category: "Operations",
  },
];

const experiences: TExperience[] = [
  {
    roleNumber: "01",
    title: "Team Manager",
    companyName: "Alorica",
    date: "Current Position | People Management & Operations",
    summary:
      "Currently leading a team of 20+ professionals, responsible for operational performance, employee development, process efficiency, and client satisfaction.",
    icon: alorica,
    iconBg: "#181C25",
    pointsHeading: "Key Responsibilities & Contributions",
    points: [
      "Lead, manage, and mentor a team of 20+ employees.",
      "Oversee daily business operations and ensure smooth workflow execution.",
      "Monitor KPIs, productivity, quality, and overall team performance.",
      "Develop performance improvement strategies to achieve business objectives.",
      "Conduct one-on-one coaching, feedback sessions, and performance reviews.",
      "Identify individual performance gaps and implement structured action plans.",
      "Monitor attendance, schedule adherence, shrinkage, and employee productivity.",
      "Handle escalations, operational challenges, and employee concerns.",
      "Maintain effective client relationships and ensure alignment with business expectations.",
      "Prepare and analyze MIS reports, performance dashboards, and operational updates.",
      "Collaborate with Quality Assurance, Training, and Workforce Management teams.",
      "Identify process inefficiencies and recommend improvements.",
      "Drive employee engagement, motivation, accountability, and team development.",
      "Support organizational goals through data-driven decisions and effective resource management.",
    ],
  },
  {
    roleNumber: "02",
    title: "Quality Assurance Analyst",
    companyName: "Quality Assurance & Process Excellence",
    date: "Approximately 2 Years of Professional Experience",
    summary:
      "Specialized in Quality Assurance and process excellence, focusing on customer interaction evaluations, compliance, performance monitoring, and continuous improvement.",
    icon: qaExcellence,
    iconBg: "#181C25",
    pointsHeading: "Key Responsibilities",
    points: [
      "Conducted quality audits and evaluated customer interactions.",
      "Ensured compliance with organizational policies and process guidelines.",
      "Identified recurring errors and performance improvement opportunities.",
      "Conducted feedback and coaching sessions to improve agent performance.",
      "Performed root cause analysis to identify underlying performance issues.",
      "Monitored quality trends and prepared audit-related reports.",
      "Collaborated with Operations and Training teams to improve process efficiency.",
      "Supported employee development through constructive feedback and targeted improvement plans.",
    ],
  },
];

const expertiseAreas: TExpertiseArea[] = [
  {
    title: "Operations & Business Management",
    image: expertiseOps,
    accentClass: "blue-text-gradient",
    items: [
      "Business Process Management",
      "Daily Operations Management",
      "Operational Excellence",
      "Workflow Optimization",
      "Process Improvement",
      "Performance Monitoring",
    ],
  },
  {
    title: "People & Team Management",
    image: expertisePeople,
    accentClass: "pink-text-gradient",
    items: [
      "Team Leadership",
      "Employee Engagement",
      "Performance Management",
      "Coaching & Mentoring",
      "Conflict Resolution",
      "Employee Development",
    ],
  },
  {
    title: "Quality & Compliance",
    image: expertiseQa,
    accentClass: "green-text-gradient",
    items: [
      "Quality Assurance",
      "Quality Control",
      "Quality Auditing",
      "Root Cause Analysis",
      "Process Compliance",
      "Performance Improvement Plans",
    ],
  },
  {
    title: "Customer & Client Management",
    image: expertiseCx,
    accentClass: "orange-text-gradient",
    items: [
      "Customer Experience Management",
      "Client Relationship Management",
      "Escalation Management",
      "Customer Satisfaction",
      "Stakeholder Communication",
    ],
  },
  {
    title: "Business Performance & Analytics",
    image: expertiseAnalytics,
    accentClass: "blue-text-gradient",
    items: [
      "KPI Monitoring",
      "MIS Reporting",
      "Productivity Analysis",
      "Shrinkage & Adherence Management",
      "Performance Dashboards",
      "Data-Driven Decision Making",
    ],
  },
];

const philosophyPillars: TPhilosophyPillar[] = [
  {
    tag: "01",
    title: "People First",
    description:
      "Understanding individual strengths, challenges, and development needs.",
  },
  {
    tag: "02",
    title: "Performance Driven",
    description:
      "Establishing clear expectations and ensuring consistent achievement of business targets.",
  },
  {
    tag: "03",
    title: "Continuous Coaching",
    description:
      "Developing employees through regular feedback, guidance, and performance discussions.",
  },
  {
    tag: "04",
    title: "Accountability",
    description:
      "Encouraging ownership, responsibility, and transparency within the team.",
  },
  {
    tag: "05",
    title: "Problem Solving",
    description:
      "Addressing operational challenges through structured analysis and practical solutions.",
  },
  {
    tag: "06",
    title: "Team Collaboration",
    description:
      "Building a positive environment where employees feel motivated to contribute and succeed.",
  },
];

export {
  services,
  technologies,
  technicalSkills,
  proficiencyTable,
  experiences,
  expertiseAreas,
  philosophyPillars,
};
