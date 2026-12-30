import { siteEnv } from "../lib/siteEnv";
import { FORM_TOPICS } from "../lib/formHandler";
import type { TEducationItem, THighlightMetric } from "../types";

type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    description: string;
    brandName: string;
    fullName: string;
    role: string;
    tagline: string;
    currentCompany: string;
  };
  links: {
    email: string;
    phone: string;
    linkedin: string;
    resume: string;
    location: string;
    profileImage: string;
    heroImage: string;
  };
  sectionsEnabled: typeof siteEnv.sections;
  hero: {
    name: string;
    role: string;
    specialties: string[];
    tagline: string;
    metrics: THighlightMetric[];
  };
  about: {
    paragraphs: string[];
    highlightsTitle: string;
    highlights: string[];
  } & TSection;
  experience: TSection;
  expertise: {
    qualityTitle: string;
    qualitySubtitle: string;
    qualityItems: string[];
  } & Required<TSection>;
  philosophy: {
    quote: string;
    strengthsTitle: string;
    strengths: string[];
    visionTitle: string;
    visionParagraphs: string[];
  } & TSection;
  tech: {
    tableTitle: string;
    skillsTitle: string;
  } & Required<TSection>;
  contact: {
    fullName: string;
    role: string;
    tagline: string;
    intro: string;
    openTo: readonly string[];
    education: TEducationItem[];
  } & TSection;
};

export const config: TConfig = {
  html: {
    title: siteEnv.site.title,
    description: siteEnv.site.description,
    brandName: siteEnv.site.brandName,
    fullName: siteEnv.site.fullName,
    role: siteEnv.site.role,
    tagline: siteEnv.site.tagline,
    currentCompany: siteEnv.site.currentCompany,
  },
  links: {
    email: siteEnv.links.email,
    phone: siteEnv.links.phone,
    linkedin: siteEnv.links.linkedin,
    resume: siteEnv.links.resume,
    location: siteEnv.site.location,
    profileImage: siteEnv.links.profileImage,
    heroImage: siteEnv.links.heroImage,
  },
  sectionsEnabled: siteEnv.sections,
  hero: {
    name: siteEnv.site.fullName,
    role: siteEnv.site.role,
    specialties: [
      "Team Management",
      "Business Operations",
      "Quality Assurance",
      "Customer Experience",
      "Client Relationship Management",
    ],
    tagline: siteEnv.site.tagline,
    metrics: [
      { value: "5+", label: "Years experience" },
      { value: "20+", label: "Team members led" },
      { value: "~2 yrs", label: "QA specialization" },
      { value: "Yellow Belt", label: "Six Sigma" },
    ],
  },
  about: {
    p: "Introduction",
    h2: "About me",
    paragraphs: [
      `I am ${siteEnv.site.fullName}, a results-driven Operations and People Management Professional with over 5 years of experience in Customer Service, Backend Operations, Insurance Operations, Client Relationship Management, Quality Control, Quality Assurance, and Team Leadership.`,
      "With a Bachelor of Commerce degree and extensive experience in business process operations, I bring a combination of operational knowledge, analytical thinking, problem-solving abilities, and people-management skills.",
      "Throughout my career, I have spent approximately two years specializing in Quality Assurance, developing expertise in quality audits, performance evaluations, process compliance, root cause analysis, and employee development.",
      `Currently, I am working as a Team Manager at ${siteEnv.site.currentCompany}, managing a team of 20+ professionals. My responsibilities include overseeing daily operations, monitoring business performance, developing employee capabilities, maintaining client relationships, resolving operational challenges, and ensuring that organizational targets are consistently achieved.`,
      "I believe effective leadership goes beyond managing people. It involves building trust, developing talent, creating accountability, and establishing an environment where individuals and businesses can grow together.",
    ],
    highlightsTitle: "Career highlights",
    highlights: [
      "5+ years of professional experience across multiple business functions.",
      "Approximately 2 years of specialized Quality Assurance experience.",
      "Currently managing and developing a team of 20+ professionals.",
      "Experience across Customer Service, Backend Operations, and Insurance Operations.",
      "Professional exposure to client relationship management and operational performance.",
      "Experience in coaching, employee development, quality improvement, and KPI management.",
    ],
  },
  experience: {
    p: "Career journey",
    h2: "Professional experience",
  },
  expertise: {
    p: "Capabilities & excellence",
    h2: "Core areas of expertise",
    content:
      "A comprehensive blend of daily operational execution, people leadership, quality governance, client relationship management, and data-driven performance analytics.",
    qualityTitle: "Quality & process improvement expertise",
    qualitySubtitle:
      "Structured methodologies focused on consistency, root cause elimination, and continuous operational excellence.",
    qualityItems: [
      "Six Sigma Fundamentals",
      "DMAIC Methodology",
      "Quality Auditing & Monitoring",
      "Internal & External Calibrations",
      "Process Standardization",
      "Root Cause Analysis (5 Whys)",
      "Corrective & Preventive Action Plans (CAPA)",
      "Continuous Process Improvement",
      "Quality Trend Analysis",
      "Performance Gap Identification",
    ],
  },
  philosophy: {
    p: "How I lead",
    h2: "Leadership philosophy",
    quote:
      "I believe a successful team is built through effective communication, mutual trust, accountability, and continuous development.",
    strengthsTitle: "Key professional strengths",
    strengths: [
      "Strategic and operational thinking.",
      "Strong communication and interpersonal skills.",
      "Decision-making and problem-solving.",
      "Team building and employee motivation.",
      "Conflict and escalation management.",
      "Analytical and performance-oriented approach.",
      "Ability to work under pressure and manage competing priorities.",
      "Adaptability across different business processes.",
    ],
    visionTitle: "Professional vision",
    visionParagraphs: [
      "My professional vision is to grow into a strategic leadership role where I can contribute beyond day-to-day operations by driving business performance, developing future leaders, optimizing processes, and supporting organizational growth.",
      "I am passionate about building high-performing teams, creating efficient operational structures, and delivering measurable business results through people, processes, and performance.",
    ],
  },
  tech: {
    p: "Tools & methodologies",
    h2: "Technical skills",
    content:
      "Hands-on proficiency across analytics, reporting, presentation, calibration, and process improvement tools that translate operational data into actionable decisions.",
    skillsTitle: "Technical skills & professional tools",
    tableTitle: "Technical proficiency",
  },
  contact: {
    p: "Let's connect",
    h2: "Connect",
    fullName: siteEnv.site.fullName,
    role: siteEnv.site.role,
    tagline: siteEnv.site.tagline,
    intro:
      "I am always open to professional networking, knowledge sharing, leadership discussions, and opportunities that encourage professional growth and innovation.",
    openTo: FORM_TOPICS,
    education: [
      {
        degree: "Bachelor of Commerce (B.Com)",
        institution: "Panjab University",
      },
    ],
  },
};
