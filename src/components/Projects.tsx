import { Fragment, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react';
import { PROJECTS, PipelineStage, ProjectItem } from '../data/portfolioData';

type ProjectFilter = 'All' | 'Data Engineering' | 'Computer Vision';

function getStageClasses(stage: PipelineStage, isSelected: boolean): string {
  const base =
    'px-3 py-1.5 rounded font-label text-label-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';
  if (isSelected) {
    return `${base} bg-primary text-on-primary border border-primary`;
  }
  switch (stage.variant) {
    case 'cyan':
      return `${base} bg-cyan-tint border border-primary text-on-cyan-tint hover:bg-primary/20`;
    case 'blue':
      return `${base} bg-blue-tint border border-secondary text-on-blue-tint hover:bg-secondary/20`;
    case 'primary-text':
      return `${base} bg-surface-secondary border border-outline-variant text-primary hover:border-primary`;
    default:
      return `${base} bg-surface-secondary border border-outline-variant text-on-surface hover:border-primary`;
  }
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});
  const [selectedStageByProject, setSelectedStageByProject] = useState<Record<string, string | null>>({});
  const [activePaperProject, setActivePaperProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activePaperProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePaperProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePaperProject]);

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  const toggleNotes = (projectId: string) => {
    setExpandedNotes((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  const toggleStage = (projectId: string, stageLabel: string) => {
    setSelectedStageByProject((prev) => ({
      ...prev,
      [projectId]: prev[projectId] === stageLabel ? null : stageLabel,
    }));
  };

  return (
    <section id="projects" className="bg-surface-secondary border-b border-white/10 py-16 md:py-20 section-ambient">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-primary uppercase tracking-wider">
              Featured Engineering Work
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Production Pipelines &amp; Computer Vision Systems
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex items-center gap-1 p-1 rounded-full glass-island self-start md:self-auto"
          >
            {(['All', 'Data Engineering', 'Computer Vision'] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'bg-white/14 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] font-semibold'
                      : 'text-on-surface-muted hover:text-on-surface hover:bg-white/[0.06]'
                  }`}
                >
                  {tab === 'All' ? 'All Projects' : tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {filteredProjects.map((project: ProjectItem) => {
            const isExpanded = Boolean(expandedNotes[project.id]);
            const selectedStageLabel = selectedStageByProject[project.id] ?? null;
            const selectedStage = project.pipeline?.find((s) => s.label === selectedStageLabel) ?? null;

            return (
              <article
                key={project.id}
                className="glass-island rounded-3xl p-6 md:p-8 flex flex-col gap-6 card-glow"
              >
                <header className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-label text-label-md text-primary">{project.kicker}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-md ${
                          project.badgeTone === 'cyan'
                            ? 'bg-cyan-tint text-on-cyan-tint border border-primary/25'
                            : 'bg-blue-tint text-on-blue-tint border border-secondary/25'
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface-card">{project.title}</h3>
                    <p className="font-body text-body-md text-on-surface-muted max-w-prose">
                      {project.summary}
                    </p>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/12 text-on-surface hover:border-primary hover:text-primary font-body text-label-lg shrink-0 whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                  </a>
                </header>

                {project.pipeline && project.pipelineLabel && (
                  <div className="bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] rounded-2xl p-4 md:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <p className="font-label text-label-md text-on-surface-muted uppercase tracking-wider">
                        {project.pipelineLabel}
                      </p>
                      <span className="font-label text-label-sm text-on-surface-muted">
                        Click a stage to inspect
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                      {project.pipeline.map((stage, idx) => {
                        const isSelected = selectedStageLabel === stage.label;
                        const arrowColor =
                          project.pipelineArrowColor === 'secondary' && idx < project.pipeline!.length - 2
                            ? 'text-secondary'
                            : 'text-primary';

                        return (
                          <Fragment key={stage.label}>
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => toggleStage(project.id, stage.label)}
                              className={getStageClasses(stage, isSelected)}
                            >
                              {stage.label}
                            </button>
                            {idx < project.pipeline!.length - 1 && (
                              <ArrowRight className={`w-[18px] h-[18px] ${arrowColor}`} aria-hidden="true" />
                            )}
                          </Fragment>
                        );
                      })}
                    </div>
                    {selectedStage && (
                      <div className="mt-3 pt-3 border-t border-white/10 font-body text-body-sm text-on-surface-muted">
                        <span className="font-label text-label-md text-primary mr-2">
                          {selectedStage.label}:
                        </span>
                        <span>{selectedStage.detail}</span>
                      </div>
                    )}
                  </div>
                )}

                {project.paperUrl && (
                  <div className="bg-white/[0.04] border border-secondary/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] rounded-2xl p-4 md:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-tint border border-secondary/35 text-on-blue-tint flex items-center justify-center shrink-0 mt-0.5">
                        <FileText className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                          Published Research Paper · {project.paperVenue}
                        </span>
                        <p className="font-title text-title-md text-on-surface">
                          {project.paperTitle}
                        </p>
                        <p className="font-body text-body-sm text-on-surface-muted">
                          Full 5-page publication PDF available to preview or download.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActivePaperProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-tint border border-secondary text-on-blue-tint hover:bg-secondary/25 font-body text-label-lg shrink-0 whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                      >
                        <FileText className="w-[18px] h-[18px]" aria-hidden="true" />
                        <span>Read Paper</span>
                      </button>
                      <a
                        href={project.paperUrl}
                        download={project.paperFileName ?? 'research-paper.pdf'}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-on-primary hover:opacity-90 font-body text-label-lg shrink-0 whitespace-nowrap transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-title text-title-md text-on-surface-card mb-3">Key Contributions</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {project.contributions.map((contribution, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-body text-body-md text-on-surface-muted"
                      >
                        <CheckCircle2
                          className="w-[18px] h-[18px] text-primary shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.notesTitle && project.notesBody && isExpanded && (
                  <div className="pt-4 border-t border-white/10">
                    <div className="bg-surface/75 rounded-lg p-4 border border-white/10 flex flex-col gap-2">
                      <p className="font-title text-title-md text-on-surface">{project.notesTitle}</p>
                      <p className="font-body text-body-sm text-on-surface-muted">{project.notesBody}</p>
                    </div>
                  </div>
                )}

                <footer className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-surface/65 border border-white/10 font-label text-label-md text-on-surface-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.notesToggleLabel && (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleNotes(project.id)}
                      className="inline-flex items-center gap-1.5 font-body text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                    >
                      <span>{project.notesToggleLabel}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-[18px] h-[18px]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-[18px] h-[18px]" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </div>

      {/* Research Paper Preview Modal */}
      {activePaperProject && activePaperProject.paperUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="paper-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActivePaperProject(null);
            }
          }}
          className="no-print fixed inset-0 z-50 bg-surface/85 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <div className="w-full max-w-4xl bg-surface-card border border-outline-variant rounded-lg p-5 md:p-6 flex flex-col gap-4 max-h-[92vh]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                  {activePaperProject.paperVenue ?? 'Published Research Paper'}
                </span>
                <h3 id="paper-modal-title" className="font-headline text-title-lg md:text-headline-md text-on-surface">
                  {activePaperProject.paperTitle ?? activePaperProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePaperProject(null)}
                aria-label="Close research paper dialog"
                className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-secondary border border-outline-variant text-on-surface-muted hover:text-primary hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="w-full h-[58vh] min-h-[360px] rounded-md overflow-hidden border border-outline-variant bg-surface-secondary">
              <object
                data={`${activePaperProject.paperUrl}#view=FitH`}
                type="application/pdf"
                aria-label={activePaperProject.paperTitle ?? 'Research Paper PDF'}
                className="w-full h-full"
              >
                <div className="h-full p-6 flex flex-col justify-center gap-3 font-body text-body-sm text-on-surface-muted">
                  <p className="text-on-surface font-medium">
                    Inline PDF preview is unavailable in this browser view.
                  </p>
                  {activePaperProject.paperAbstract && <p>{activePaperProject.paperAbstract}</p>}
                  <p>Use Open PDF or Download PDF below to view the full 5-page publication.</p>
                </div>
              </object>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="font-label text-label-md text-on-surface-muted">
                {activePaperProject.paperFileName}
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activePaperProject.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-surface-secondary border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-body text-label-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ExternalLink className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>

                <a
                  href={activePaperProject.paperUrl}
                  download={activePaperProject.paperFileName ?? 'research-paper.pdf'}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary font-body text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
