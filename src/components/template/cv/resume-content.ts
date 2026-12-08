import type {
  ResumeBasics,
  ResumeEducation,
  ResumeExperience,
  ResumeLanguage,
} from './resume.types';

export const hasText = (value: string) => value.trim().length > 0;

export const hasResumeHeaderContent = (basics: ResumeBasics) =>
  [
    basics.name,
    basics.surname,
    basics.profession,
    basics.email,
    basics.phone,
    basics.location,
    basics.linkedin,
    basics.website,
  ].some(hasText) || hasText(basics.photo);

export const getResumeContactLine = (basics: ResumeBasics) =>
  [basics.email, basics.phone, basics.location, basics.linkedin, basics.website]
    .filter(hasText)
    .join(' | ');

export const hasResumeExperienceContent = (job: ResumeExperience) =>
  [job.position, job.company, job.location, job.startDate, job.endDate].some(hasText) ||
  job.highlights.some(hasText);

export const hasResumeEducationContent = (item: ResumeEducation) =>
  [item.degree, item.institution, item.location, item.startDate, item.endDate, item.summary].some(
    hasText
  );

export const hasResumeLanguageContent = (language: ResumeLanguage) => hasText(language.language);
