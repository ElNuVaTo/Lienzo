import type { ResumeData, TemplateId } from '../resume.types';

interface StyleTemplateProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const StyleTemplate = ({ data, onChange }: StyleTemplateProps) => {
  return (
    <>
      <label>
        Plantilla
        <select
          value={data.selectedTemplate}
          onChange={event =>
            onChange({ ...data, selectedTemplate: event.target.value as TemplateId })
          }
        >
          <option value="harvard-classic">Harvard Clásico</option>
          <option value="executive-clean">Ejecutivo Limpio</option>
          <option value="modern-minimal">Minimalista Moderno</option>
        </select>
      </label>
    </>
  );
};

export default StyleTemplate;
