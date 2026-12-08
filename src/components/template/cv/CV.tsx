import { PDFViewer } from '@react-pdf/renderer';
import HarvardClassic from './HarvardClassic';
import ExecutiveClean from './ExecutiveClean';
import ModernMinimal from './ModernMinimal';
import Form from './form/Form';
import type { ResumeData } from './resume.types';

interface CVProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const CV = ({ data: resume, onChange }: CVProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <Form data={resume} onChange={onChange} />
        <div
          style={{
            display: 'flex',
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            justifyContent: 'center',
            alignItems: 'center',
            containerType: 'size',
          }}
        >
          <PDFViewer
            showToolbar={false}
            className="overflow-hidden bg-transparent"
            style={{
              width: 'min(100cqw, 70.7cqh)',
              height: 'min(100cqh, 141.5cqw)',
              border: 0,
            }}
          >
            {resume.selectedTemplate === 'harvard-classic' ? (
              <HarvardClassic data={resume} />
            ) : resume.selectedTemplate === 'executive-clean' ? (
              <ExecutiveClean data={resume} />
            ) : (
              <ModernMinimal data={resume} />
            )}
          </PDFViewer>
        </div>
      </div>
    </div>
  );
};

export default CV;
