import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';
import type { ResumeData, ResumeLanguage } from '../resume.types';

interface LanguageProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

type LanguageField = keyof ResumeLanguage;

const proficiencyLevels = ['Básico', 'Intermedio', 'Avanzado', 'Fluido', 'Nativo'];

const Language = ({ data, onChange }: LanguageProps) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const updateLanguage = (index: number, field: LanguageField, value: string) => {
    const languages = data.languages.map((item, itemIndex) =>
      itemIndex === index ? { ...item, [field]: value } : item
    );
    onChange({ ...data, languages });
  };

  const addLanguage = () => {
    const newIndex = data.languages.length;
    onChange({
      ...data,
      languages: [...data.languages, { language: '', fluency: 'Nativo' }],
    });
    setExpandedIndex(newIndex);
  };

  const removeLanguage = (index: number) => {
    onChange({
      ...data,
      languages: data.languages.filter((_, itemIndex) => itemIndex !== index),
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
        <h3 className="text-xl font-semibold text-foreground">Idiomas</h3>
        <p className="mt-1 text-sm leading-5 text-muted">
          Qué idiomas hablas y con qué nivel.
        </p>
      </header>

      <div className="space-y-3">
        {data.languages.map((language, index) => {
          const isExpanded = expandedIndex === index;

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
                      {language.language.trim() || 'Sin título'}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {language.fluency || 'Nativo'}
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
                    aria-label={`Eliminar idioma ${language.language || index + 1}`}
                    onClick={() => removeLanguage(index)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                )}
              </div>

              {isExpanded && (
                <div className="space-y-4 border-t border-border p-4">
                  <label
                    className="block text-sm font-medium text-foreground"
                    htmlFor={`language-${index}-name`}
                  >
                    Idioma
                    <input
                      id={`language-${index}-name`}
                      type="text"
                      value={language.language}
                      onChange={event =>
                        updateLanguage(index, 'language', event.target.value)
                      }
                      className="mt-1 block w-full rounded-md border border-border bg-surface px-3 py-3 font-normal focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label
                    className="block text-sm font-medium text-foreground"
                    htmlFor={`language-${index}-fluency`}
                  >
                    Nivel de competencia
                    <select
                      id={`language-${index}-fluency`}
                      value={language.fluency}
                      onChange={event =>
                        updateLanguage(index, 'fluency', event.target.value)
                      }
                      className="mt-1 block w-full rounded-md border border-border bg-surface-muted px-3 py-3 font-normal text-foreground focus:border-primary focus:outline-none"
                    >
                      {proficiencyLevels.map(level => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addLanguage}
        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
      >
        <FontAwesomeIcon icon={faPlus} />
        Agregar idioma
      </button>
    </section>
  );
};

export default Language;
