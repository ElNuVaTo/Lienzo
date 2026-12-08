import { useState } from 'react';
import type { ResumeData } from '../resume.types';
import './normalize.css';
import Basic from './Basic';
import Experience from './Experience';
import Language from './Language';
import Education from './Education';
import Skills from './Skills';
import StyleTemplate from './StyleTemplate';

interface FormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const Form = ({ data, onChange }: FormProps) => {
  const [step, setStep] = useState(0);
  const steps = [
    'Información personal',
    'Educación',
    'Experiencia',
    'Idiomas',
    'Habilidades',
    'Plantilla',
  ];

  const renderStepContent = (currentStep: number) => {
    const render = {
      0: <Basic data={data} onChange={onChange} />,
      1: <Education data={data} onChange={onChange} />,
      2: <Experience data={data} onChange={onChange} />,
      3: <Language data={data} onChange={onChange} />,
      4: <Skills data={data} onChange={onChange} />,
      5: <StyleTemplate data={data} onChange={onChange} />,
    };

    return render[currentStep as keyof typeof render] ?? null;
  };

  return (
    <form className="resume-form relative">
      <div className="resume-form__content">{renderStepContent(step)}</div>

      <div className="resume-form__pagination">
        <button
          type="button"
          onClick={() => setStep(current => Math.max(0, current - 1))}
          disabled={step === 0}
        >
          Anterior
        </button>
        {step < steps.length - 1 && (
          <button type="button" onClick={() => setStep(current => current + 1)}>
            Siguiente
          </button>
        )}
      </div>
    </form>
  );
};

export default Form;
