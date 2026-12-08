import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import type { ResumeData, ResumeExperience } from '../resume.types';

interface ExperienceProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

type ExperienceField = Exclude<keyof ResumeExperience, 'highlights'>;

const formatDate = (date: string) => {
  const match = /^(\d{4})-(\d{2})$/.exec(date);
  return match ? `${match[2]}/${match[1]}` : date;
};

const Experience = ({ data, onChange }: ExperienceProps) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const updateExperience = (index: number, field: ExperienceField, value: string) => {
    const experience = data.experience.map((item, itemIndex) =>
      itemIndex === index ? { ...item, [field]: value } : item
    );
    onChange({ ...data, experience });
  };

  const updateDescription = (index: number, value: string) => {
    const experience = data.experience.map((item, itemIndex) =>
      itemIndex === index
        ? { ...item, highlights: value ? value.split(/\r?\n/) : [] }
        : item
    );
    onChange({ ...data, experience });
  };

  const addExperience = () => {
    const newExperience: ResumeExperience = {
      position: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      highlights: [],
    };
    const newIndex = data.experience.length;
    onChange({ ...data, experience: [...data.experience, newExperience] });
    setExpandedIndex(newIndex);
  };

  const removeExperience = (index: number) => {
    onChange({
      ...data,
      experience: data.experience.filter((_, itemIndex) => itemIndex !== index),
    });
    setExpandedIndex(current => {
      if (current === index) return null;
      if (current !== null && current > index) return current - 1;
      return current;
    });
  };

  return (
    <section className="space-y-4">
      <header>
        <h3 className="text-xl font-semibold text-foreground">Experiencia laboral</h3>
        <p className="mt-1 text-sm leading-5 text-muted">
          Dónde has trabajado, lo más reciente primero. Describe en unas líneas lo que lograste en
          cada puesto.
        </p>
      </header>

      <div className="space-y-3">
        {data.experience.map((job, jobIndex) => {
          const isExpanded = expandedIndex === jobIndex;
          const description = job.highlights.join('\n');
          const dateRange = [job.startDate, job.endDate]
            .map(formatDate)
            .filter(Boolean)
            .join(' - ');

          return (
            <article
              key={jobIndex}
              className="overflow-hidden rounded-xl border border-border bg-surface"
            >
              <div className="flex items-center gap-2 px-4 py-3">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedIndex(isExpanded ? null : jobIndex)}
                  className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {job.position.trim() || 'Sin título'}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {dateRange || 'Fecha de inicio y fin'}
                    </span>
                  </span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`shrink-0 text-muted transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isExpanded && (
                  <button
                    type="button"
                    aria-label={`Eliminar experiencia ${job.position || jobIndex + 1}`}
                    onClick={() => removeExperience(jobIndex)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                )}
              </div>

              {isExpanded && (
                <div className="space-y-4 border-t border-border p-4">
                  {(
                    [
                      ['position', 'Nombre del cargo/puesto'],
                      ['company', 'Compañía'],
                      ['location', 'Ubicación'],
                    ] as const
                  ).map(([field, label]) => (
                    <label
                      key={field}
                      className="block text-sm font-medium text-foreground"
                      htmlFor={`experience-${jobIndex}-${field}`}
                    >
                      {label}
                      <input
                        id={`experience-${jobIndex}-${field}`}
                        type="text"
                        value={job[field]}
                        onChange={event =>
                          updateExperience(jobIndex, field, event.target.value)
                        }
                        className="mt-1 block w-full rounded-md border border-border bg-surface px-3 py-3 font-normal focus:border-primary focus:outline-none"
                      />
                    </label>
                  ))}

                  <fieldset>
                    <legend className="text-sm font-medium text-foreground">
                      Fecha de inicio y fin
                    </legend>
                    <div className="mt-1 grid grid-cols-2 gap-3">
                      {(
                        [
                          ['startDate', 'Inicio'],
                          ['endDate', 'Fin'],
                        ] as const
                      ).map(([field, label]) => (
                        <label
                          key={field}
                          className="block text-xs text-muted"
                          htmlFor={`experience-${jobIndex}-${field}`}
                        >
                          {label}
                          <input
                            id={`experience-${jobIndex}-${field}`}
                            type="text"
                            placeholder="MM/AAAA"
                            value={formatDate(job[field])}
                            onChange={event =>
                              updateExperience(jobIndex, field, event.target.value)
                            }
                            className="block w-full rounded-md border border-border bg-surface px-3 py-3 text-sm font-normal text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label
                    className="block text-sm font-medium text-foreground"
                    htmlFor={`experience-${jobIndex}-description`}
                  >
                    Descripción
                    <textarea
                      id={`experience-${jobIndex}-description`}
                      value={description}
                      onChange={event => updateDescription(jobIndex, event.target.value)}
                      placeholder="Describe lo que hiciste y lograste en este puesto."
                      className="mt-1 block min-h-36 w-full resize-y rounded-md border border-border bg-surface px-4 py-3 text-sm font-normal leading-6 text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
                    />
                  </label>

                  <div className="flex items-center justify-between gap-3 text-xs text-muted">
                    <p>Entre 200 y 400 caracteres con resultados cuantificables es ideal.</p>
                    <span className="shrink-0">{description.length} / 200–400</span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addExperience}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
      >
        <FontAwesomeIcon icon={faPlus} />
        Añadir experiencia laboral
      </button>
    </section>
  );
};

export default Experience;
