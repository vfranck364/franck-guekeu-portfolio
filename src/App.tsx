import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { SiteProvider, useSite } from './context/SiteContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/PageTransition';
import { ArrowUpRight } from 'lucide-react';
import { SpaceBackground } from './components/SpaceBackground';
import { projects } from './data/projects';

const HomePage = lazy(() => import('./sections/home/HomePage').then((module) => ({ default: module.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((module) => ({ default: module.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then((module) => ({ default: module.ProjectDetailPage })));
const ExpertisePage = lazy(() => import('./pages/ExpertisePage').then((module) => ({ default: module.ExpertisePage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then((module) => ({ default: module.ExperiencePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })));
const CVPage = lazy(() => import('./pages/CVPage').then((module) => ({ default: module.CVPage })));

const scrollPositions = new Map<string, number>();

function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousKey = useRef(location.key);

  useLayoutEffect(() => {
    if (previousKey.current !== location.key) {
      scrollPositions.set(previousKey.current, window.scrollY);
    }

    const restoredPosition = navigationType === 'POP'
      ? scrollPositions.get(location.key) ?? 0
      : 0;

    previousKey.current = location.key;
    window.scrollTo({ top: restoredPosition, left: 0, behavior: 'auto' });
  }, [location.key, navigationType]);

  return null;
}

const pageTitles = {
  fr: {
    '/': 'Développeur Full-Stack, IA & automatisation',
    '/about': 'À propos',
    '/projects': 'Projets & réalisations',
    '/expertise': 'Expertise technique',
    '/experience': 'Parcours professionnel',
    '/contact': 'Contact',
    '/cv': 'Curriculum vitæ',
  },
  en: {
    '/': 'Full-Stack Developer, AI & Automation',
    '/about': 'About',
    '/projects': 'Projects & selected work',
    '/expertise': 'Technical expertise',
    '/experience': 'Professional journey',
    '/contact': 'Contact',
    '/cv': 'Curriculum vitae',
  },
} as const;

const pageDescriptions = {
  fr: {
    '/': 'Franck GUEKEU, développeur Full-Stack spécialisé en intelligence artificielle et automatisation. Applications web, SaaS et systèmes intelligents.',
    '/about': 'Découvrez le parcours, l’approche et les objectifs professionnels de Franck GUEKEU.',
    '/projects': 'Applications, plateformes SaaS, projets web et intégrations IA conçus ou développés par Franck GUEKEU.',
    '/expertise': 'Compétences en développement Full-Stack, backend, intelligence artificielle et automatisation.',
    '/experience': 'Expériences professionnelles, collaborations et parcours de développement de Franck GUEKEU.',
    '/contact': 'Contacter Franck GUEKEU pour une opportunité, une collaboration ou un projet numérique.',
    '/cv': 'Consulter et télécharger le CV français ou anglais de Franck GUEKEU.',
  },
  en: {
    '/': 'Franck GUEKEU, Full-Stack Developer focused on artificial intelligence and automation. Web apps, SaaS products and intelligent systems.',
    '/about': 'Explore Franck GUEKEU’s background, working approach and professional goals.',
    '/projects': 'Web applications, SaaS platforms, digital products and AI integrations by Franck GUEKEU.',
    '/expertise': 'Full-Stack development, backend engineering, artificial intelligence and automation skills.',
    '/experience': 'Professional experience, collaborations and the development journey of Franck GUEKEU.',
    '/contact': 'Contact Franck GUEKEU about a role, collaboration or digital product project.',
    '/cv': 'View and download Franck GUEKEU’s French or English CV.',
  },
} as const;

function setMetaContent(attribute: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = value;
}

function RouteMetadata() {
  const location = useLocation();
  const { locale } = useSite();

  useEffect(() => {
    const projectSlug = location.pathname.match(/^\/projects\/([^/]+)$/)?.[1];
    const project = projectSlug ? projects.find((item) => item.slug === projectSlug) : undefined;
    const fallbackTitle = locale === 'fr' ? 'Page introuvable' : 'Page not found';
    const baseTitle = project
      ? `${project.name} — ${locale === 'fr' ? 'Projet' : 'Project'}`
      : pageTitles[locale][location.pathname as keyof typeof pageTitles.fr] ?? fallbackTitle;
    const description = project
      ? project.summary[locale]
      : pageDescriptions[locale][location.pathname as keyof typeof pageDescriptions.fr]
        ?? (locale === 'fr' ? 'Portfolio professionnel de Franck GUEKEU.' : 'Franck GUEKEU’s professional portfolio.');

    const title = `${baseTitle} | Franck GUEKEU`;
    const canonicalUrl = `https://franckai.vercel.app${location.pathname}`;

    document.title = title;
    document.documentElement.lang = locale;
    setMetaContent('name', 'description', description);
    setMetaContent('property', 'og:title', title);
    setMetaContent('property', 'og:description', description);
    setMetaContent('property', 'og:url', canonicalUrl);
    setMetaContent('property', 'og:image', 'https://franckai.vercel.app/images/profile/franck.webp');
    setMetaContent('name', 'twitter:card', 'summary_large_image');
    setMetaContent('name', 'twitter:title', title);
    setMetaContent('name', 'twitter:description', description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [location.pathname, locale]);

  return null;
}

function NotFoundPage() {
  const { locale } = useSite();
  return (
    <main id="main-content" className="not-found container">
      <p className="eyebrow">404 / {locale === 'fr' ? 'PAGE INTROUVABLE' : 'PAGE NOT FOUND'}</p>
      <h1>{locale === 'fr' ? <>Page introuvable.<br /><span>Reprenons le fil.</span></> : <>Lost in the<br /><span>digital space.</span></>}</h1>
      <p>{locale === 'fr' ? 'Cette page n’existe pas ou a été déplacée.' : 'The page you’re looking for does not exist or has moved.'}</p>
      <a href="/" className="button button-primary">{locale === 'fr' ? 'Retour à l’accueil' : 'Back home'} <ArrowUpRight size={16}/></a>
    </main>
  );
}

function AppShell() {
  return (
    <BrowserRouter>
      <SiteProvider>
        <SpaceBackground />
        <ScrollManager />
        <RouteMetadata />
        <Navbar />
        <PageTransition>
          <Suspense fallback={<main className="route-loading container" aria-live="polite"><p className="eyebrow"><span className="eyebrow-dot" />CHARGEMENT</p><span className="route-loading-line" /></main>}>
            <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/about" element={<AboutPage/>}/>
            <Route path="/projects" element={<ProjectsPage/>}/>
            <Route path="/projects/:slug" element={<ProjectDetailPage/>}/>
            <Route path="/expertise" element={<ExpertisePage/>}/>
            <Route path="/experience" element={<ExperiencePage/>}/>
            <Route path="/contact" element={<ContactPage/>}/>
            <Route path="/cv" element={<CVPage/>}/>
            <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
          </Suspense>
        </PageTransition>
        <Footer />
      </SiteProvider>
    </BrowserRouter>
  );
}

export default function App() {
  return <AppShell />;
}
