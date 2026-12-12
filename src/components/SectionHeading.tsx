import { ArrowUpRight } from 'lucide-react';
import { AppRoute } from '../data/repoContent';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  route?: AppRoute;
  label?: string;
  onNavigate?: (route: AppRoute) => void;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  route,
  label,
  onNavigate,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[var(--muted)]">{eyebrow}</p>
        <h2
          className="text-2xl md:text-4xl font-semibold tracking-tight text-[var(--foreground)]"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h2>
        {description && (
          <p className="max-w-[54ch] pt-1 text-sm md:text-[15px] leading-relaxed text-[var(--muted)]">
            {description}
          </p>
        )}
      </div>

      {route && onNavigate && (
        <button
          type="button"
          onClick={() => onNavigate(route)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <span>{label || 'Get in touch'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
