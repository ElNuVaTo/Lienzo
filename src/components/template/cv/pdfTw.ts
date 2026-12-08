import { createTw } from '@react-pdf/tailwind';

type PdfTailwind = ReturnType<typeof createTw>;

let pdfTailwind: PdfTailwind | undefined;

const getPdfTailwind = () => {
  if (!pdfTailwind) {
    const rootStyles = window.getComputedStyle(document.documentElement);
    const getColor = (name: string) => {
      const value = rootStyles.getPropertyValue(`--color-${name}`).trim();
      if (!value) {
        throw new Error(`Missing color token: --color-${name}`);
      }
      return value;
    };

    pdfTailwind = createTw({
      fontFamily: {
        sans: ['Helvetica'],
        serif: ['Times-Roman'],
      },
      colors: {
        primary: getColor('primary'),
        foreground: getColor('foreground'),
        muted: getColor('muted'),
        border: getColor('border'),
        surface: getColor('surface'),
        'surface-muted': getColor('surface-muted'),
      },
    });
  }

  return pdfTailwind;
};

export const tw = (classes: string) => getPdfTailwind()(classes);
