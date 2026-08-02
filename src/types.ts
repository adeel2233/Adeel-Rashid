export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'AI & Automation' | 'WordPress' | 'UI/UX' | 'Ecommerce';
  description: string;
  fullDescription: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  problemStatement?: string;
  solution?: string;
  results?: string[];
  client?: string;
  completionYear?: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'CMS' | 'AI' | 'Tools' | 'Marketing';
  level: number; // 0-100
  iconName: string;
  description: string;
  color: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  companyOrContext: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
  highlight: string;
  type: 'work' | 'education' | 'freelance';
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  country: string;
  projectType: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
  tags: string[];
  author: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  skills: string[];
  icon: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  description: string;
}
