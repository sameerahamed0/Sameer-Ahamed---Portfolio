import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="bg-surface border-b border-outline-variant py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col gap-2 mb-12">
          <span className="font-label text-label-md text-primary uppercase tracking-wider">
            Career Timeline
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Professional Experience
          </h2>
        </div>

        <div className="relative pl-6 md:pl-8 border-l border-outline-variant flex flex-col gap-8">
          {EXPERIENCES.map((exp) => {
            const isPrimary = exp.accent === 'primary';
            return (
              <article
                key={exp.id}
                className="relative bg-surface-card border border-outline-variant rounded-md p-6 flex flex-col gap-3"
              >
                <span
                  className={`absolute -left-[31px] md:-left-[39px] top-7 w-3 h-3 rounded-full ring-4 ring-surface ${
                    isPrimary ? 'bg-primary' : 'bg-secondary'
                  }`}
                  aria-hidden="true"
                />
                <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-lg text-on-surface-card">{exp.role}</h3>
                    <p
                      className={`font-body text-body-md ${
                        isPrimary ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <span className="font-label text-label-md text-on-surface-muted bg-surface-secondary px-3 py-1 rounded-full border border-outline-variant self-start sm:self-center whitespace-nowrap shrink-0 tabular-nums">
                    {exp.period}
                  </span>
                </header>
                <ul className="flex flex-col gap-2 text-body-md text-on-surface-muted">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                          isPrimary ? 'bg-primary' : 'bg-secondary'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
