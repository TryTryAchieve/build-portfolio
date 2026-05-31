import type {
  User,
  PersonalInfo,
  Experience,
  Project,
  SkillCategory,
  Education,
  PortfolioStatus,
} from "@prisma/client";

export type { User, PersonalInfo, Experience, Project, SkillCategory, Education, PortfolioStatus };

export interface PortfolioData {
  user: User;
  personalInfo: PersonalInfo | null;
  experiences: Experience[];
  projects: Project[];
  skillCategories: SkillCategory[];
  educations: Education[];
}

export interface Highlight {
  icon: string;
  title: string;
  description: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Skill {
  name: string;
  isHighlighted: boolean;
}

export type FieldErrors = Record<string, string>;

export interface ActionResult {
  success: boolean;
  error?: string;
  fieldErrors?: FieldErrors;
}
