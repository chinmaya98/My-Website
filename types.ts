
export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface ResumeData {
  name: string;
  contact: string;
  links: { label: string; url: string }[];
  experience: Experience[];
  skills: SkillCategory[];
  education: { degree: string; school: string; location: string; details: string }[];
  projects: Project[];
  publications: { title: string; link: string; year: string }[];
}

export interface AuditResponse {
  score: number;
  summary: string;
  strengths: string[];
  recommendations: string[];
  roleFit: {
    role: string;
    suitability: string;
  }[];
}
