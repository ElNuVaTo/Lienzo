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

interface HarvardClassicProps {
  data?: ResumeData;
}

const HarvardClassic = ({ data = Structure as ResumeData }: HarvardClassicProps) => {
  const { basics, experience, education, skills, languages } = data;
  const visibleExperience = experience.filter(hasResumeExperienceContent);
  const visibleEducation = education.filter(hasResumeEducationContent);
  const visibleSkills = skills.filter(hasText);
  const visibleLanguages = languages.filter(hasResumeLanguageContent);
  const fullName = [basics.name, basics.surname].filter(hasText).join(' ');
  const contactLine = getResumeContactLine(basics);

  return (
    <Document>
      <Page size="A4" style={tw('p-[34px] font-serif text-[8px] text-foreground')}>
        {hasResumeHeaderContent(basics) && (
          <View style={tw('items-center text-center mb-[10px]')}>
            {hasText(basics.photo) && (
              <Image src={basics.photo} style={tw('w-[52px] h-[52px] rounded-full mb-[6px]')} />
            )}
            {hasText(fullName) && (
              <Text style={tw('text-[15px] font-bold mb-[3px]')}>{fullName}</Text>
            )}
            {hasText(basics.profession) && (
              <Text style={tw('text-[8px] mb-[2px]')}>{basics.profession}</Text>
            )}
            {hasText(contactLine) && <Text style={tw('text-[7px] mb-[8px]')}>{contactLine}</Text>}
          </View>
        )}

        {hasText(basics.summary) && (
          <View style={tw('mb-[8px]')}>
            <Text
              style={tw(
                'text-[8px] font-bold text-center border-b-[0.7px] border-primary mb-[4px] pb-[2px]'
              )}
            >
              PERFIL PROFESIONAL
            </Text>
            <Text style={tw('text-justify leading-[1.35]')}>{basics.summary}</Text>
          </View>
        )}

        {visibleExperience.length > 0 && (
          <View style={tw('mb-[8px]')}>
            <Text
              style={tw(
                'text-[8px] font-bold text-center border-b-[0.7px] border-primary mb-[4px] pb-[2px]'
              )}
            >
              EXPERIENCIA
            </Text>
            {visibleExperience.map((job, index) => {
              const roleAndCompany = [job.position, job.company].filter(hasText).join(' - ');
              const dates = [job.startDate, job.endDate].filter(hasText).join(' - ');
              const highlights = job.highlights.filter(hasText);

              return (
                <View key={index} style={tw('mb-[5px]')}>
                  {(hasText(roleAndCompany) || hasText(dates)) && (
                    <View style={tw('flex-row justify-between font-bold mb-[2px]')}>
                      {hasText(roleAndCompany) && <Text>{roleAndCompany}</Text>}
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
          <View style={tw('mb-[8px]')}>
            <Text
              style={tw(
                'text-[8px] font-bold text-center border-b-[0.7px] border-primary mb-[4px] pb-[2px]'
              )}
            >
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
                    <View style={tw('flex-row justify-between font-bold mb-[2px]')}>
                      {hasText(degreeAndInstitution) && <Text>{degreeAndInstitution}</Text>}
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
          <View style={tw('mb-[8px]')}>
            <Text
              style={tw(
                'text-[8px] font-bold text-center border-b-[0.7px] border-primary mb-[4px] pb-[2px]'
              )}
            >
              HABILIDADES
            </Text>
            <View style={tw('flex-row justify-between')}>
              <View style={tw('pl-[8px]')}>
                {visibleSkills.slice(0, Math.ceil(visibleSkills.length / 2)).map(skill => (
                  <Text key={skill}>• {skill}</Text>
                ))}
              </View>
              <View style={tw('pl-[8px]')}>
                {visibleSkills.slice(Math.ceil(visibleSkills.length / 2)).map(skill => (
                  <Text key={skill}>• {skill}</Text>
                ))}
              </View>
            </View>
          </View>
        )}

        {visibleLanguages.length > 0 && (
          <View style={tw('mb-[8px]')}>
            <Text
              style={tw(
                'text-[8px] font-bold text-center border-b-[0.7px] border-primary mb-[4px] pb-[2px]'
              )}
            >
              IDIOMAS
            </Text>
            {visibleLanguages.map((language, index) => (
              <Text key={`${language.language}-${index}`} style={tw('text-[8px]')}>
                • {language.language}
                {hasText(language.fluency) ? `: ${language.fluency}` : ''}
              </Text>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};

export default HarvardClassic;
