import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { load } from '@tauri-apps/plugin-store';
import CV from './components/template/cv/CV';
import SelectMap from './components/typePDF/SelectMap';
import type { DocumentData } from './components/typePDF/types';
import Structure from './components/template/cv/data/Structure.json';
import type { ResumeData } from './components/template/cv/resume.types';
import AsideNavigation from './layout/AsideNavigation';

const ComingSoon = ({ document }: { document: DocumentData }) => (
  <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-12">
    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
      {document.category}
    </p>
    <h1 className="text-4xl font-bold tracking-tight text-foreground">{document.name}</h1>
    <p className="mt-4 text-lg text-muted">Próximamente</p>
  </main>
);

const SelectedDocumentRoute = ({ document }: { document: DocumentData | null }) => {
  const { documentId } = useParams();

  if (!document || document.id !== documentId || document.id === 'resume') {
    return <Navigate to="/documentos" replace />;
  }

  return <ComingSoon document={document} />;
};

const App = () => {
  const [activeDocument, setActiveDocument] = useState<DocumentData | null>(null);
  const [resumeData, setResumeData] = useState<ResumeData>(Structure as ResumeData);
  const [storeReady, setStoreReady] = useState(false);
  const [storeError, setStoreError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const storeRef = useRef<Awaited<ReturnType<typeof load>> | null>(null);
  const lastSavedResumeRef = useRef<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    const initializeResume = async () => {
      try {
        const store = await load('resume-data.json', { autoSave: false });
        const savedResume = await store.get<ResumeData>('resume');
        if (cancelled) return;

        storeRef.current = store;
        const resume = savedResume ?? (structuredClone(Structure) as ResumeData);

        if (!savedResume) {
          await store.set('resume', resume);
          await store.save();
        }

        if (cancelled) return;
        lastSavedResumeRef.current = JSON.stringify(resume);
        setResumeData(resume);
        setStoreReady(true);
      } catch (error) {
        if (!cancelled) {
          setStoreError(
            error instanceof Error ? error.message : 'Error desconocido al cargar los datos.'
          );
        }
      }
    };

    void initializeResume();

    return () => {
      cancelled = true;
    };
  }, []);

  const persistResume = useCallback(async (resume: ResumeData) => {
    const store = storeRef.current;
    if (!store) throw new Error('El almacenamiento todavía no está disponible.');

    await store.set('resume', resume);
    await store.save();
    lastSavedResumeRef.current = JSON.stringify(resume);
    setSaveError(null);
  }, []);

  useEffect(() => {
    if (!storeReady) return;

    const serializedResume = JSON.stringify(resumeData);
    if (serializedResume === lastSavedResumeRef.current) return;

    const timeoutId = window.setTimeout(() => {
      void persistResume(resumeData).catch(error => {
        setSaveError(
          error instanceof Error ? error.message : 'Error desconocido al guardar los datos.'
        );
      });
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [persistResume, resumeData, storeReady]);

  const selectDocument = (document: DocumentData) => {
    if (
      document.id !== 'resume' ||
      (activeDocument !== null && activeDocument.id !== document.id)
    ) {
      setResumeData(structuredClone(Structure) as ResumeData);
    }

    setActiveDocument(document);
    navigate(document.id === 'resume' ? '/cv' : `/documentos/${document.id}`);
  };

  return (
    <div id="inicio" className="flex min-h-screen">
      <AsideNavigation />
      <div className="min-w-0 flex-1">
        {storeError ? (
          <main className="mx-auto max-w-3xl p-8 text-foreground" role="alert">
            <h1 className="text-xl font-semibold">No se pudieron cargar los datos del CV</h1>
            <p className="mt-2 text-sm text-muted">{storeError}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-surface"
            >
              Reintentar
            </button>
          </main>
        ) : !storeReady ? (
          <main className="p-8 text-sm text-muted" role="status">
            Cargando datos del CV…
          </main>
        ) : (
          <>
            {saveError && (
              <div
                role="alert"
                className="fixed bottom-4 right-4 z-40 flex max-w-lg items-center gap-3 rounded-lg border border-border bg-surface p-4 text-sm text-foreground shadow-lg"
              >
                <span>No se guardaron los cambios: {saveError}</span>
                <button
                  type="button"
                  onClick={() => {
                    void persistResume(resumeData).catch(error => {
                      setSaveError(
                        error instanceof Error
                          ? error.message
                          : 'Error desconocido al guardar los datos.'
                      );
                    });
                  }}
                  className="shrink-0 font-semibold text-primary"
                >
                  Reintentar
                </button>
              </div>
            )}
            <Routes>
              <Route
                path="/"
                element={
                  <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-12">
                    <section className="max-w-3xl">
                      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                        Generador de documentos
                      </p>
                      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                        Crea documentos profesionales en minutos
                      </h1>
                      <p className="mt-5 text-lg leading-8 text-muted">
                        Elige una plantilla, completa tus datos y prepara tu documento PDF de forma
                        sencilla.
                      </p>
                      <Link
                        to="/documentos"
                        className="mt-8 inline-flex rounded-md bg-primary px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-primary/90"
                      >
                        Explorar documentos
                      </Link>
                    </section>

                    <section
                      className="mt-12 grid gap-4 sm:grid-cols-3"
                      aria-label="Cómo funciona"
                    >
                      {[
                        ['1', 'Elige una plantilla'],
                        ['2', 'Completa tus datos'],
                        ['3', 'Prepara tu PDF'],
                      ].map(([step, label]) => (
                        <div key={step} className="rounded-lg border border-border p-4">
                          <span className="text-sm font-bold text-primary">{step}</span>
                          <p className="mt-2 font-medium text-foreground">{label}</p>
                        </div>
                      ))}
                    </section>

                    <aside className="mt-8 max-w-3xl rounded-lg bg-surface-muted p-5 text-sm leading-6 text-muted">
                      <p className="font-semibold text-foreground">Privacidad desde el inicio</p>
                      <p className="mt-1">
                        No necesitas una cuenta. Tus datos no se envían a servidores ni se guardan
                        en la aplicación: el documento se genera en tu dispositivo. Si lo
                        descargas, el archivo queda localmente bajo tu control.
                      </p>
                    </aside>
                  </main>
                }
              />
              <Route
                path="/documentos"
                element={
                  <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    <section>
                      <SelectMap selectedId={activeDocument?.id} onSelect={selectDocument} />
                    </section>
                  </main>
                }
              />
              <Route
                path="/documentos/:documentId"
                element={<SelectedDocumentRoute document={activeDocument} />}
              />
              <Route
                path="/cv"
                element={<CV data={resumeData} onChange={setResumeData} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </>
        )}
      </div>
    </div>
  );
};

export default App;
