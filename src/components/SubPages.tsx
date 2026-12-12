import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  AppRoute,
  contactConfig,
  dataabout,
  dataportfolio,
  skills,
  worktimeline,
} from '../data/repoContent';
import { PageHeader } from './PageHeader';
import { PortfolioGallery } from './PortfolioGallery';

interface SubPageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export function WorkPage({ onNavigate }: SubPageProps) {
  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-20">
      <PageHeader title="Selected work" onBack={onNavigate} />
      <PortfolioGallery onNavigate={onNavigate} />
    </div>
  );
}

interface ProjectDetailPageProps extends SubPageProps {
  projectId: string;
}

export function ProjectDetailPage({ projectId, onNavigate }: ProjectDetailPageProps) {
  const [imageError, setImageError] = useState(false);
  const project = dataportfolio.find((p) => p.id === projectId) ?? dataportfolio[0];

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-20">
      <PageHeader title={project.title} onBack={onNavigate} />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
        <div className="md:col-span-4 space-y-3">
          <p className="text-xs font-medium text-[var(--muted)]">
            {project.categoryLabel} · {project.subLabel}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[var(--accent)] hover:opacity-90 rounded-lg transition-opacity"
            >
              <span>Visit {project.liveUrl.replace(/^https?:\/\//, '')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>

        <p className="md:col-span-8 text-lg md:text-xl leading-relaxed text-[var(--foreground)] max-w-[54ch]">
          {project.description}
        </p>
      </div>

      <div className="rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--surface-subtle)]">
        {!imageError && project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-auto block"
          />
        ) : (
          <div className="p-16 text-center">
            <p className="text-xl font-semibold text-[var(--foreground)]">{project.title}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-4 mt-10 pt-8 border-t border-[var(--line)] text-sm">
        <button
          type="button"
          onClick={() => onNavigate('project')}
          className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All projects</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <span>Have a project in mind?</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function AboutPage({ onNavigate }: SubPageProps) {
  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-20 space-y-16">
      <PageHeader title="About me" onBack={onNavigate} />

      <section aria-labelledby="bio-heading" className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <h2
          id="bio-heading"
          className="md:col-span-4 text-xl font-semibold text-[var(--foreground)]"
        >
          {dataabout.title}
        </h2>
        <p className="md:col-span-8 text-[15px] leading-[1.75] text-[var(--muted)] max-w-[60ch]">
          {dataabout.aboutme}
        </p>
      </section>

      <section
        aria-labelledby="work-heading"
        className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-12 border-t border-[var(--line)]"
      >
        <h2
          id="work-heading"
          className="md:col-span-4 text-xl font-semibold text-[var(--foreground)]"
        >
          Work Timeline
        </h2>
        <div className="md:col-span-8 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {worktimeline.map((job) => (
            <div
              key={`${job.where}-${job.date}`}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline text-sm"
            >
              <div className="sm:col-span-5 font-medium text-[var(--foreground)]">{job.jobtitle}</div>
              <div className="sm:col-span-5 text-[var(--muted)]">{job.where}</div>
              <div className="sm:col-span-2 sm:text-right font-mono text-xs text-[var(--muted)]">
                {job.date}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="skills-heading"
        className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-12 border-t border-[var(--line)]"
      >
        <h2
          id="skills-heading"
          className="md:col-span-4 text-xl font-semibold text-[var(--foreground)]"
        >
          Skills
        </h2>
        <ul className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3 p-0 m-0 list-none">
          {skills.map(({ name }) => (
            <li
              key={name}
              className="px-4 py-3 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm font-medium text-[var(--foreground)]"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function JournalPage({ onNavigate }: SubPageProps) {
  const [search, setSearch] = useState('');

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-20">
      <PageHeader title="Journal" onBack={onNavigate} />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-10 border-b border-[var(--line)]">
        <label htmlFor="journal-search" className="text-sm font-medium text-[var(--foreground)]">
          Find a thought
        </label>
        <input
          id="journal-search"
          type="search"
          placeholder="Search articles…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-80 px-3.5 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
        />
      </div>

      <div className="p-8 md:p-10 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-3 max-w-2xl">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">
          {search.trim() ? 'No matching thoughts.' : 'Good things take a little thought.'}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          {search.trim()
            ? 'Try a different title, topic, or keyword.'
            : 'The journal is just getting started. Notes on code, curiosity, and the web are on their way.'}
        </p>
        {!search.trim() && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 cursor-pointer"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function ContactPage({ onNavigate }: SubPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-20">
      <PageHeader title="Contact me" onBack={onNavigate} />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <section aria-labelledby="contact-heading" className="md:col-span-5 space-y-4">
          <h2 id="contact-heading" className="text-xl font-semibold text-[var(--foreground)]">
            Get in touch
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {contactConfig.description}
          </p>
          <address className="not-italic text-sm pt-2">
            <span className="text-[var(--muted)] mr-2">Email:</span>
            <a
              href={`mailto:${contactConfig.YOUR_EMAIL}`}
              className="font-mono text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
            >
              {contactConfig.YOUR_EMAIL}
            </a>
          </address>
        </section>

        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="name" className="block text-xs font-medium text-[var(--foreground)]">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Name"
                autoComplete="name"
                required
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-medium text-[var(--foreground)]">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                autoComplete="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="message" className="block text-xs font-medium text-[var(--foreground)]">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Message"
              rows={5}
              required
              maxLength={5000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] resize-y"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[var(--accent)] hover:opacity-90 rounded-lg transition-opacity cursor-pointer"
          >
            <span>Send message</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <div aria-live="polite" aria-atomic="true">
            {status === 'success' && (
              <p className="p-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)]">
                Thank you! Your message has been sent. Looking forward to reading it.
              </p>
            )}
            {status === 'error' && (
              <p
                role="alert"
                className="p-4 rounded-lg border border-[var(--accent)] bg-[var(--surface)] text-sm text-[var(--foreground)]"
              >
                Your message could not be sent. Please try again or{' '}
                <a
                  href={`mailto:${contactConfig.YOUR_EMAIL}`}
                  className="underline underline-offset-4"
                >
                  email me directly
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
