export type ProjectCategory = 'RAG & AI' | 'AI Agents' | 'Automation & Data';

export interface Project {
  title: string;
  category: ProjectCategory;
  tech: string[];
  description: string[];
  impact: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlight?: string;
  points: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  coursework: string[];
}
