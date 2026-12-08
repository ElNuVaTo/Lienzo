import { Document, Image, Page, Text, View } from '@react-pdf/renderer';
import Structure from './data/Structure.json';
import type { ResumeData } from './resume.types';
import {
  getResumeContactLine,
  hasResumeEducationContent,
  hasResumeExperienceContent,
  hasResumeHeaderContent,
  hasResumeLanguageContent,
  hasText,
} from './resume-content';
import { tw } from './pdfTw';

interface ModernMinimalProps {
  data?: ResumeData;
}

const ModernMinimal = ({ data = Structure as ResumeData }: ModernMinimalProps) => {
  const { basics, experience, education, skills, languages } = data;
  const visibleExperience = experience.filter(hasResumeExperienceContent);
  const visibleEducation = education.filter(hasResumeEducationContent);
  const visibleSkills = skills.filter(hasText);
  const visibleLanguages = languages.filter(hasResumeLanguageContent);
  const fullName = [basics.name, basics.surname].filter(hasText).join(' ');
  const contactLine = getResumeContactLine(basics);

  return (
    <Document>
      <Page size="A4" style={tw('p-[30px] font-sans text-[8px] text-foreground')}>
        {hasResumeHeaderContent(basics) && (
          <View style={tw('flex-row items-center mb-[12px]')}>
            {hasText(basics.photo) && (
              <Image src={basics.photo} style={tw('w-[52px] h-[52px] rounded-full mr-[10px]')} />
            )}
            <View style={tw('flex-1')}>
              {hasText(fullName) && <Text style={tw('text-[20px] mb-[3px]')}>{fullName}</Text>}
              {hasText(basics.profession) && (
                <Text style={tw('text-[8px] mb-[3px]')}>{basics.profession}</Text>
              )}
              {hasText(contactLine) && <Text style={tw('text-[7px] mb-[8px]')}>{contactLine}</Text>}
            </View>
          </View>
        )}

        {hasText(basics.summary) && (
          <View style={tw('mb-[9px]')}>
            <Text style={tw('text-[8px] font-bold text-primary border-b-[0.8px] border-primary pb-[3px] mb-[5px]')}>
              PERFIL
            </Text>
            <Text>{basics.summary}</Text>
          </View>
        )}

        {visibleExperience.length > 0 && (
          <View style={tw('mb-[9px]')}>
            <Text style={tw('text-[8px] font-bold text-primary border-b-[0.8px] border-primary pb-[3px] mb-[5px]')}>
              EXPERIENCIA
            </Text>
            {visibleExperience.map((job, index) => {
              const roleAndCompany = [job.position, job.company].filter(hasText).join(' - ');
              const dates = [job.startDate, job.endDate].filter(hasText).join(' - ');
              const highlights = job.highlights.filter(hasText);

              return (
                <View key={index} style={tw('mb-[6px]')}>
                  {(hasText(roleAndCompany) || hasText(dates)) && (
                    <View style={tw('flex-row justify-between mb-[2px]')}>
                      {hasText(roleAndCompany) && <Text style={tw('font-bold')}>{roleAndCompany}</Text>}
                      {hasText(dates) && <Text>{dates}</Text>}
                    </View>
                  )}
                  {hasText(job.location) && <Text style={tw('mb-[2px]')}>{job.location}</Text>}
                  {highlights.map((highlight, i) => (
                    <View key={i} style={tw('flex-row mb-[1px]')}>
                      <Text style={tw('w-[8px]')}>•</Text>
                      <Text style={tw('flex-1 leading-[1.25]')}>{highlight}</Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </View>
        )}

        {visibleEducation.length > 0 && (
          <View style={tw('mb-[9px]')}>
            <Text style={tw('text-[8px] font-bold text-primary border-b-[0.8px] border-primary pb-[3px] mb-[5px]')}>
              EDUCACIÓN
            </Text>
            {visibleEducation.map((item, index) => {
              const degreeAndInstitution = [item.degree, item.institution]
                .filter(hasText)
                .join(' - ');
              const dates = [item.startDate, item.endDate].filter(hasText).join(' - ');

              return (
                <View key={index} style={tw('mb-[4px]')}>
                  {(hasText(degreeAndInstitution) || hasText(dates)) && (
                    <View style={tw('flex-row justify-between mb-[2px]')}>
                      {hasText(degreeAndInstitution) && (
                        <Text style={tw('font-bold')}>{degreeAndInstitution}</Text>
                      )}
                      {hasText(dates) && <Text>{dates}</Text>}
                    </View>
                  )}
                  {hasText(item.location) && <Text style={tw('mb-[2px]')}>{item.location}</Text>}
                  {hasText(item.summary) && <Text>{item.summary}</Text>}
                </View>
              );
            })}
          </View>
        )}

        {visibleSkills.length > 0 && (
          <View style={tw('mb-[9px]')}>
            <Text style={tw('text-[8px] font-bold text-primary border-b-[0.8px] border-primary pb-[3px] mb-[5px]')}>
              HABILIDADES
            </Text>
            <Text>{visibleSkills.join(' • ')}</Text>
          </View>
        )}

        {visibleLanguages.length > 0 && (
          <View>
            <Text style={tw('text-[8px] font-bold text-primary border-b-[0.8px] border-primary pb-[3px] mb-[5px]')}>
              IDIOMAS
            </Text>
            {visibleLanguages.map((language, index) => (
              <Text key={`${language.language}-${index}`}>
                {language.language}
                {hasText(language.fluency) ? `: ${language.fluency}` : ''}
              </Text>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};

export default ModernMinimal;
