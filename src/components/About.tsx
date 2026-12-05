import { Award, Briefcase, GraduationCap, Network, Newspaper } from 'lucide-react';
import { ABOUT_PARAGRAPHS, HIGHLIGHTS, HighlightItem } from '../data/portfolioData';

function renderHighlightIcon(icon: HighlightItem['icon'], accent: HighlightItem['accent']) {
  const colorClass = accent === 'primary' ? 'text-primary' : 'text-secondary';
  const commonClass = `w-5 h-5 shrink-0 mt-0.5 ${colorClass}`;

  switch (icon) {
    case 'school':
      return <GraduationCap className={commonClass} aria-hidden="true" />;
    case 'workspace_premium':
      return <Award className={commonClass} aria-hidden="true" />;
    case 'work_history':
      return <Briefcase className={commonClass} aria-hidden="true" />;
    case 'article':
      return <Newspaper className={commonClass} aria-hidden="true" />;
    case 'hub':
      return <Network className={commonClass} aria-hidden="true" />;
  }
}

export function About() {
  return (
    <section id="about" className="bg-surface-secondary border-b border-outline-variant py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">About Me</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Engineering Practical AI &amp; Data Systems
              </h2>
            </div>

            <div className="flex flex-col gap-4 max-w-prose">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index} className="font-body text-body-md text-on-surface-muted text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface-card border border-outline-variant rounded-lg p-6 flex flex-col gap-4">
              <h3 className="font-title text-title-lg text-on-surface-card">Professional Highlights</h3>
              <ul className="flex flex-col gap-3">
                {HIGHLIGHTS.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-3 p-3 rounded bg-surface-secondary border border-outline-variant"
                  >
                    {renderHighlightIcon(item.icon, item.accent)}
                    <span className="font-body text-body-md text-on-surface">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
