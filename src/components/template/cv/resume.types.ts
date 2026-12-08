export type TemplateId =
  | 'harvard-classic'
  | 'executive-clean'
  | 'modern-minimal';

export interface ResumeBasics {
  name: string;
  surname: string;
  profession: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  photo: string;
  summary: string;
}

export interface ResumeExperience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
}

export interface ResumeLanguage {
  language: string;
  fluency: string;
}

export interface ResumeData {
  selectedTemplate: TemplateId;
  basics: ResumeBasics;
  experience: ResumeExperience[];
  education: ResumeEducation[];
  skills: string[];
  languages: ResumeLanguage[];
}
