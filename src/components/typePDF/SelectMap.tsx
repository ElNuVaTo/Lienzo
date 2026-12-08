import SelectCard from './SelectCard';
import type { SelectMapProps } from './types';

const documents = [
  {
    id: 'resume',
    name: 'Currículum vitae',
    description: 'Presenta experiencia, habilidades y formación.',
    category: 'Personal',
    icon: '▤',
    color: 'blue',
    preview: ['Información personal', 'Experiencia laboral', 'Educación'],
  },
  {
    id: 'medical-record',
    name: 'Ficha médica',
    description: 'Registro de información médica del paciente.',
    category: 'Salud',
    icon: '✚',
    color: 'emerald',
    preview: ['Datos del paciente', 'Antecedentes médicos', 'Diagnóstico'],
  },

  {
    id: 'medical-report',
    name: 'Informe médico',
    description: 'Documento para informes y evaluaciones médicas.',
    category: 'Salud',
    icon: '♡',
    color: 'rose',
    preview: ['Información general', 'Evaluación', 'Observaciones'],
  },
  {
    id: 'clinical-history',
    name: 'Historial clínico',
    description: 'Seguimiento de consultas y antecedentes.',
    category: 'Salud',
    icon: '▥',
    color: 'violet',
    preview: ['Historial', 'Consultas', 'Tratamientos'],
  },
  {
    id: 'general-report',
    name: 'Informe general',
    description: 'Plantilla para informes y documentos generales.',
    category: 'General',
    icon: '▧',
    color: 'amber',
    preview: ['Título', 'Contenido', 'Conclusiones'],
  },
];
const SelectMap = ({ onSelect, selectedId }: SelectMapProps) => {
  return (
    <>
      <div className="flex flex-wrap gap-5">
        {documents.map(data => (
          <SelectCard key={data.id} data={data} onSelect={onSelect} selectedId={selectedId} />
        ))}
      </div>
    </>
  );
};

export default SelectMap;
