import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import type { ResumeData, ResumeEducation } from '../resume.types';

interface EducationProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

type EducationField = Exclude<keyof ResumeEducation, 'summary'>;

const formatDate = (date: string) => {
  const match = /^(\d{4})-(\d{2})$/.exec(date);
  return match ? `${match[2]}/${match[1]}` : date;
};

const Education = ({ data, onChange }: EducationProps) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const updateEducation = (index: number, field: EducationField, value: string) => {
    const education = data.education.map((item, itemIndex) =>
      itemIndex === index ? { ...item, [field]: value } : item
    );
    onChange({ ...data, education });
  };

  const updateSummary = (index: number, summary: string) => {
    const education = data.education.map((item, itemIndex) =>
      itemIndex === index ? { ...item, summary } : item
    );
    onChange({ ...data, education });
  };

  const addEducation = () => {
    const newEducation: ResumeEducation = {
      institution: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      summary: '',
    };
    const newIndex = data.education.length;
    onChange({ ...data, education: [...data.education, newEducation] });
    setExpandedIndex(newIndex);
  };

  const removeEducation = (index: number) => {
    onChange({
      ...data,
      education: data.education.filter((_, itemIndex) => itemIndex !== index),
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
        <h3 className="text-xl font-semibold text-foreground">Educación</h3>
        <p className="mt-1 text-sm leading-5 text-muted">
          Formación, títulos y cursos relevantes, lo más reciente primero.
        </p>
      </header>

      <div className="space-y-3">
        {data.education.map((item, index) => {
          const isExpanded = expandedIndex === index;
          const dateRange = [item.startDate, item.endDate]
            .map(formatDate)
            .filter(Boolean)
            .join(' - ');

          return (
            <article
              key={index}
              className="overflow-hidden rounded-xl border border-border bg-surface"
            >
              <div className="flex items-center gap-2 px-4 py-3">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {item.degree.trim() || 'Sin título'}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {item.institution.trim() || 'Centro'}
                      {' · '}
                      {dateRange || 'inicio – fin'}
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
                    aria-label={`Eliminar formación ${item.degree || index + 1}`}
                    onClick={() => removeEducation(index)}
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
                      ['degree', 'Formación'],
                      ['institution', 'Centro educativo'],
                      ['location', 'Ubicación'],
                    ] as const
                  ).map(([field, label]) => (
                    <label
                      key={field}
                      className="block text-sm font-medium text-foreground"
                      htmlFor={`education-${index}-${field}`}
                    >
                      {label}
                      <input
                        id={`education-${index}-${field}`}
                        type="text"
                        value={item[field]}
                        onChange={event => updateEducation(index, field, event.target.value)}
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
                          htmlFor={`education-${index}-${field}`}
                        >
                          {label}
                          <input
                            id={`education-${index}-${field}`}
                            type="text"
                            placeholder="MM/AAAA"
                            value={formatDate(item[field])}
                            onChange={event => updateEducation(index, field, event.target.value)}
                            className="mt-1 block w-full rounded-md border border-border bg-surface px-3 py-3 text-sm font-normal text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
                          />
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label
                    className="block text-sm font-medium text-foreground"
                    htmlFor={`education-${index}-summary`}
                  >
                    Resumen
                    <textarea
                      id={`education-${index}-summary`}
                      value={item.summary}
                      maxLength={250}
                      onChange={event => updateSummary(index, event.target.value)}
                      placeholder="Asignaturas, proyectos y resultados importantes que demuestren lo que sabes hacer."
                      className="mt-1 block min-h-36 w-full resize-y rounded-md border border-border bg-surface px-4 py-3 text-sm font-normal leading-6 text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
                    />
                  </label>

                  <div className="flex items-center justify-between gap-3 text-xs text-muted">
                    <p>
                      Añade asignaturas, proyectos o calificaciones que demuestren tu idoneidad
                      para el puesto.
                    </p>
                    <span className="shrink-0">{item.summary.length} / 250</span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addEducation}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
      >
        <FontAwesomeIcon icon={faPlus} />
        Añadir educación
      </button>
    </section>
  );
};

export default Education;
