export type SectionId =
  | 'inicio'
  | 'sobre-mi'
  | 'tecnologias'
  | 'proyectos'
  | 'certificaciones'
  | 'contacto';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export type SkillCategoryIcon = 'server' | 'layout' | 'database' | 'wrench';

export interface SkillItem {
  name: string;
  logo: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: SkillCategoryIcon;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  context: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  repoUrl: string;
  demoUrl?: string;
}

export type CertificateCategory = 'all' | 'frontend' | 'backend-data' | 'tools-ai';

export interface Certificate {
  id: string;
  title: string;
  institution: string;
  image: string;
  imageAlt: string;
  credentialUrl: string;
  category: Exclude<CertificateCategory, 'all'>;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  icon: 'graduation' | 'code' | 'users';
}

export interface PersonalProfile {
  name: string;
  fullName: string;
  brand: string;
  role: string;
  secondaryRole: string;
  academicStatus: string;
  heroSummary: string;
  aboutParagraphs: string[];
  aboutHighlights: AboutHighlight[];
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  cvUrl: string;
  cvFileName: string;
  profileImage: string;
  profileImageAlt: string;
  formSubmitEndpoint: string;
}
