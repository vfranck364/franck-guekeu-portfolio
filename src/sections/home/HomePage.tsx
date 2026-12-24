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
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const isPhone = window.matchMedia('(max-width: 639px)').matches;
    const pointerCleanups: Array<() => void> = [];

    // HERO — an animated opening sequence with the portrait and orbital system.
    const hero = element.querySelector<HTMLElement>('.hero-stage');
    if (hero) {
      const kicker = hero.querySelector<HTMLElement>('.hero-kicker');
      const titleLines = hero.querySelectorAll<HTMLElement>('.hero-title > span');
      const intro = hero.querySelector<HTMLElement>('.hero-bottom > p');
      const actions = hero.querySelectorAll<HTMLElement>('.hero-actions .button');
      const orb = hero.querySelector<HTMLElement>('.hero-orb-wrap');
      const portrait = hero.querySelector<HTMLElement>('.hero-portrait-backdrop img');
      const sideNote = hero.querySelector<HTMLElement>('.hero-side-note');
      const scrollHint = hero.querySelector<HTMLElement>('.hero-scroll');
      const rings = hero.querySelectorAll<HTMLElement>('.orb-ring');

      const opening = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (kicker) opening.fromTo(kicker,
        { y: 24, filter: 'blur(3px)', letterSpacing: '.22em' },
        { y: 0, filter: 'blur(0px)', letterSpacing: '.14em', duration: .82 }, 0);
      if (titleLines.length) opening.fromTo(titleLines,
        { y: isPhone ? 34 : 66, rotateX: 10, transformOrigin: '50% 100%' },
        { y: 0, rotateX: 0, duration: 1.08, stagger: .12, ease: 'power4.out' }, .08);
      if (intro) opening.fromTo(intro,
        { y: 34, filter: 'blur(2px)' },
        { y: 0, filter: 'blur(0px)', duration: .82 }, .42);
      if (actions.length) opening.fromTo(actions,
        { y: 20, scale: .96 },
        { y: 0, scale: 1, duration: .72, stagger: .09 }, .54);
      if (sideNote) opening.fromTo(sideNote,
        { x: 24, rotate: 84 },
        { x: 0, rotate: 90, duration: 1.0 }, .48);
      if (scrollHint) opening.fromTo(scrollHint,
        { y: 16 },
        { y: 0, duration: .72 }, .68);
      if (orb) opening.fromTo(orb,
        { scale: .78, rotation: -15, y: 44 },
        { scale: 1, rotation: 0, y: 0, duration: 1.7, ease: 'expo.out' }, 0);
      if (portrait) opening.fromTo(portrait,
        { scale: 1.13, x: isPhone ? 8 : 36, filter: 'blur(7px)' },
        { scale: 1, x: 0, filter: 'blur(0px)', duration: 1.9, ease: 'power2.out' }, .06);

      // Slow orbital movement stays independent of the document's scroll.
      rings.forEach((ring, index) => {
        gsap.to(ring, {
          rotation: index === 1 ? '-=360' : '+=360',
          duration: 30 + index * 9,
          repeat: -1,
          ease: 'none',
        });
      });
      const core = hero.querySelector<HTMLElement>('.orb-core');
      if (core) gsap.to(core, { y: -9, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      if (orb) gsap.to(orb, { y: -12, duration: 5.8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.1 });

      const glows = hero.querySelectorAll<HTMLElement>('.hero-glow');
      if (glows[0]) gsap.to(glows[0], { x: 38, y: 22, scale: 1.14, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      if (glows[1]) gsap.to(glows[1], { x: -26, y: -32, scale: 1.18, duration: 9.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });

      // A small, non-pinning scroll transition gives the hero a cinematic exit.
      if (isDesktop) {
        const exit = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: .8,
            invalidateOnRefresh: true,
          },
        });
        if (titleLines.length) exit.to(titleLines, { y: -28, scale: .97, stagger: .025, ease: 'none' }, 0);
        if (orb) exit.to(orb, { yPercent: 12, xPercent: 5, scale: 1.12, rotation: 10, ease: 'none' }, 0);
        if (portrait) exit.to(portrait, { yPercent: 7, scale: 1.08, ease: 'none' }, 0);
      }

      // Cursor parallax is limited to fine-pointer devices.
      if (isDesktop && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const moveOrbX = orb ? gsap.quickTo(orb, 'x', { duration: .75, ease: 'power3.out' }) : null;
        const moveOrbY = orb ? gsap.quickTo(orb, 'y', { duration: .75, ease: 'power3.out' }) : null;
        const movePortraitX = portrait ? gsap.quickTo(portrait, 'x', { duration: .9, ease: 'power3.out' }) : null;
        const movePortraitY = portrait ? gsap.quickTo(portrait, 'y', { duration: .9, ease: 'power3.out' }) : null;
        const onPointerMove = (event: PointerEvent) => {
          const bounds = hero.getBoundingClientRect();
          const nx = (event.clientX - bounds.left) / Math.max(bounds.width, 1) - .5;
          const ny = (event.clientY - bounds.top) / Math.max(bounds.height, 1) - .5;
          moveOrbX?.(nx * 25);
          moveOrbY?.(ny * 18);
          movePortraitX?.(nx * -13);
          movePortraitY?.(ny * -9);
        };
        const onPointerLeave = () => {
          moveOrbX?.(0);
          moveOrbY?.(0);
          movePortraitX?.(0);
          movePortraitY?.(0);
        };
        hero.addEventListener('pointermove', onPointerMove, { passive: true });
        hero.addEventListener('pointerleave', onPointerLeave, { passive: true });
        pointerCleanups.push(() => {
          hero.removeEventListener('pointermove', onPointerMove);
          hero.removeEventListener('pointerleave', onPointerLeave);
        });
      }
    }

    // All following scenes animate in the normal document flow. Nothing is pinned.
    const makeScene = (
      selector: string,
      build: (timeline: gsap.core.Timeline, section: HTMLElement) => void,
    ) => {
      const section = element.querySelector<HTMLElement>(selector);
      if (!section) return;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isDesktop ? 'top 82%' : 'top 91%',
          end: isDesktop ? 'bottom 34%' : 'bottom 76%',
          scrub: isDesktop ? .78 : false,
          toggleActions: 'play none none reverse',
          invalidateOnRefresh: true,
        },
      });
      build(timeline, section);
    };

    // APPROACH — orbit, typography and focus rows arrive in layered depth.
    makeScene('.manifesto-section', (timeline, section) => {
      const label = section.querySelector<HTMLElement>('.manifesto-left .eyebrow');
      const orbit = section.querySelector<HTMLElement>('.manifesto-orbit');
      const title = section.querySelector<HTMLElement>('.manifesto-title');
      const copy = section.querySelector<HTMLElement>('.manifesto-copy');
      const rows = section.querySelectorAll<HTMLElement>('.focus-item');
      if (label) timeline.fromTo(label, { x: -72 }, { x: 0, duration: .82, ease: 'power3.out' }, 0);
      if (orbit) timeline.fromTo(orbit,
        { x: -105, y: 54, scale: .74, rotation: -48 },
        { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.08, ease: 'power3.out' }, .04);
      if (title) timeline.fromTo(title,
        { x: isDesktop ? 128 : 42, y: 28, rotationY: isDesktop ? -10 : -3 },
        { x: 0, y: 0, rotationY: 0, duration: 1.0, ease: 'power3.out' }, .08);
      if (copy) timeline.fromTo(copy, { x: isDesktop ? 86 : 24, y: 18 }, { x: 0, y: 0, duration: .9, ease: 'power3.out' }, .22);
      if (rows.length) timeline.fromTo(rows,
        { x: isDesktop ? 118 : 28, rotationY: isDesktop ? 9 : 0, y: 16 },
        { x: 0, rotationY: 0, y: 0, duration: 1.0, stagger: .13, ease: 'power3.out' }, .3);
    });

    // SELECTED WORK — a dramatic staggered card entrance without a horizontal rail.
    makeScene('.works-section', (timeline, section) => {
      const heading = section.querySelector<HTMLElement>('.section-heading');
      const cards = section.querySelectorAll<HTMLElement>('.project-grid--home .project-card');
      const progress = section.querySelector<HTMLElement>('.works-progress span');
      if (heading) timeline.fromTo(heading, { y: 54, rotateX: 5 }, { y: 0, rotateX: 0, duration: .9, ease: 'power3.out' }, 0);
      if (cards.length) timeline.fromTo(cards,
        {
          y: isDesktop ? 86 : 34,
          x: (index) => isDesktop ? (index % 2 ? 48 : -48) : 0,
          rotationY: (index) => isDesktop ? (index % 2 ? 9 : -9) : 0,
          scale: isDesktop ? .91 : .97,
        },
        { y: 0, x: 0, rotationY: 0, scale: 1, duration: 1.0, stagger: .12, ease: 'power3.out' }, .1);
      if (progress) timeline.fromTo(progress, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: .95, ease: 'none' }, .27);
    });

    // EXPERTISE — alternating movement, icon rotation and a slight 3D settle.
    makeScene('.expertise-section', (timeline, section) => {
      const heading = section.querySelector<HTMLElement>('.section-heading');
      const rows = section.querySelectorAll<HTMLElement>('.expertise-row');
      const icons = section.querySelectorAll<HTMLElement>('.expertise-icon');
      if (heading) timeline.fromTo(heading, { x: -94, y: 18 }, { x: 0, y: 0, duration: .9, ease: 'power3.out' }, 0);
      if (rows.length) timeline.fromTo(rows,
        {
          x: (index) => isDesktop ? (index % 2 ? 116 : -116) : (index % 2 ? 22 : -22),
          y: 30,
          rotationY: (index) => isDesktop ? (index % 2 ? 7 : -7) : 0,
        },
        { x: 0, y: 0, rotationY: 0, duration: 1.0, stagger: .15, ease: 'power3.out' }, .1);
      if (icons.length) timeline.fromTo(icons,
        { rotation: -55, scale: .72 },
        { rotation: 0, scale: 1, duration: .82, stagger: .13, ease: 'back.out(1.6)' }, .15);
    });

    // JOURNEY — timeline entries glide into alignment one after another.
    makeScene('.journey-section', (timeline, section) => {
      const intro = section.querySelector<HTMLElement>('.journey-intro');
      const items = section.querySelectorAll<HTMLElement>('.journey-item');
      if (intro) timeline.fromTo(intro,
        { x: -96, y: 24, rotationY: isDesktop ? -8 : 0 },
        { x: 0, y: 0, rotationY: 0, duration: 1.0, ease: 'power3.out' }, 0);
      if (items.length) timeline.fromTo(items,
        {
          x: (index) => isDesktop ? (index % 2 ? 92 : -92) : 0,
          y: isDesktop ? 46 : 26,
          scale: isDesktop ? .94 : .98,
        },
        { x: 0, y: 0, scale: 1, duration: 1.0, stagger: .17, ease: 'power3.out' }, .12);
    });

    // CLOSING — the last CTA has a slower, more theatrical arrival.
    makeScene('.home-contact', (timeline, section) => {
      const eyebrow = section.querySelector<HTMLElement>('.eyebrow');
      const title = section.querySelector<HTMLElement>('h2');
      const bottom = section.querySelector<HTMLElement>('.home-contact-bottom');
      const art = section.querySelector<HTMLElement>('.contact-grid-art');
      if (eyebrow) timeline.fromTo(eyebrow, { x: -72 }, { x: 0, duration: .9, ease: 'power3.out' }, 0);
      if (title) timeline.fromTo(title,
        { x: -128, y: 42, rotationY: isDesktop ? -7 : 0 },
        { x: 0, y: 0, rotationY: 0, duration: 1.1, ease: 'power3.out' }, .06);
      if (bottom) timeline.fromTo(bottom, { x: isDesktop ? 104 : 24, y: 24 }, { x: 0, y: 0, duration: 1.0, ease: 'power3.out' }, .26);
      if (art) timeline.fromTo(art,
        { x: 152, scale: .72, rotation: -28 },
        { x: 0, scale: 1, rotation: 0, duration: 1.15, ease: 'power3.out' }, .08);
    });

    const refresh = () => ScrollTrigger.refresh();
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    let refreshFrame = 0;
    let disposed = false;
    Promise.resolve(fontsReady).then(() => {
      if (!disposed) refreshFrame = requestAnimationFrame(refresh);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(refreshFrame);
      pointerCleanups.forEach((cleanup) => cleanup());
    };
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
