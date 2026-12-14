import { useEffect, useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { AppRoute, contactConfig, socialprofils } from '../data/repoContent';

interface FooterProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      window.localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--background)]">
      <div className="max-w-[1120px] mx-auto px-6 py-14 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[var(--muted)]">Get in touch</p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Let’s build something together.
            </h2>
            <a
              href={`mailto:${contactConfig.YOUR_EMAIL}`}
              className="inline-block text-sm font-mono text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors pt-1"
            >
              {contactConfig.YOUR_EMAIL}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[var(--muted)]">
            {Object.entries(socialprofils).map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 capitalize hover:text-[var(--foreground)] transition-colors whitespace-nowrap"
              >
                <span>{name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <div className="flex items-center gap-2">
            <span className="font-semibold tracking-wide uppercase text-[var(--foreground)]">
              JOHN OKORIE
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">© {new Date().getUTCFullYear()}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('project')}
              className="hover:text-[var(--foreground)] transition-colors cursor-pointer"
            >
              Work
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-[var(--foreground)] transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="hover:text-[var(--foreground)] transition-colors cursor-pointer"
            >
              Journal
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[var(--foreground)] transition-colors cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              className="inline-flex items-center gap-1.5 text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
