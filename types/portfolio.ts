export type ProjectMetric = {
  label: string;
  value: string;
  detail?: string;
  highlight?: boolean;
};

export type ProjectEnsembleWeight = {
  label: string;
  percentage: number;
};

export type ProjectVisualKind = "booklens" | "mock-interview" | "kutira" | "health";

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  capabilities: string[];
  technologies: string[];
  variant: "flagship" | "featured" | "standard";
  visual?: ProjectVisualKind;
  metrics?: ProjectMetric[];
  ensembleWeights?: ProjectEnsembleWeight[];
  featured?: boolean;
  projectUrl?: string;
  githubUrl?: string;
};

export type Interest = {
  title: string;
  description: string;
  icon: "sparkles" | "message" | "brain" | "eye" | "network";
  index: string;
};

export type SkillGroup = {
  name: string;
  description: string;
  skills: string[];
  emphasis?: boolean;
};

export type Experience = {
  company: string;
  role: string;
  description: string;
  technologies: string[];
  period?: string;
};

export type Education = {
  degree: string;
  institution: string;
  affiliation?: string;
  location?: string;
  status?: string;
  cgpa?: number;
  period?: string;
};

export type SocialLinks = {
  github?: string;
  linkedin?: string;
  email?: string;
};
