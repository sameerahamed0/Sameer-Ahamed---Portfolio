import { useState } from 'react';
import { ArrowDown, Download, Eye, MapPin } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section aria-label="Introduction" className="relative overflow-hidden border-b border-white/10 bg-surface hero-ambient">
      {/* Spaced Architectural Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-spaced-grid"
      />
      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-tint/90 border border-primary/25 text-on-cyan-tint font-label text-label-md">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span>{PROFILE_DATA.availability}</span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-label text-label-md text-secondary uppercase tracking-wider">
                {PROFILE_DATA.roleLine}
              </p>

              <h1 className="font-display text-display-xl-mobile md:text-display-xl gradient-text text-balance">
                {PROFILE_DATA.headline}
              </h1>
            </div>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {PROFILE_DATA.lead}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-body text-label-lg transition-all duration-150 ease-out hover:opacity-90 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>View My Projects</span>
                <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.resumeUrl}
                download={PROFILE_DATA.resumeFileName}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full glass-island text-on-surface-card font-body text-label-lg transition-colors duration-150 ease-out hover:border-primary hover:text-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full glass-island text-on-surface-secondary font-body text-label-lg transition-colors duration-150 ease-out hover:border-secondary hover:text-secondary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sameer Ahamed S. on GitHub"
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded glass-surface text-on-surface-muted hover:text-primary hover:border-primary transition-colors duration-150 ease-out"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span className="font-label text-label-md">GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sameer Ahamed S. on LinkedIn"
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded glass-surface text-on-surface-muted hover:text-secondary hover:border-secondary transition-colors duration-150 ease-out"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span className="font-label text-label-md">LinkedIn</span>
              </a>

              <button
                id="open-resume-modal"
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded glass-surface text-on-surface-muted hover:text-primary hover:border-primary transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-label-md">Preview Resume</span>
              </button>

              <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-muted">
                <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{PROFILE_DATA.location}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Profile Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm glass-island rounded-3xl p-3.5 card-glow">
              <div className="overflow-hidden rounded-2xl bg-surface-secondary aspect-square flex items-center justify-center border border-white/10">
                {!imgError ? (
                  <img
                    src={PROFILE_DATA.portraitUrl}
                    alt="Sameer Ahamed S., AI and ML Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-secondary via-surface-card to-cyan-tint/40 p-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-cyan-tint border border-primary/40 flex items-center justify-center font-display text-headline-lg text-on-cyan-tint">
                      SA
                    </div>
                    <p className="font-label text-label-md text-on-surface-muted">
                      Sameer Ahamed S. · AI/ML Engineer
                    </p>
                  </div>
                )}
              </div>
              <div className="pt-4 pb-1 px-1 flex items-center justify-between gap-3">
                <div>
                  <p className="font-title text-title-md text-on-surface-card">{PROFILE_DATA.name}</p>
                  <p className="font-body text-body-sm text-on-surface-muted">{PROFILE_DATA.degreeShort}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-tint text-on-blue-tint border border-secondary/30 font-label text-label-md tabular-nums shrink-0 whitespace-nowrap">
                  {PROFILE_DATA.cgpa}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
