import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Cpu, Layers3, Workflow } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { featuredProjects } from '../../data/projects';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import { ProjectCard } from '../../components/ProjectCard';
import { SectionHeading } from '../../components/SectionHeading';
import { TechStamp } from '../../components/ProjectVisual';


export function HomePage() {
  const { t, locale } = useSite();
  const root = useRef<HTMLElement>(null);
  useGsapScroll(root, (element) => {
    const animated = element.querySelectorAll<HTMLElement>(
      '.manifesto-title, .manifesto-copy, .focus-item, .works-section .section-heading, .project-card, .expertise-row, .journey-item, .home-contact .eyebrow, .home-contact h2, .home-contact-bottom',
    );

    animated.forEach((node, index) => {
      gsap.fromTo(
        node,
        { y: 14 },
        {
          y: 0,
          duration: 0.62,
          delay: (index % 4) * 0.025,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 91%',
            once: true,
            invalidateOnRefresh: true,
          },
        },
      );
    });
  }, []);

  return (
    <main id="main-content" ref={root} className="home-page">
      <section className="hero-stage cinematic-scene" id="top" data-scene="hero">
        <div className="hero-grid" /><div className="hero-portrait-backdrop" aria-hidden="true"><img src="/images/profile/franck.webp" alt="" fetchPriority="high" /></div>
        <div className="hero-glow hero-glow--one"/><div className="hero-glow hero-glow--two"/>
        <div className="hero-orb-wrap"><div className="hero-orb"><div className="orb-ring orb-ring--one"/><div className="orb-ring orb-ring--two"/><div className="orb-ring orb-ring--three"/><div className="orb-core"><img src="/images/profile/franck.webp" alt="Portrait de Franck GUEKEU"/><span className="sr-only">FG</span></div><div className="orb-point orb-point--one"/><div className="orb-point orb-point--two"/></div><span className="orb-label orb-label--top">IDEAS / CODE / IMPACT</span><span className="orb-label orb-label--bottom">AI · SOFTWARE · SYSTEMS</span></div>
        <div className="hero-content container">
          <p className="eyebrow hero-kicker"><span className="eyebrow-dot"/>{t.home.kicker}</p>
          <h1 className="hero-title"><span>{t.home.titleA}</span> <span className="hero-outline">{t.home.titleB}</span><br/><span>{t.home.titleC}</span><br/><span className="hero-last-line">{t.home.titleD}<i>✳</i></span></h1>
          <div className="hero-bottom"><p>{t.home.intro}</p><div className="hero-actions"><Link to="/projects" className="button button-primary">{t.home.ctaProjects}<ArrowUpRight size={17}/></Link><Link to="/contact" className="button button-ghost">{t.home.ctaContact}<ArrowRight size={16}/></Link><Link to="/cv" className="button button-cv">{t.nav.cv}<ArrowUpRight size={16}/></Link></div></div>
        </div>
        <div className="hero-side-note">YAOUNDÉ, CM <span>·</span> {locale === 'fr' ? 'OUVERT AUX OPPORTUNITÉS' : 'OPEN TO OPPORTUNITIES'}</div>
        <div className="hero-scroll"><span>{t.home.scrollLabel}</span><i><ArrowDown size={15}/></i></div>
        <div className="hero-index">01 <span>/</span> 06</div>
      </section>

      <section className="manifesto-section section-pad cinematic-scene" data-scene="approach">
        <div className="container manifesto-grid">
          <div className="manifesto-left"><p className="eyebrow"><span className="eyebrow-dot"/>{t.home.manifestoLabel}</p><div className="manifesto-orbit" data-parallax><span>FG</span><i/><b/><small>BUILD WITH INTENTION</small></div></div>
          <div className="manifesto-right"><h2 className="manifesto-title">{t.home.manifestoTitle}</h2><p className="manifesto-copy">{t.home.manifestoText}</p><div className="focus-list">{t.home.focus.map((item, index) => <div className="focus-item" key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={16}/></div>)}</div></div>
        </div>
      </section>

      <section className="works-section section-pad cinematic-scene" data-scene="works">
        <div className="container"><SectionHeading eyebrow={t.home.worksLabel} title={t.home.worksTitle} text={t.home.worksText}/>
          <div className="works-rail-viewport"><div className="project-grid project-grid--home">{featuredProjects.slice(0, 4).map((project, index) => <ProjectCard project={project} index={index} key={project.slug}/>)}</div></div>
          <div className="works-progress"><span/></div><div className="section-footer-link"><Link to="/projects" className="text-link">{t.common.allProjects}<ArrowUpRight size={17}/></Link><span className="mono-note">08 PROJECTS / AND COUNTING</span></div>
        </div>
      </section>

      <section className="expertise-section section-pad cinematic-scene" data-scene="expertise">
        <div className="container expertise-home-grid"><div><SectionHeading eyebrow={t.home.expertiseLabel} title={t.home.expertiseTitle}/><Link to="/expertise" className="text-link expertise-more">{t.nav.expertise}<ArrowUpRight size={17}/></Link></div>
          <div className="expertise-list">{t.home.expertise.map((item, index) => {
            const icons = [<Braces size={20}/>, <Cpu size={20}/>, <Workflow size={20}/>, <Layers3 size={20}/>];
            return <article className="expertise-row" key={item.title}><span className="expertise-icon">{icons[index]}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="expertise-number">0{index + 1}</span></article>;
          })}</div>
          <div className="home-ticker"><TechStamp/></div>
        </div>
      </section>

      <section className="journey-section section-pad cinematic-scene" data-scene="journey">
        <div className="container journey-grid"><div className="journey-intro"><SectionHeading eyebrow={t.home.journeyLabel} title={t.home.journeyTitle} text={t.home.journeyText}/><Link to="/about" className="text-link">{t.nav.about}<ArrowUpRight size={17}/></Link></div><div className="journey-timeline">{t.home.journeySteps.map((step) => <article className="journey-item" key={step.year}><span className="journey-dot"/><span className="journey-year">{step.year}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></div>
      </section>

      <section className="home-contact section-pad cinematic-scene" data-scene="contact"><div className="container home-contact-inner"><div className="contact-grid-art"><span/><span/><span/></div><p className="eyebrow"><span className="eyebrow-dot"/>{t.home.contactLabel}</p><h2>{t.home.contactTitle}</h2><div className="home-contact-bottom"><p>{t.home.contactText}</p><Link to="/contact" className="round-cta"><span>{t.home.contactCta}</span><ArrowUpRight size={23}/></Link></div></div></section>
    </main>
  );
}
