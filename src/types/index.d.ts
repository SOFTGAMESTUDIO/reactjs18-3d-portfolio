export type TCommonProps = {
  title?: string;
  name?: string;
  icon?: string;
};

export type TExperience = {
  companyName: string;
  roleNumber: string;
  summary: string;
  iconBg: string;
  date: string;
  points: string[];
  pointsHeading: string;
} & Required<Omit<TCommonProps, "name">>;

export type TExpertiseArea = {
  title: string;
  image: string;
  accentClass: string;
  items: string[];
};

export type TPhilosophyPillar = {
  title: string;
  description: string;
  tag: string;
};

export type TTechnicalSkill = {
  name: string;
  description: string;
  icon: string;
};

export type TProficiencyRow = {
  tool: string;
  application: string;
  category: string;
};

export type TTechnology = Required<Omit<TCommonProps, "title">>;

export type TNavLink = {
  id: string;
} & Required<Pick<TCommonProps, "title">>;

export type TService = Required<Omit<TCommonProps, "name">>;

export type TMotion = {
  direction: "up" | "down" | "left" | "right" | "";
  type: "tween" | "spring" | "just" | "";
  delay: number;
  duration: number;
};

export type TEducationItem = {
  degree: string;
  institution: string;
};

export type THighlightMetric = {
  value: string;
  label: string;
};
