/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import {
  AboutPage,
  ContactPage,
  JournalPage,
  ProjectDetailPage,
  WorkPage,
} from './components/SubPages';
import { AppRoute, meta } from './data/repoContent';

const ROUTE_TITLES: Record<AppRoute, string> = {
  home: `${meta.title} — John Okorie`,
  project: `Selected work — ${meta.title}`,
  greencompassion: `GreenCompassion — ${meta.title}`,
  algotore: `Algotore — ${meta.title}`,
  about: `About — ${meta.title}`,
  blog: `Journal — ${meta.title}`,
  contact: `Contact — ${meta.title}`,
};

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  function handleNavigate(nextRoute: AppRoute, anchor?: string) {
    setRoute(nextRoute);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="fixed top-[10px] left-[20px] z-50 py-[10px] px-[20px] bg-[var(--foreground)] text-[var(--background)] -translate-y-[160%] focus:translate-y-0 transition-transform"
      >
        Skip to content
      </a>

      <Header activeRoute={route} onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1} className="flex-1 min-h-[60vh]">
        {route === 'home' && <HomePage onNavigate={handleNavigate} />}
        {route === 'project' && <WorkPage onNavigate={handleNavigate} />}
        {route === 'greencompassion' && (
          <ProjectDetailPage projectId="greencompassion" onNavigate={handleNavigate} />
        )}
        {route === 'algotore' && (
          <ProjectDetailPage projectId="algotore" onNavigate={handleNavigate} />
        )}
        {route === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route === 'blog' && <JournalPage onNavigate={handleNavigate} />}
        {route === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
