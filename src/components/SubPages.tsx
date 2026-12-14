import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowUpRight, FileText, Loader2 } from 'lucide-react';
import {
  AppRoute,
  ASSETS,
  certifications,
  contactConfig,
  dataabout,
  dataportfolio,
  interests,
  nonTechnicalSkills,
  technicalSkills,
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
        <div className="md:col-span-4 space-y-3">
          <h2 id="bio-heading" className="text-xl font-semibold text-[var(--foreground)]">
            {dataabout.title}
          </h2>
          <a
            href={ASSETS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline underline-offset-4"
          >
            <FileText className="w-4 h-4" />
            <span>Download CV (PDF)</span>
          </a>
        </div>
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
          Work History
        </h2>
        <div className="md:col-span-8 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {worktimeline.map((job) => (
            <div key={`${job.where}-${job.date}`} className="py-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    {job.jobtitle}
                  </h3>
                  <p className="text-sm text-[var(--muted)]">
                    {job.where}, {job.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--muted)] whitespace-nowrap">
                  {job.date}
                </span>
              </div>
              <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--muted)]">
                {job.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="text-[var(--accent)] font-mono text-xs mt-1" aria-hidden="true">
                      —
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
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
          Skills &amp; Interests
        </h2>
        <div className="md:col-span-8 space-y-8">
          <div className="space-y-3">
            <h3 className="text-xs font-medium text-[var(--muted)]">Technical Skills</h3>
            <p className="font-mono text-xs md:text-sm leading-[1.95] text-[var(--foreground)]">
              {technicalSkills.join(' · ')}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-[var(--line)]">
            <h3 className="text-xs font-medium text-[var(--muted)]">Non-Technical Skills</h3>
            <p className="text-sm leading-relaxed text-[var(--foreground)]">
              {nonTechnicalSkills.join(' · ')}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-[var(--line)]">
            <h3 className="text-xs font-medium text-[var(--muted)]">Interests</h3>
            <p className="text-sm leading-relaxed text-[var(--muted)]">{interests.join(' · ')}</p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="certs-heading"
        className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-12 border-t border-[var(--line)]"
      >
        <h2
          id="certs-heading"
          className="md:col-span-4 text-xl font-semibold text-[var(--foreground)]"
        >
          Certifications
        </h2>
        <div className="md:col-span-8 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {certifications.map((cert) => (
            <div
              key={`${cert.issuer}-${cert.title}`}
              className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-sm"
            >
              <div>
                <span className="font-medium text-[var(--foreground)]">{cert.title}</span>
                <span className="mx-2 text-[var(--muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[var(--muted)]">{cert.issuer}</span>
              </div>
              <span className="font-mono text-xs text-[var(--muted)]">{cert.issued}</span>
            </div>
          ))}
        </div>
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({ onNavigate }: SubPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  const mailtoFallback = `mailto:${contactConfig.YOUR_EMAIL}?subject=${encodeURIComponent(
    name.trim() ? `Portfolio inquiry from ${name.trim()}` : 'Portfolio inquiry'
  )}&body=${encodeURIComponent(
    [
      name.trim() ? `Name: ${name.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'submitting') return;

    if (honeypot.trim()) {
      setStatus('success');
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorText('Please fill in your name, email address, and message.');
      setStatus('error');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorText('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorText('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _honey: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        const serverMessage =
          typeof data?.message === 'string' && data.message.trim()
            ? data.message.trim()
            : 'Your message could not be delivered right now.';
        setErrorText(serverMessage);
        setStatus('error');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorText('Unable to reach the contact service. Please try again or email me directly.');
      setStatus('error');
    }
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
          <div className="space-y-2 pt-2 text-sm">
            <address className="not-italic">
              <span className="text-[var(--muted)] mr-2">Email:</span>
              <a
                href={`mailto:${contactConfig.YOUR_EMAIL}`}
                className="font-mono text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors"
              >
                {contactConfig.YOUR_EMAIL}
              </a>
            </address>
            <p className="text-[var(--muted)]">
              <span className="mr-2">Phone:</span>
              <span className="font-mono text-[var(--foreground)]">{contactConfig.PHONE}</span>
            </p>
            <p className="text-[var(--muted)]">
              <span className="mr-2">Location:</span>
              <span className="text-[var(--foreground)]">{contactConfig.LOCATION}</span>
            </p>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-5" noValidate>
          <input
            type="text"
            name="_honey"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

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
                disabled={status === 'submitting'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] disabled:opacity-60"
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
                disabled={status === 'submitting'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] disabled:opacity-60"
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
              disabled={status === 'submitting'}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] resize-y disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[var(--accent)] hover:opacity-90 rounded-lg transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending…</span>
              </>
            ) : (
              <>
                <span>Send message</span>
                <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div aria-live="polite" aria-atomic="true">
            {status === 'success' && (
              <p className="p-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--foreground)]">
                Thank you! Your message has been sent to {contactConfig.YOUR_EMAIL}.
              </p>
            )}
            {status === 'error' && (
              <p
                role="alert"
                className="p-4 rounded-lg border border-[var(--accent)] bg-[var(--surface)] text-sm text-[var(--foreground)]"
              >
                {errorText || 'Your message could not be sent.'}{' '}
                <a href={mailtoFallback} className="underline underline-offset-4">
                  Send via your email app instead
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
