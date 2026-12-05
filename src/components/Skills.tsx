import {
  BarChart2,
  Brain,
  Cloud,
  Code2,
  Database,
  Eye,
  LineChart,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

function renderSkillIcon(icon: SkillCategory['icon']) {
  const props = { className: 'w-5 h-5', 'aria-hidden': true as const };
  switch (icon) {
    case 'code':
      return <Code2 {...props} />;
    case 'query_stats':
      return <LineChart {...props} />;
    case 'neurology':
      return <Brain {...props} />;
    case 'visibility':
      return <Eye {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'bar_chart':
      return <BarChart2 {...props} />;
    case 'auto_awesome':
      return <Sparkles {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="bg-surface border-b border-outline-variant py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              Technical Stack
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Core Capabilities &amp; Tools
            </h2>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted max-w-md">
            End-to-end engineering across data pipelines, classical machine learning, deep neural networks, and real-time computer vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {SKILL_CATEGORIES.map((category) => {
            const iconBoxClass =
              category.tint === 'cyan'
                ? 'bg-cyan-tint text-on-cyan-tint'
                : 'bg-blue-tint text-on-blue-tint';

            return (
              <article
                key={category.id}
                className="h-full bg-surface-card border border-outline-variant rounded-md p-5 flex flex-col gap-4 card-glow hover:border-primary"
              >
                <header className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded flex items-center justify-center shrink-0 ${iconBoxClass}`}>
                    {renderSkillIcon(category.icon)}
                  </div>
                  <h3 className="font-title text-title-md text-on-surface-card">{category.title}</h3>
                </header>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full bg-surface-secondary border border-outline-variant font-label text-label-md text-on-surface"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
