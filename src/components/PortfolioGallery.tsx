import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AppRoute, dataportfolio } from '../data/repoContent';

interface PortfolioGalleryProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const FILTER_OPTIONS = ['All', 'Humanitarian', 'AI Systems'] as const;

export function PortfolioGallery({ onNavigate }: PortfolioGalleryProps) {
  const [filter, setFilter] = useState<(typeof FILTER_OPTIONS)[number]>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = dataportfolio.filter((project) => {
    if (filter === 'All') return true;
    return project.filterKey === filter;
  });

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter projects"
        className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--surface-subtle)] border border-[var(--line)]"
      >
        {FILTER_OPTIONS.map((name) => {
          const isActive = filter === name;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(name)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[var(--surface)] text-[var(--foreground)] shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--foreground)]'
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        {visibleProjects.map((project) => (
          <article key={project.id} className="group space-y-4">
            <button
              type="button"
              onClick={() => project.route && onNavigate(project.route)}
              aria-label={`View ${project.title} project`}
              className="block w-full aspect-[16/10] rounded-xl overflow-hidden bg-[var(--surface-subtle)] border border-[var(--line)] cursor-pointer text-left"
            >
              {!failedImages[project.id] && project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt ?? project.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                  }
                  className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <p className="text-lg font-semibold text-[var(--foreground)]">{project.title}</p>
                </div>
              )}
            </button>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4 text-xs text-[var(--muted)]">
                <span>
                  {project.categoryLabel}
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  {project.subLabel}
                </span>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => project.route && onNavigate(project.route)}
                className="text-left block cursor-pointer"
              >
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </h3>
              </button>

              <p className="text-sm leading-relaxed text-[var(--muted)] max-w-[52ch]">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
