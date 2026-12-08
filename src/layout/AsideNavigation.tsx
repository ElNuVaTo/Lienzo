import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faFileLines,
  faFilePdf,
  faFolderOpen,
  faGear,
  faHouse,
} from '@fortawesome/free-solid-svg-icons';
import { useCallback, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import SettingsModal from './SettingsModal';

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
    isActive
      ? 'bg-primary text-surface'
      : 'text-muted hover:bg-surface-muted hover:text-foreground'
  }`;

const AsideNavigation = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const closeSettings = useCallback(() => setIsSettingsOpen(false), []);
  const navigate = useNavigate();

  const goBack = () => {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === 'number' && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <aside className="min-h-screen w-16 shrink-0 border-r border-border bg-surface">
        <nav
          aria-label="Navegación principal"
          className="sticky top-0 flex h-screen flex-col items-center gap-2 py-2"
        >
          <button
            type="button"
            aria-label="Volver a la página anterior"
            title="Volver"
            onClick={goBack}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>

          <div aria-hidden="true" className="h-px w-8 bg-border" />

          <div className="flex flex-col items-center gap-2">
            <NavLink
              to="/documentos"
              aria-label="Explorar documentos"
              title="Explorar documentos"
              className={linkClassName}
            >
              <FontAwesomeIcon icon={faFileLines} />
            </NavLink>

            <NavLink
              to="/cv"
              aria-label="Generador PDF"
              title="Generador PDF"
              className={linkClassName}
            >
              <FontAwesomeIcon icon={faFilePdf} />
            </NavLink>

            <button
              type="button"
              aria-label="Mis archivos (próximamente)"
              title="Mis archivos (próximamente)"
              disabled
              className="flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-lg text-muted opacity-50"
            >
              <FontAwesomeIcon icon={faFolderOpen} />
            </button>
          </div>

          <div className="mt-auto flex flex-col items-center gap-2">
            <button
              type="button"
              aria-label="Abrir ajustes"
              title="Ajustes"
              onClick={() => setIsSettingsOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
            >
              <FontAwesomeIcon icon={faGear} />
            </button>

            <NavLink
              to="/"
              end
              aria-label="Introducción"
              title="Introducción"
              className={linkClassName}
            >
              <FontAwesomeIcon icon={faHouse} />
            </NavLink>
          </div>
        </nav>
      </aside>
      <SettingsModal isOpen={isSettingsOpen} onClose={closeSettings} />
    </>
  );
};

export default AsideNavigation;
