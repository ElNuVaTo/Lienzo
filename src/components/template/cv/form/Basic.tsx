import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { faCamera } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { ResumeData } from '../resume.types';
import Input from '../../../input/Input';

interface BasicProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const Basic = ({ data, onChange }: BasicProps) => {
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState('');

  const updateBasics = (field: keyof ResumeData['basics'], value: string) => {
    onChange({ ...data, basics: { ...data.basics, [field]: value } });
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'image/jpeg' && file.type !== 'image/png') {
      setPhotoError('Selecciona una imagen JPG o PNG.');
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setPhotoError('No se pudo leer la imagen. Inténtalo nuevamente.');
        if (photoInputRef.current) photoInputRef.current.value = '';
        return;
      }

      updateBasics('photo', reader.result);
      setPhotoError('');
    };
    reader.onerror = () => {
      setPhotoError('No se pudo leer la imagen. Inténtalo nuevamente.');
      if (photoInputRef.current) photoInputRef.current.value = '';
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <section className="resume-form__section">
        <h3 className="text-xl font-semibold text-foreground">Datos personales</h3>
        <p className="mb-5 mt-1 text-sm text-muted">
          Agrega tus datos de contacto y el cargo que buscas.
        </p>

        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-muted text-muted">
              {data.basics.photo ? (
                <img
                  src={data.basics.photo}
                  alt="Vista previa de la foto"
                  className="h-full w-full object-cover"
                />
              ) : (
                <FontAwesomeIcon icon={faCamera} className="text-xl" />
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Añadir foto <span className="font-normal text-muted">(opcional)</span>
              </p>
              <p className="text-xs text-muted">Solo se incluye en el PDF que generes.</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="rounded-full border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
            >
              Añadir foto
            </button>
            <input
              ref={photoInputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={handlePhotoChange}
              className="sr-only"
              aria-label="Seleccionar foto"
            />
            {data.basics.photo && (
              <button
                type="button"
                onClick={() => {
                  updateBasics('photo', '');
                  if (photoInputRef.current) photoInputRef.current.value = '';
                }}
                className="text-xs text-muted underline hover:text-foreground"
              >
                Quitar
              </button>
            )}
          </div>
        </div>
        {photoError && (
          <p role="alert" className="mb-3 text-sm text-red-700">
            {photoError}
          </p>
        )}

        <div className="mb-4">
          <Input
            label="Cargo deseado"
            defaultValue={data.basics.profession}
            onChange={value => updateBasics('profession', value)}
          />
        </div>

        <div
          className="grid gap-x-4"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 12rem), 1fr))',
          }}
        >
          {(
            [
              ['name', 'Nombre'],
              ['surname', 'Apellidos'],
              ['email', 'Correo electrónico'],
              ['phone', 'Teléfono'],
              ['location', 'Ciudad'],
              ['linkedin', 'LinkedIn'],
            ] as const
          ).map(([field, label]) => (
            <Input
              key={field}
              label={label}
              defaultValue={data.basics[field]}
              onChange={value => updateBasics(field, value)}
            />
          ))}
        </div>

        <Input
          label="Sitio web (opcional)"
          defaultValue={data.basics.website}
          onChange={value => updateBasics('website', value)}
        />

        <label className="block text-sm font-medium text-foreground">
          Resumen
          <textarea
            value={data.basics.summary}
            onChange={event => updateBasics('summary', event.target.value)}

            className="rounded-md border border-border bg-surface px-3 py-2"
          />
        </label>
      </section>
    </>
  );
};

export default Basic;
