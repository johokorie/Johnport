import { ArrowLeft } from 'lucide-react';
import { AppRoute } from '../data/repoContent';

interface PageHeaderProps {
  title: string;
  onBack: (route: AppRoute) => void;
}

export function PageHeader({ title, onBack }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-[var(--line)]">
      <h1
        className="text-3xl md:text-5xl font-semibold tracking-tight text-[var(--foreground)]"
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h1>
      <button
        type="button"
        onClick={() => onBack('home')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back home</span>
      </button>
    </div>
  );
}
