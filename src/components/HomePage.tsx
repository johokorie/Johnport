import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText, Minus, Plus } from 'lucide-react';
import {
  AppRoute,
  ASSETS,
  certifications,
  contactConfig,
  dataabout,
  faqs,
  introdata,
  nonTechnicalSkills,
  services,
  technicalSkills,
  worktimeline,
} from '../data/repoContent';
import { PortfolioGallery } from './PortfolioGallery';
import { SectionHeading } from './SectionHeading';

interface HomePageProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [expandedRole, setExpandedRole] = useState<number | null>(0);

  return (
    <div className="max-w-[1120px] mx-auto px-6">
      {/* Hero */}
      <section className="py-16 md:py-24 border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-10 py-1">
            <div className="space-y-6">
              <p className="text-xs md:text-sm font-medium text-[var(--muted)]">
                <span>{introdata.roleLine}</span>
                <span className="mx-2 text-[var(--line)]" aria-hidden="true">
                  /
                </span>
                <span>{introdata.traitsLine}</span>
              </p>

              <h1
                className="font-semibold tracking-tight text-[var(--foreground)] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                  textWrap: 'balance',
                }}
              >
                {dataabout.headlineLine1} {dataabout.headlineLine2}
              </h1>

              <p className="text-base md:text-lg leading-relaxed text-[var(--muted)] max-w-[50ch]">
                {introdata.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#selected-work"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent)] hover:opacity-90 rounded-lg transition-opacity whitespace-nowrap shrink-0"
              >
                <span>Selected work</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>More about me</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[300px] lg:min-h-[380px] rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--surface-subtle)]">
              {!portraitError ? (
                <img
                  src={ASSETS.portrait}
                  alt="Portrait of John Okorie"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-sm text-[var(--muted)]">
                  John Okorie
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="selected-work" className="py-16 md:py-24 border-b border-[var(--line)]">
        <SectionHeading
          eyebrow="01. Best work"
          title="Selected work"
          route="project"
          label="All projects"
          onNavigate={onNavigate}
        />
        <PortfolioGallery onNavigate={onNavigate} />
      </section>

      {/* About & Capabilities */}
      <section id="about-me" className="py-16 md:py-24 border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[var(--muted)]">02. About me</p>
            <h2
              className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]"
              style={{ textWrap: 'balance' }}
            >
              Built for the web
            </h2>
            <p className="text-[15px] leading-[1.75] text-[var(--muted)] max-w-[56ch]">
              {dataabout.aboutme}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors cursor-pointer"
              >
                <span>A little more about me</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={ASSETS.cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>View CV (PDF)</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[var(--muted)]">03. What I do</p>
            <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {services.map((service, i) => (
                <button
                  key={service}
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="group w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm md:text-base font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {service}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Toolkit from CV */}
        <div className="mt-16 pt-12 border-t border-[var(--line)] space-y-8">
          <div>
            <p className="text-xs font-medium text-[var(--muted)]">04. Skills &amp; Certifications</p>
            <h3 className="text-xl font-semibold text-[var(--foreground)] mt-1">
              Ideas into interfaces
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline">
            <span className="lg:col-span-3 text-xs font-medium text-[var(--foreground)]">
              Technical Skills
            </span>
            <p className="lg:col-span-9 font-mono text-xs md:text-sm leading-[2] text-[var(--muted)]">
              {technicalSkills.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline pt-6 border-t border-[var(--line)]">
            <span className="lg:col-span-3 text-xs font-medium text-[var(--foreground)]">
              Non-Technical Skills
            </span>
            <p className="lg:col-span-9 text-sm leading-[1.9] text-[var(--muted)]">
              {nonTechnicalSkills.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline pt-6 border-t border-[var(--line)]">
            <span className="lg:col-span-3 text-xs font-medium text-[var(--foreground)]">
              Certifications
            </span>
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {certifications.map((cert) => (
                <div key={`${cert.issuer}-${cert.title}`} className="space-y-1">
                  <p className="text-sm font-medium text-[var(--foreground)]">{cert.title}</p>
                  <p className="text-xs text-[var(--muted)]">
                    {cert.issuer} · <span className="font-mono">{cert.issued}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work History from CV */}
      <section className="py-16 md:py-24 border-b border-[var(--line)]">
        <SectionHeading
          eyebrow="05. Past work"
          title="My work history"
          description="Experience across AI automation, SEO & growth engineering, frontend mentorship, and open-source development."
        />

        <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {worktimeline.map((job, idx) => {
            const isExpanded = expandedRole === idx;
            return (
              <div key={`${job.where}-${job.date}`} className="py-5">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedRole(isExpanded ? null : idx)}
                  className="w-full grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline text-left cursor-pointer group"
                >
                  <div className="sm:col-span-4 font-medium text-base text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    {job.jobtitle}
                  </div>
                  <div className="sm:col-span-4 text-sm text-[var(--muted)]">
                    {job.where}, {job.location}
                  </div>
                  <div className="sm:col-span-4 flex items-center justify-between sm:justify-end gap-3 font-mono text-xs text-[var(--muted)]">
                    <span>{job.date}</span>
                    {isExpanded ? (
                      <Minus className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <ul className="mt-4 space-y-2 pl-0 sm:pl-4 text-sm leading-relaxed text-[var(--muted)] max-w-[72ch]">
                    {job.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="text-[var(--accent)] font-mono text-xs mt-1" aria-hidden="true">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Journal & FAQs */}
      <section className="py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium text-[var(--muted)]">06. Articles</p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Thoughts &amp; threads
            </h2>
            <div className="p-6 rounded-xl border border-[var(--line)] bg-[var(--surface)] space-y-3">
              <p className="text-base font-semibold text-[var(--foreground)]">
                Good things take a little thought.
              </p>
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                The journal is just getting started. Notes on code, curiosity, and the web are on
                their way.
              </p>
              <div className="pt-1 flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="text-xs font-medium text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 cursor-pointer"
                >
                  View journal
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] underline underline-offset-4 cursor-pointer"
                >
                  Start a conversation
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-medium text-[var(--muted)]">07. FAQs</p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)] mt-2">
                A few things to know
              </h2>
              <p className="text-sm text-[var(--muted)] mt-1">{contactConfig.description}</p>
            </div>

            <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[var(--foreground)]">{faq.q}</span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[var(--accent)] shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 text-[var(--muted)] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-[var(--muted)]">{faq.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
