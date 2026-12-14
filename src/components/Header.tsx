import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppRoute } from '../data/repoContent';

interface HeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const NAVIGATION: { route: AppRoute; anchor?: string; label: string }[] = [
  { route: 'project', label: 'Work' },
  { route: 'home', anchor: 'about-me', label: 'About' },
  { route: 'blog', label: 'Journal' },
  { route: 'contact', label: 'Contact' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--line)]">
        <div className="max-w-[1120px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            aria-label="John Okorie — home"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-base font-bold tracking-tight text-[var(--foreground)] hover:border-[var(--foreground)] transition-colors whitespace-nowrap shrink-0"
          >
            J
          </a>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            {NAVIGATION.map(({ route, anchor, label }) => {
              const isActive = !anchor && activeRoute === route;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => onNavigate(route, anchor)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors underline-offset-4 hover:underline ${
                    isActive
                      ? 'text-[var(--foreground)] underline'
                      : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[var(--background)] bg-[var(--foreground)] hover:bg-[var(--accent)] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get in touch
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--line)] text-[var(--foreground)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between p-6 bg-[var(--background)] text-[var(--foreground)]"
        >
          <div className="flex justify-between items-center h-12">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigate('home');
              }}
              aria-label="John Okorie — home"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-base font-bold tracking-tight text-[var(--foreground)] cursor-pointer"
            >
              J
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--line)] text-[var(--foreground)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-5 my-auto">
            {NAVIGATION.map(({ route, anchor, label }) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate(route, anchor);
                }}
                className="text-left text-3xl font-semibold tracking-tight text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigate('contact');
              }}
              className="mt-2 w-fit px-5 py-2.5 text-sm font-medium text-[var(--background)] bg-[var(--foreground)] rounded-lg cursor-pointer"
            >
              Get in touch
            </button>
          </nav>

          <p className="text-sm text-[var(--muted)] m-0">
            Frontend developer. Visionary. Problem-solver.
          </p>
        </div>
      )}
    </>
  );
}
