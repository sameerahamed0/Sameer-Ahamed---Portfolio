import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import {
  EDUCATION_DATA,
  EXPERIENCES,
  PROFILE_DATA,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="resume-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="no-print fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm p-4 flex items-center justify-center"
    >
      <div className="w-full max-w-4xl bg-surface-card border border-outline-variant rounded-lg p-5 md:p-6 flex flex-col gap-4 max-h-[92vh]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="resume-modal-title" className="font-headline text-headline-md text-on-surface">
              Resume — {PROFILE_DATA.name}
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted">
              AI/ML Engineer · {PROFILE_DATA.location} · {EDUCATION_DATA.degree} ({EDUCATION_DATA.cgpa})
            </p>
          </div>
          <button
            id="close-resume-modal"
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-secondary border border-outline-variant text-on-surface-muted hover:text-primary hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="w-full h-[58vh] min-h-[360px] rounded-md overflow-hidden border border-outline-variant bg-surface-secondary">
          <object
            data={`${PROFILE_DATA.resumeUrl}#view=FitH`}
            type="application/pdf"
            aria-label="Sameer Ahamed S. AI/ML Engineer Resume PDF"
            className="w-full h-full"
          >
            <div className="h-full p-6 flex flex-col justify-center gap-3 font-body text-body-sm text-on-surface-muted">
              <p className="text-on-surface font-medium">
                Inline PDF preview is unavailable in this browser view.
              </p>
              <p>
                <strong>Education:</strong> {EDUCATION_DATA.degree} · {EDUCATION_DATA.cgpa} ({EDUCATION_DATA.years})
              </p>
              <p>
                <strong>Experience:</strong>{' '}
                {EXPERIENCES.map((e) => e.company.split(' (')[0]).join(', ')}
              </p>
              <p>Use the Download PDF button below to save the full resume file.</p>
            </div>
          </object>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="font-label text-label-md text-on-surface-muted">
            {PROFILE_DATA.resumeFileName}
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-surface-secondary border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-body text-label-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ExternalLink className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <a
              href={PROFILE_DATA.resumeUrl}
              download={PROFILE_DATA.resumeFileName}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Download className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
