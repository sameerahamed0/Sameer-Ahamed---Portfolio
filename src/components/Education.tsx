import { BadgeCheck, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION_DATA } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="bg-surface-secondary border-b border-outline-variant py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Academic Foundation
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Education
              </h2>
            </div>

            <article className="bg-surface-card border border-outline-variant rounded-lg p-6 flex flex-col gap-4">
              <div className="w-10 h-10 rounded bg-cyan-tint text-on-cyan-tint flex items-center justify-center">
                <GraduationCap className="w-[22px] h-[22px]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-title text-title-lg text-on-surface-card">{EDUCATION_DATA.degree}</h3>
                <p className="font-body text-body-md text-on-surface-muted">{EDUCATION_DATA.institution}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant">
                <span className="px-3 py-1 rounded-full bg-surface-secondary border border-outline-variant font-label text-label-md text-on-surface tabular-nums">
                  {EDUCATION_DATA.years}
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-tint text-on-cyan-tint font-label text-label-md tabular-nums">
                  {EDUCATION_DATA.cgpa}
                </span>
              </div>
            </article>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                Verified Credentials
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.id}
                  className="bg-surface-card border border-outline-variant rounded-md px-5 py-4 flex items-center justify-between gap-4 hover:border-primary transition-colors duration-150 ease-out"
                >
                  <div className="flex items-center gap-3">
                    <BadgeCheck
                      className={`w-5 h-5 shrink-0 ${
                        cert.accent === 'primary' ? 'text-primary' : 'text-secondary'
                      }`}
                      aria-hidden="true"
                    />
                    <h3 className="font-title text-title-md text-on-surface-card">{cert.title}</h3>
                  </div>
                  <span className="font-label text-label-md text-on-surface-muted shrink-0 tabular-nums whitespace-nowrap">
                    {cert.issuer} · {cert.year}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
