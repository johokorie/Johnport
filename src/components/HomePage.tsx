import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText, Minus, Plus } from 'lucide-react';
import {
  AppRoute,
  ASSETS,
  certifications,
  dataabout,
  faqs,
  interests,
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
    <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-24 space-y-24 md:space-y-32">
      {/* Hero */}
      <section aria-label="Introduction" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs md:text-sm font-medium text-[var(--muted)]">
            <span>{introdata.roleLine}</span>
            <span className="mx-2 text-[var(--line)]" aria-hidden="true">
              ·
            </span>
            <span>{introdata.traitsLine}</span>
          </p>

          <h1
            className="font-semibold tracking-tight text-[var(--foreground)] leading-[1.08]"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
              textWrap: 'balance',
            }}
          >
            {dataabout.headlineLine1}
            <br />
            {dataabout.headlineLine2}
          </h1>

          <p className="text-base md:text-lg leading-relaxed text-[var(--muted)] max-w-[52ch]">
            {dataabout.aboutme}
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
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

            <a
              href={ASSETS.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span>View CV</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[var(--surface-subtle)] border border-[var(--line)]">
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
                JOHN OKORIE
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="selected-work" className="pt-16 md:pt-20 border-t border-[var(--line)]">
        <SectionHeading
          eyebrow="01. Best work"
          title="Selected work"
          route="project"
          label="All projects"
          onNavigate={onNavigate}
        />
        <PortfolioGallery onNavigate={onNavigate} />
      </section>

      {/* About, Services & Skills */}
      <section id="about-me" className="pt-16 md:pt-20 border-t border-[var(--line)]">
        <SectionHeading
          eyebrow="02. About me"
          title="Built for the web"
          description={introdata.description}
          route="about"
          label="Full resume"
          onNavigate={onNavigate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* What I do */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-semibold text-[var(--foreground)]">What I do</h3>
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

          {/* Skills & Certifications */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-[var(--foreground)]">Technical skills</h3>
              <p className="font-mono text-xs md:text-sm leading-[1.95] text-[var(--muted)]">
                {technicalSkills.join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[var(--line)]">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[var(--foreground)]">Non-technical</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {nonTechnicalSkills.join(' · ')}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[var(--foreground)]">Interests</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{interests.join(' · ')}</p>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-[var(--line)]">
              <h3 className="text-sm font-semibold text-[var(--foreground)]">Certifications</h3>
              <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
                {certifications.map((cert) => (
                  <div
                    key={`${cert.issuer}-${cert.title}`}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm"
                  >
                    <div>
                      <span className="font-medium text-[var(--foreground)]">{cert.title}</span>
                      <span className="mx-2 text-[var(--muted)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[var(--muted)]">{cert.issuer}</span>
                    </div>
                    <span className="font-mono text-xs text-[var(--muted)] whitespace-nowrap">
                      {cert.issued}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work History */}
      <section className="pt-16 md:pt-20 border-t border-[var(--line)]">
        <SectionHeading
          eyebrow="03. Experience"
          title="Work history"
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
                  className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left cursor-pointer group"
                >
                  <div>
                    <span className="font-medium text-base text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {job.jobtitle}
                    </span>
                    <span className="block text-sm text-[var(--muted)] mt-0.5">
                      {job.where}, {job.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-xs text-[var(--muted)] shrink-0">
                    <span>{job.date}</span>
                    {isExpanded ? (
                      <Minus className="w-4 h-4 text-[var(--accent)]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[var(--muted)]" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--muted)] max-w-[72ch]">
                    {job.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="text-[var(--accent)] font-mono mt-0.5" aria-hidden="true">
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
      <section className="pt-16 md:pt-20 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-medium text-[var(--muted)]">04. Journal</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            Good things take a little thought.
          </h2>
          <p className="text-sm md:text-[15px] leading-relaxed text-[var(--muted)]">
            The journal is just getting started. Notes on code, curiosity, and the web are on their
            way.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] underline underline-offset-4 transition-colors cursor-pointer pt-1"
          >
            <span>Open journal</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-medium text-[var(--muted)]">FAQs</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            A few things to know
          </h2>

          <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)] pt-2">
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
                    <span className="text-sm md:text-base font-medium text-[var(--foreground)]">
                      {faq.q}
                    </span>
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
      </section>
    </div>
  );
}
