import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faXmark } from '@fortawesome/free-solid-svg-icons';
import type { ResumeData } from '../resume.types';

interface SkillsProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const Skills = ({ data, onChange }: SkillsProps) => {
  const [skillInput, setSkillInput] = useState('');
  const [error, setError] = useState('');

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill) return;

    if (data.skills.some(existing => existing.toLocaleLowerCase() === skill.toLocaleLowerCase())) {
      setError('Esta habilidad ya está agregada.');
      return;
    }

    onChange({ ...data, skills: [...data.skills, skill] });
    setSkillInput('');
    setError('');
  };

  const removeSkill = (skillToRemove: string) => {
    onChange({
      ...data,
      skills: data.skills.filter(skill => skill !== skillToRemove),
    });
  };

  return (
    <section className="space-y-4">
      <header>
        <h3 className="text-xl font-semibold text-foreground">Habilidades</h3>
        <p className="mt-1 text-sm leading-5 text-muted">
          Habilidades técnicas y personales relevantes para el puesto, las más destacadas primero.
          Intenta incluir entre 8 y 10.
        </p>
      </header>

      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor="skill-input">
          Añadir una habilidad
        </label>
        <input
          id="skill-input"
          type="text"
          value={skillInput}
          onChange={event => {
            setSkillInput(event.target.value);
            setError('');
          }}
          onKeyDown={event => {
            if (event.key === 'Enter') {
              event.preventDefault();
              addSkill();
            }
          }}
          placeholder="Añade una habilidad y presiona Enter"
          className="min-w-0 flex-1 rounded-md border border-border bg-surface-muted px-3 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
        />
        <button
          type="button"
          onClick={addSkill}
          disabled={!skillInput.trim()}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FontAwesomeIcon icon={faPlus} />
          Añadir
        </button>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      {data.skills.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Habilidades añadidas">
          {data.skills.map((skill, index) => (
            <li
              key={`${skill}-${index}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
            >
              {skill}
              <button
                type="button"
                aria-label={`Eliminar habilidad ${skill}`}
                onClick={() => removeSkill(skill)}
                className="flex h-5 w-5 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Skills;
