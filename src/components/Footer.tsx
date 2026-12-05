import { ArrowUp } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="no-print bg-surface-secondary border-t border-outline-variant py-8">
      <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-body-sm text-on-surface-muted">
          {PROFILE_DATA.name} · AI/ML Engineer Portfolio
        </p>

        <a
          href="#top"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-surface-card border border-outline-variant font-label text-label-md text-on-surface-muted hover:text-primary hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
