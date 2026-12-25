import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Cpu, Layers3, Workflow } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { projects } from '../../data/projects';
import { useGsapScroll } from '../../hooks/useGsapScroll';
import { ProjectCard } from '../../components/ProjectCard';
import { SectionHeading } from '../../components/SectionHeading';
import { TechStamp } from '../../components/ProjectVisual';


export function HomePage() {
  const { t, locale } = useSite();
  const root = useRef<HTMLElement>(null);
  useGsapScroll(root, (element) => {
    const media = gsap.matchMedia();
    const select = <T extends Element>(selector: string, scope: ParentNode = element) =>
      Array.from(scope.querySelectorAll<T>(selector));

    // Each landing-page chapter owns a pinned scroll interval. Its content
    // completes the entrance choreography, holds long enough to be read, then
    // exits before ScrollTrigger releases the pin and advances to the next scene.
    const installPinnedScenes = (mobile: boolean) => {
      // Keep editorial chapters in natural flow. Only the hero and the
      // desktop projects showcase need a pinned scroll interval.
      const scenes = select<HTMLElement>('.cinematic-scene').filter((scene) =>
        scene.dataset.scene === 'hero' || (!mobile && scene.dataset.scene === 'works'),
      );

      scenes.forEach((scene, index) => {
        const progress = scene.querySelector<HTMLElement>('.scene-progress span');

        if (!mobile && scene.dataset.scene === 'works') {
          const rail = scene.querySelector<HTMLElement>('.works-rail-viewport');
          const track = scene.querySelector<HTMLElement>('.project-grid--home');
          const cards = track ? select<HTMLElement>('.project-card', track) : [];
          const galleryProgress = scene.querySelector<HTMLElement>('.works-progress span');

          if (rail && track && cards.length) {
            const travel = () => Math.max(0, track.scrollWidth - rail.clientWidth);
            const duration = () => Math.max(window.innerHeight * 0.9, travel());

            const gallery = gsap.to(track, {
              x: () => -travel(),
              ease: 'none',
              scrollTrigger: {
                trigger: scene,
                start: 'top top',
                end: () => '+=' + duration(),
                pin: true,
                pinSpacing: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onRefreshInit: () => gsap.set(track, { x: 0 }),
              },
            });

            cards.forEach((card, cardIndex) => {
              gsap.fromTo(card,
                { scale: 0.975, rotateY: cardIndex % 2 ? 3 : -3, opacity: 0.86 },
                {
                  scale: 1,
                  rotateY: 0,
                  opacity: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: gallery,
                    start: 'left 94%',
                    end: 'center 52%',
                    scrub: 0.3,
                  },
                },
              );
            });

            [progress, galleryProgress].forEach((bar) => {
              if (!bar) return;
              gsap.fromTo(bar,
                { scaleX: 0, transformOrigin: 'left center' },
                {
                  scaleX: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: scene,
                    start: 'top top',
                    end: () => '+=' + duration(),
                    scrub: 0.35,
                    invalidateOnRefresh: true,
                  },
                },
              );
            });
          }

          // Do not fall through to the hero scene animation when the rail
          // cannot be measured (for example, while a font is still loading).
          return;
        }

        const children = Array.from(scene.children).filter((child) =>
          !child.classList.contains('hero-grid')
          && !child.classList.contains('hero-glow')
          && !child.classList.contains('scene-progress'),
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: 'top top',
            end: () => '+=' + Math.max(
              window.innerHeight * (mobile ? 1.15 : 1.3),
              scene.scrollHeight * 0.1,
            ),
            pin: true,
            pinSpacing: true,
            scrub: mobile ? 0.45 : 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            id: 'portfolio-scene-' + (scene.dataset.scene || index),
          },
        });

        if (progress) {
          timeline.fromTo(
            progress,
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: 'none' },
            0,
          );
        }

        if (!mobile && children.length) {
          timeline.to(children, {
            yPercent: -8,
            scale: 0.975,
            opacity: 0,
            stagger: { each: 0.018, from: 'end' },
            ease: 'none',
            duration: 0.16,
          }, 0.86);
        }
      });
    };

    const animateHeroEntrance = (mobile: boolean) => {
      const hero = element.querySelector<HTMLElement>('.hero-stage');
      if (!hero) return;

      const kicker = hero.querySelector('.hero-kicker');
      const titleLines = select<HTMLElement>('.hero-title > span', hero);
      const intro = hero.querySelector('.hero-bottom');
      const orb = hero.querySelector('.hero-orb-wrap');
      const portrait = hero.querySelector('.hero-portrait-backdrop img');
      const rings = select<HTMLElement>('.orb-ring', hero);
      const footers = select<HTMLElement>('.hero-side-note, .hero-scroll, .hero-index', hero);

      const opening = gsap.timeline({
        defaults: { ease: 'power4.out' },
        delay: mobile ? 0.06 : 0.12,
      });

      if (portrait) {
        opening.fromTo(
          portrait,
          { opacity: 0, scale: 1.13, yPercent: 5 },
          { opacity: mobile ? 0.28 : 0.68, scale: 1, yPercent: 0, duration: 1.8 },
          0,
        );
      }
      if (orb) {
        opening.fromTo(
          orb,
          { opacity: 0, scale: mobile ? 0.78 : 0.56, rotate: -24, x: mobile ? 18 : 70, y: 36 },
          { opacity: mobile ? 0.25 : 0.78, scale: 1, rotate: 0, x: 0, y: 0, duration: 1.55 },
          0.04,
        );
      }
      if (rings.length) {
        opening.fromTo(
          rings,
          { scale: 0.62, rotate: -42, opacity: 0 },
          { scale: 1, rotate: 0, opacity: 1, duration: 1.3, stagger: 0.1, ease: 'back.out(1.2)' },
          0.2,
        );
      }
      if (kicker) {
        opening.fromTo(
          kicker,
          { opacity: 0, y: 26, x: -18, filter: 'blur(7px)' },
          { opacity: 1, y: 0, x: 0, filter: 'blur(0px)', duration: 0.85 },
          0.16,
        );
      }
      if (titleLines.length) {
        opening.fromTo(
          titleLines,
          { opacity: 0.18, y: mobile ? 38 : 64, rotateX: mobile ? -8 : -16, filter: 'blur(7px)', transformOrigin: '50% 100%' },
          { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', duration: mobile ? 0.95 : 1.16, stagger: mobile ? 0.11 : 0.15, ease: 'power4.out' },
          0.34,
        );
      }
      if (intro) {
        opening.fromTo(
          intro,
          { opacity: 0.2, y: 34, filter: 'blur(4px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.96 },
          mobile ? 0.82 : 1.02,
        );
      }
      if (footers.length) {
        opening.fromTo(
          footers,
          { opacity: 0.2, y: 18 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          mobile ? 1 : 1.18,
        );
      }

      // Ambient motion keeps the hero alive after the entrance has completed.
      if (orb && !mobile) {
        gsap.to(orb, {
          y: -13,
          duration: 4.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      }
      if (rings.length && !mobile) {
        gsap.to(rings[0], { rotate: 360, duration: 42, ease: 'none', repeat: -1 });
        if (rings[1]) gsap.to(rings[1], { rotate: -360, duration: 58, ease: 'none', repeat: -1 });
      }
      if (hero) {
        const glows = select<HTMLElement>('.hero-glow', hero);
        glows.forEach((glow, index) => {
          gsap.to(glow, {
            x: index % 2 ? -18 : 20,
            y: index % 2 ? 15 : -13,
            scale: 1.12,
            duration: 6 + index * 1.2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        });
      }

      return { hero, titleLines, orb, portrait, intro, opening };
    };

    const makeDesktopStory = () => {
      installPinnedScenes(false);
      const entrance = animateHeroEntrance(false);
      if (!entrance) return;
      const { hero, titleLines, orb, portrait, intro } = entrance;

      // The opening scene transforms with the scroll, but never locks the page.
      const heroScroll = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      heroScroll
        .to(titleLines, { yPercent: -22, scale: 0.88, opacity: 0.42, stagger: 0.015, ease: 'none' }, 0)
        .to(orb, { xPercent: 13, yPercent: 17, scale: 1.17, rotate: 18, opacity: 0.58, ease: 'none' }, 0)
        .to(portrait, { yPercent: 11, scale: 1.1, ease: 'none' }, 0)
        .to(intro, { y: -28, opacity: 0.32, ease: 'none' }, 0);

      const expertise = element.querySelector<HTMLElement>('.expertise-section');
      if (expertise) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: expertise, start: 'top 82%', end: 'bottom 20%', scrub: 0.75, invalidateOnRefresh: true },
        });
        const rows = select<HTMLElement>('.expertise-row', expertise);
        tl.fromTo(select('.section-heading', expertise), { x: -120, opacity: 0.32 }, { x: 0, opacity: 1, ease: 'none', duration: 0.9 }, 0)
          .fromTo(rows, {
            x: (index) => index % 2 ? 125 : -125,
            y: 30,
            rotate: (index) => index % 2 ? 2 : -2,
            opacity: 0.32,
          }, {
            x: 0, y: 0, rotate: 0, opacity: 1, stagger: 0.15, ease: 'none', duration: 1.02,
          }, 0.12)
          .fromTo(select('.expertise-icon', expertise), { rotate: -55, scale: 0.62 }, { rotate: 0, scale: 1, stagger: 0.12, ease: 'none', duration: 0.9 }, 0.2);
      }

      const journey = element.querySelector<HTMLElement>('.journey-section');
      if (journey) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: journey, start: 'top 82%', end: 'bottom 20%', scrub: 0.75, invalidateOnRefresh: true },
        });
        tl.fromTo(select('.journey-intro', journey), { x: -130, opacity: 0.32, rotateY: -9 }, { x: 0, opacity: 1, rotateY: 0, ease: 'none', duration: 0.95 }, 0)
          .fromTo(select('.journey-item', journey), {
            x: (index) => index % 2 ? 128 : -128,
            y: 56,
            scale: 0.9,
            opacity: 0.3,
          }, {
            x: 0, y: 0, scale: 1, opacity: 1, stagger: 0.17, ease: 'none', duration: 1.05,
          }, 0.12);
      }

      const closing = element.querySelector<HTMLElement>('.home-contact');
      if (closing) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: closing, start: 'top 82%', end: 'bottom 20%', scrub: 0.75, invalidateOnRefresh: true },
        });
        tl.fromTo(select('.home-contact .eyebrow', closing), { x: -90, opacity: 0.35 }, { x: 0, opacity: 1, ease: 'none', duration: 0.9 }, 0)
          .fromTo(select('.home-contact h2', closing), { x: -140, y: 42, opacity: 0.3, filter: 'blur(5px)' }, { x: 0, y: 0, opacity: 1, filter: 'blur(0px)', ease: 'none', duration: 1.04 }, 0.08)
          .fromTo(select('.home-contact-bottom', closing), { x: 110, y: 24, opacity: 0.32 }, { x: 0, y: 0, opacity: 1, ease: 'none', duration: 0.94 }, 0.34)
          .fromTo(select('.contact-grid-art', closing), { x: 160, scale: 0.62, rotate: -40, opacity: 0.2 }, { x: 0, scale: 1, rotate: 0, opacity: 1, ease: 'none', duration: 1.02 }, 0.12);
      }

      // Reveal editorial content while the sections remain in normal document flow.
      const revealInFlow = (target: HTMLElement, index = 0) => {
        gsap.fromTo(target,
          { y: 24, x: index % 2 ? 12 : -12, opacity: 0.25 },
          {
            y: 0, x: 0, opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: target,
              start: 'top 88%',
              end: 'top 64%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          },
        );
      };
      const revealFlowGroup = (selector: string, scope: ParentNode) =>
        select<HTMLElement>(selector, scope).forEach((target, index) => revealInFlow(target, index));

      const expertise = element.querySelector<HTMLElement>('.expertise-section');
      if (expertise) revealFlowGroup('.section-heading > *, .expertise-more, .expertise-row', expertise);
      const journey = element.querySelector<HTMLElement>('.journey-section');
      if (journey) revealFlowGroup('.section-heading > *, .journey-intro > .text-link, .journey-item', journey);
      const closing = element.querySelector<HTMLElement>('.home-contact');
      if (closing) revealFlowGroup('.eyebrow, h2, .home-contact-bottom, .contact-grid-art', closing);

      // Pointer depth: a gentle parallax follows the cursor without affecting scroll.
      const pointerTarget = hero.querySelector<HTMLElement>('.hero-orb-wrap');
      const pointerListener = (event: PointerEvent) => {
        if (!pointerTarget) return;
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        const y = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        gsap.to(pointerTarget, { rotateY: x * 8, rotateX: -y * 6, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
      };
      hero.addEventListener('pointermove', pointerListener, { passive: true });
      const removePointer = () => hero.removeEventListener('pointermove', pointerListener);

      // Project tiles tilt independently on precise pointers, and settle on exit.
      const cardCleanup: Array<() => void> = [];
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        select<HTMLElement>('.project-grid--home .project-card').forEach((card) => {
          const move = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            const px = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
            const py = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
            gsap.to(card, {
              rotateX: -py * 3.2,
              rotateY: px * 3.2,
              transformPerspective: 1100,
              transformOrigin: 'center center',
              duration: 0.42,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          };
          const reset = () => gsap.to(card, {
            rotateX: 0, rotateY: 0, duration: 0.65, ease: 'elastic.out(1,0.55)', overwrite: 'auto',
          });
          card.addEventListener('pointermove', move, { passive: true });
          card.addEventListener('pointerleave', reset);
          cardCleanup.push(() => {
            card.removeEventListener('pointermove', move);
            card.removeEventListener('pointerleave', reset);
          });
        });
      }

      return () => {
        removePointer();
        cardCleanup.forEach((cleanup) => cleanup());
      };
    };

    const makeResponsiveStory = (smallScreen: boolean) => {
      installPinnedScenes(true);
      const entrance = animateHeroEntrance(smallScreen);
      if (!entrance) return;

      const reveal = (target: HTMLElement, index = 0) => {
        gsap.fromTo(target,
          { y: 25, x: index % 2 ? 12 : -12, scale: 0.986, opacity: 0.28 },
          {
            y: 0, x: 0, scale: 1, opacity: 1,
            duration: smallScreen ? 0.58 : 0.68,
            ease: 'power3.out', overwrite: 'auto',
            scrollTrigger: {
              trigger: target, start: 'top 88%', end: 'top 66%',
              toggleActions: 'play none none reverse', invalidateOnRefresh: true,
            },
          },
        );
      };
      const revealAll = (selector: string, scope: ParentNode) =>
        select<HTMLElement>(selector, scope).forEach((target, index) => reveal(target, index));

      const manifesto = element.querySelector<HTMLElement>('.manifesto-section');
      if (manifesto) revealAll('.manifesto-left > .eyebrow, .manifesto-orbit, .manifesto-title, .manifesto-copy, .focus-item', manifesto);

      const works = element.querySelector<HTMLElement>('.works-section');
      if (works) {
        const heading = works.querySelector<HTMLElement>('.section-heading');
        const rail = works.querySelector<HTMLElement>('.works-rail-viewport');
        const track = works.querySelector<HTMLElement>('.project-grid--home');
        const cards = track ? select<HTMLElement>('.project-card', track) : [];
        const horizontalGallery = window.matchMedia('(max-width: 760px)').matches;

        if (heading) reveal(heading);
        if (rail && track && cards.length && horizontalGallery) {
          const travel = () => Math.max(0, track.scrollWidth - rail.clientWidth);
          const gallery = gsap.to(track, {
            x: () => -travel(),
            ease: 'none',
            scrollTrigger: {
              trigger: works,
              start: 'top top',
              end: () => '+=' + Math.max(rail.clientWidth, travel()),
              pin: true,
              pinSpacing: true,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefreshInit: () => gsap.set(track, { x: 0 }),
            },
          });
          cards.forEach((card, index) => {
            gsap.fromTo(card,
              { scale: 0.97, rotateY: index % 2 ? 3 : -3, opacity: 0.9 },
              {
                scale: 1, rotateY: 0, opacity: 1, ease: 'none',
                scrollTrigger: {
                  trigger: card, containerAnimation: gallery,
                  start: 'left 92%', end: 'center 52%', scrub: 0.25,
                },
              },
            );
          });
          const progress = works.querySelector<HTMLElement>('.scene-progress span');
          if (progress) {
            gsap.fromTo(progress, { scaleX: 0 }, {
              scaleX: 1, ease: 'none',
              scrollTrigger: {
                trigger: works, start: 'top top',
                end: () => '+=' + Math.max(rail.clientWidth, travel()),
                scrub: 0.25, invalidateOnRefresh: true,
              },
            });
          }
        } else {
          revealAll('.project-card, .section-footer-link', works);
        }
      }
      const expertise = element.querySelector<HTMLElement>('.expertise-section');
      if (expertise) revealAll('.section-heading > *, .expertise-more, .expertise-row', expertise);
      const journey = element.querySelector<HTMLElement>('.journey-section');
      if (journey) revealAll('.section-heading > *, .journey-intro > .text-link, .journey-item', journey);
      const closing = element.querySelector<HTMLElement>('.home-contact');
      if (closing) revealAll('.eyebrow, h2, .home-contact-bottom, .contact-grid-art', closing);

      const hero = entrance.hero, orb = entrance.orb, portrait = entrance.portrait, intro = entrance.intro;
      if (hero) {
        gsap.timeline({
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true },
        })
          .to(orb, { yPercent: 12, scale: 1.08, rotate: 10, opacity: 0.16, ease: 'none' }, 0)
          .to(portrait, { yPercent: 9, scale: 1.08, ease: 'none' }, 0)
          .to(intro, { y: -18, opacity: 0.5, ease: 'none' }, 0);
      }
      if (orb && smallScreen) gsap.to(orb, { y: -5, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true });
      return undefined;
    };
    media.add('(min-width: 1024px)', makeDesktopStory);
    media.add('(max-width: 1023px)', () => makeResponsiveStory(window.matchMedia('(max-width: 760px)').matches));

    return () => media.revert();
  }, []);

  return (
    <main id="main-content" ref={root} className="home-page">
      <section className="hero-stage cinematic-scene" id="top" data-scene="hero">
        <div className="scene-progress" aria-hidden="true"><span /></div>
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
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container manifesto-grid">
          <div className="manifesto-left"><p className="eyebrow"><span className="eyebrow-dot"/>{t.home.manifestoLabel}</p><div className="manifesto-orbit" data-parallax><span>FG</span><img src="/images/profile/franck.webp" alt="Portrait de Franck GUEKEU" loading="lazy" decoding="async"/><i/><b/><small>BUILD WITH INTENTION</small></div></div>
          <div className="manifesto-right"><h2 className="manifesto-title">{t.home.manifestoTitle}</h2><p className="manifesto-copy">{t.home.manifestoText}</p><div className="focus-list">{t.home.focus.map((item, index) => <div className="focus-item" key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={16}/></div>)}</div></div>
        </div>
      </section>

      <section className="works-section section-pad cinematic-scene" data-scene="works">
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container"><SectionHeading reveal={false} eyebrow={t.home.worksLabel} title={t.home.worksTitle} text={t.home.worksText}/>
          <div className="works-rail-viewport"><div className="project-grid project-grid--home">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug}/>)}</div></div>
          <div className="works-progress"><span/></div><div className="section-footer-link"><Link to="/projects" className="text-link">{t.common.allProjects}<ArrowUpRight size={17}/></Link><span className="mono-note">08 PROJECTS / AND COUNTING</span></div>
        </div>
      </section>

      <section className="expertise-section section-pad cinematic-scene" data-scene="expertise">
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container expertise-home-grid"><div><SectionHeading reveal={false} eyebrow={t.home.expertiseLabel} title={t.home.expertiseTitle}/><Link to="/expertise" className="text-link expertise-more">{t.nav.expertise}<ArrowUpRight size={17}/></Link></div>
          <div className="expertise-list">{t.home.expertise.map((item, index) => {
            const icons = [<Braces size={20}/>, <Cpu size={20}/>, <Workflow size={20}/>, <Layers3 size={20}/>];
            return <article className="expertise-row" key={item.title}><span className="expertise-icon">{icons[index]}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="expertise-number">0{index + 1}</span></article>;
          })}</div>
          <div className="home-ticker"><TechStamp/></div>
        </div>
      </section>

      <section className="journey-section section-pad cinematic-scene" data-scene="journey">
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container journey-grid"><div className="journey-intro"><SectionHeading reveal={false} eyebrow={t.home.journeyLabel} title={t.home.journeyTitle} text={t.home.journeyText}/><Link to="/about" className="text-link">{t.nav.about}<ArrowUpRight size={17}/></Link></div><div className="journey-timeline">{t.home.journeySteps.map((step) => <article className="journey-item" key={step.year}><span className="journey-dot"/><span className="journey-year">{step.year}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></div>
      </section>

      <section className="home-contact section-pad cinematic-scene" data-scene="contact"><div className="scene-progress" aria-hidden="true"><span /></div><div className="container home-contact-inner"><div className="contact-grid-art"><span/><span/><span/></div><p className="eyebrow"><span className="eyebrow-dot"/>{t.home.contactLabel}</p><h2>{t.home.contactTitle}</h2><div className="home-contact-bottom"><p>{t.home.contactText}</p><Link to="/contact" className="round-cta"><span>{t.home.contactCta}</span><ArrowUpRight size={23}/></Link></div></div></section>
    </main>
  );
}    // every chapter produced cumulative spacer heights and scroll drift.
      const scenes = select<HTMLElement>('.cinematic-scene').filter((scene) =>
        scene.dataset.scene === 'hero' || (!mobile && scene.dataset.scene === 'works'),
      );
      scenes.forEach((scene, index) => {
        const progress = scene.querySelector<HTMLElement>('.scene-progress span');
        const children = Array.from(scene.children).filter((child) =>
          !child.classList.contains('hero-grid')
          && !child.classList.contains('hero-glow')
          && !child.classList.contains('scene-progress'),
        );

        // On desktop, the projects scene owns one dedicated pin and a
        // measured horizontal track. It is created in DOM order with the
        // surrounding pinned scenes so ScrollTrigger calculates offsets safely.
        if (!mobile && scene.dataset.scene === 'works') {
          const rail = scene.querySelector<HTMLElement>('.works-rail-viewport');
          const track = scene.querySelector<HTMLElement>('.project-grid--home');
          const cards = track ? select<HTMLElement>('.project-card', track) : [];
          const galleryProgress = scene.querySelector<HTMLElement>('.works-progress span');
          const travel = () => rail && track ? Math.max(0, track.scrollWidth - rail.clientWidth) : 0;
          const duration = () => Math.max(window.innerHeight * 0.9, travel());

          if (rail && track && cards.length) {
            const gallery = gsap.to(track, {
              x: () => -travel(),
              ease: 'none',
              scrollTrigger: {
                trigger: scene,
                start: 'top top',
                end: () => '+=' + duration(),
                pin: true,
                pinSpacing: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onRefreshInit: () => gsap.set(track, { x: 0 }),
              },
            });

            cards.forEach((card, cardIndex) => {
              gsap.fromTo(card,
                { scale: 0.975, rotateY: cardIndex % 2 ? 3 : -3, opacity: 0.86 },
                {
                  scale: 1, rotateY: 0, opacity: 1, ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: gallery,
                    start: 'left 94%',
                    end: 'center 52%',
                    scrub: 0.3,
                  },
                },
              );
            });

            [progress, galleryProgress].forEach((bar) => {
              if (!bar) return;
              gsap.fromTo(bar, { scaleX: 0, transformOrigin: 'left center' }, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: scene,
                  start: 'top top',
                  end: () => '+=' + duration(),
                  scrub: 0.35,
                  invalidateOnRefresh: true,
                },
              });
            });
          }
          return;
        }
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: 'top top',
            end: () => '+=' + Math.max(window.innerHeight * (mobile ? 1.15 : 1.3), scene.scrollHeight * 0.1),
            pin: true,
            pinSpacing: true,
            scrub: mobile ? 0.45 : 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            id: 'portfolio-scene-' + (scene.dataset.scene || index),
          },
        });
        if (progress) timeline.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0);
        if (!mobile && children.length) {
          timeline.to(children, {
            yPercent: -8, scale: 0.975, opacity: 0,
            stagger: { each: 0.018, from: 'end' },
            ease: 'none', duration: 0.16,
          }, 0.86);
        }
      });
    };

    const animateHeroEntrance = (mobile: boolean) => {
      const hero = element.querySelector<HTMLElement>('.hero-stage');
      if (!hero) return;

      const kicker = hero.querySelector('.hero-kicker');
      const titleLines = select<HTMLElement>('.hero-title > span', hero);
      const intro = hero.querySelector('.hero-bottom');
      const orb = hero.querySelector('.hero-orb-wrap');
      const portrait = hero.querySelector('.hero-portrait-backdrop img');
      const rings = select<HTMLElement>('.orb-ring', hero);
      const footers = select<HTMLElement>('.hero-side-note, .hero-scroll, .hero-index', hero);

      const opening = gsap.timeline({
        defaults: { ease: 'power4.out' },
        delay: mobile ? 0.06 : 0.12,
      });

      if (portrait) {
        opening.fromTo(
          portrait,
          { opacity: 0, scale: 1.13, yPercent: 5 },
          { opacity: mobile ? 0.28 : 0.68, scale: 1, yPercent: 0, duration: 1.8 },
          0,
        );
      }
      if (orb) {
        opening.fromTo(
          orb,
          { opacity: 0, scale: mobile ? 0.78 : 0.56, rotate: -24, x: mobile ? 18 : 70, y: 36 },
          { opacity: mobile ? 0.25 : 0.78, scale: 1, rotate: 0, x: 0, y: 0, duration: 1.55 },
          0.04,
        );
      }
      if (rings.length) {
        opening.fromTo(
          rings,
          { scale: 0.62, rotate: -42, opacity: 0 },
          { scale: 1, rotate: 0, opacity: 1, duration: 1.3, stagger: 0.1, ease: 'back.out(1.2)' },
          0.2,
        );
      }
      if (kicker) {
        opening.fromTo(
          kicker,
          { opacity: 0, y: 26, x: -18, filter: 'blur(7px)' },
          { opacity: 1, y: 0, x: 0, filter: 'blur(0px)', duration: 0.85 },
          0.16,
        );
      }
      if (titleLines.length) {
        opening.fromTo(
          titleLines,
          { opacity: 0.18, y: mobile ? 38 : 64, rotateX: mobile ? -8 : -16, filter: 'blur(7px)', transformOrigin: '50% 100%' },
          { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', duration: mobile ? 0.95 : 1.16, stagger: mobile ? 0.11 : 0.15, ease: 'power4.out' },
          0.34,
        );
      }
      if (intro) {
        opening.fromTo(
          intro,
          { opacity: 0.2, y: 34, filter: 'blur(4px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.96 },
          mobile ? 0.82 : 1.02,
        );
      }
      if (footers.length) {
        opening.fromTo(
          footers,
          { opacity: 0.2, y: 18 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          mobile ? 1 : 1.18,
        );
      }

      // Ambient motion keeps the hero alive after the entrance has completed.
      if (orb && !mobile) {
        gsap.to(orb, {
          y: -13,
          duration: 4.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      }
      if (rings.length && !mobile) {
        gsap.to(rings[0], { rotate: 360, duration: 42, ease: 'none', repeat: -1 });
        if (rings[1]) gsap.to(rings[1], { rotate: -360, duration: 58, ease: 'none', repeat: -1 });
      }
      if (hero) {
        const glows = select<HTMLElement>('.hero-glow', hero);
        glows.forEach((glow, index) => {
          gsap.to(glow, {
            x: index % 2 ? -18 : 20,
            y: index % 2 ? 15 : -13,
            scale: 1.12,
            duration: 6 + index * 1.2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        });
      }

      return { hero, titleLines, orb, portrait, intro, opening };
    };

    const makeDesktopStory = () => {
      installPinnedScenes(false);
      const entrance = animateHeroEntrance(false);
      if (!entrance) return;
      const { hero, titleLines, orb, portrait, intro } = entrance;

      // The opening scene transforms with the scroll, but never locks the page.
      const heroScroll = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      heroScroll
        .to(titleLines, { yPercent: -22, scale: 0.88, opacity: 0.42, stagger: 0.015, ease: 'none' }, 0)
        .to(orb, { xPercent: 13, yPercent: 17, scale: 1.17, rotate: 18, opacity: 0.58, ease: 'none' }, 0)
        .to(portrait, { yPercent: 11, scale: 1.1, ease: 'none' }, 0)
        .to(intro, { y: -28, opacity: 0.32, ease: 'none' }, 0);

      const expertise = element.querySelector<HTMLElement>('.expertise-section');
      if (expertise) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: expertise, start: 'top 82%', end: 'bottom 20%', scrub: 0.75, invalidateOnRefresh: true },
        });
        const rows = select<HTMLElement>('.expertise-row', expertise);
        tl.fromTo(select('.section-heading', expertise), { x: -120, opacity: 0.32 }, { x: 0, opacity: 1, ease: 'none', duration: 0.9 }, 0)
          .fromTo(rows, {
            x: (index) => index % 2 ? 125 : -125,
            y: 30,
            rotate: (index) => index % 2 ? 2 : -2,
            opacity: 0.32,
          }, {
            x: 0, y: 0, rotate: 0, opacity: 1, stagger: 0.15, ease: 'none', duration: 1.02,
          }, 0.12)
          .fromTo(select('.expertise-icon', expertise), { rotate: -55, scale: 0.62 }, { rotate: 0, scale: 1, stagger: 0.12, ease: 'none', duration: 0.9 }, 0.2);
      }

      const journey = element.querySelector<HTMLElement>('.journey-section');
      if (journey) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: journey, start: 'top 82%', end: 'bottom 20%', scrub: 0.75, invalidateOnRefresh: true },
        });
        tl.fromTo(select('.journey-intro', journey), { x: -130, opacity: 0.32, rotateY: -9 }, { x: 0, opacity: 1, rotateY: 0, ease: 'none', duration: 0.95 }, 0)
          .fromTo(select('.journey-item', journey), {
            x: (index) => index % 2 ? 128 : -128,
            y: 56,
            scale: 0.9,
            opacity: 0.3,
          }, {
            x: 0, y: 0, scale: 1, opacity: 1, stagger: 0.17, ease: 'none', duration: 1.05,
          }, 0.12);
      }

      const closing = element.querySelector<HTMLElement>('.home-contact');
      if (closing) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: closing, start: 'top 82%', end: 'bottom 20%', scrub: 0.75, invalidateOnRefresh: true },
        });
        tl.fromTo(select('.home-contact .eyebrow', closing), { x: -90, opacity: 0.35 }, { x: 0, opacity: 1, ease: 'none', duration: 0.9 }, 0)
          .fromTo(select('.home-contact h2', closing), { x: -140, y: 42, opacity: 0.3, filter: 'blur(5px)' }, { x: 0, y: 0, opacity: 1, filter: 'blur(0px)', ease: 'none', duration: 1.04 }, 0.08)
          .fromTo(select('.home-contact-bottom', closing), { x: 110, y: 24, opacity: 0.32 }, { x: 0, y: 0, opacity: 1, ease: 'none', duration: 0.94 }, 0.34)
          .fromTo(select('.contact-grid-art', closing), { x: 160, scale: 0.62, rotate: -40, opacity: 0.2 }, { x: 0, scale: 1, rotate: 0, opacity: 1, ease: 'none', duration: 1.02 }, 0.12);
      }

      // Reveal editorial content while the sections remain in normal document flow.
      const revealInFlow = (target: HTMLElement, index = 0) => {
        gsap.fromTo(target,
          { y: 24, x: index % 2 ? 12 : -12, opacity: 0.25 },
          {
            y: 0, x: 0, opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: target,
              start: 'top 88%',
              end: 'top 64%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          },
        );
      };
      const revealFlowGroup = (selector: string, scope: ParentNode) =>
        select<HTMLElement>(selector, scope).forEach((target, index) => revealInFlow(target, index));

      const expertise = element.querySelector<HTMLElement>('.expertise-section');
      if (expertise) revealFlowGroup('.section-heading > *, .expertise-more, .expertise-row', expertise);
      const journey = element.querySelector<HTMLElement>('.journey-section');
      if (journey) revealFlowGroup('.section-heading > *, .journey-intro > .text-link, .journey-item', journey);
      const closing = element.querySelector<HTMLElement>('.home-contact');
      if (closing) revealFlowGroup('.eyebrow, h2, .home-contact-bottom, .contact-grid-art', closing);

      // Pointer depth: a gentle parallax follows the cursor without affecting scroll.
      const pointerTarget = hero.querySelector<HTMLElement>('.hero-orb-wrap');
      const pointerListener = (event: PointerEvent) => {
        if (!pointerTarget) return;
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        const y = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        gsap.to(pointerTarget, { rotateY: x * 8, rotateX: -y * 6, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
      };
      hero.addEventListener('pointermove', pointerListener, { passive: true });
      const removePointer = () => hero.removeEventListener('pointermove', pointerListener);

      // Project tiles tilt independently on precise pointers, and settle on exit.
      const cardCleanup: Array<() => void> = [];
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        select<HTMLElement>('.project-grid--home .project-card').forEach((card) => {
          const move = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            const px = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
            const py = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
            gsap.to(card, {
              rotateX: -py * 3.2,
              rotateY: px * 3.2,
              transformPerspective: 1100,
              transformOrigin: 'center center',
              duration: 0.42,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          };
          const reset = () => gsap.to(card, {
            rotateX: 0, rotateY: 0, duration: 0.65, ease: 'elastic.out(1,0.55)', overwrite: 'auto',
          });
          card.addEventListener('pointermove', move, { passive: true });
          card.addEventListener('pointerleave', reset);
          cardCleanup.push(() => {
            card.removeEventListener('pointermove', move);
            card.removeEventListener('pointerleave', reset);
          });
        });
      }

      return () => {
        removePointer();
        cardCleanup.forEach((cleanup) => cleanup());
      };
    };

    const makeResponsiveStory = (smallScreen: boolean) => {
      installPinnedScenes(true);
      const entrance = animateHeroEntrance(smallScreen);
      if (!entrance) return;

      const reveal = (target: HTMLElement, index = 0) => {
        gsap.fromTo(target,
          { y: 25, x: index % 2 ? 12 : -12, scale: 0.986, opacity: 0.28 },
          {
            y: 0, x: 0, scale: 1, opacity: 1,
            duration: smallScreen ? 0.58 : 0.68,
            ease: 'power3.out', overwrite: 'auto',
            scrollTrigger: {
              trigger: target, start: 'top 88%', end: 'top 66%',
              toggleActions: 'play none none reverse', invalidateOnRefresh: true,
            },
          },
        );
      };
      const revealAll = (selector: string, scope: ParentNode) =>
        select<HTMLElement>(selector, scope).forEach((target, index) => reveal(target, index));

      const manifesto = element.querySelector<HTMLElement>('.manifesto-section');
      if (manifesto) revealAll('.manifesto-left > .eyebrow, .manifesto-orbit, .manifesto-title, .manifesto-copy, .focus-item', manifesto);

      const works = element.querySelector<HTMLElement>('.works-section');
      if (works) {
        const heading = works.querySelector<HTMLElement>('.section-heading');
        const rail = works.querySelector<HTMLElement>('.works-rail-viewport');
        const track = works.querySelector<HTMLElement>('.project-grid--home');
        const cards = track ? select<HTMLElement>('.project-card', track) : [];
        const horizontalGallery = window.matchMedia('(max-width: 760px)').matches;

        if (heading) reveal(heading);
        if (rail && track && cards.length && horizontalGallery) {
          const travel = () => Math.max(0, track.scrollWidth - rail.clientWidth);
          const gallery = gsap.to(track, {
            x: () => -travel(),
            ease: 'none',
            scrollTrigger: {
              trigger: works,
              start: 'top top',
              end: () => '+=' + Math.max(rail.clientWidth, travel()),
              pin: true,
              pinSpacing: true,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefreshInit: () => gsap.set(track, { x: 0 }),
            },
          });
          cards.forEach((card, index) => {
            gsap.fromTo(card,
              { scale: 0.97, rotateY: index % 2 ? 3 : -3, opacity: 0.9 },
              {
                scale: 1, rotateY: 0, opacity: 1, ease: 'none',
                scrollTrigger: {
                  trigger: card, containerAnimation: gallery,
                  start: 'left 92%', end: 'center 52%', scrub: 0.25,
                },
              },
            );
          });
          const progress = works.querySelector<HTMLElement>('.scene-progress span');
          if (progress) {
            gsap.fromTo(progress, { scaleX: 0 }, {
              scaleX: 1, ease: 'none',
              scrollTrigger: {
                trigger: works, start: 'top top',
                end: () => '+=' + Math.max(rail.clientWidth, travel()),
                scrub: 0.25, invalidateOnRefresh: true,
              },
            });
          }
        } else {
          revealAll('.project-card, .section-footer-link', works);
        }
      }
      const expertise = element.querySelector<HTMLElement>('.expertise-section');
      if (expertise) revealAll('.section-heading > *, .expertise-more, .expertise-row', expertise);
      const journey = element.querySelector<HTMLElement>('.journey-section');
      if (journey) revealAll('.section-heading > *, .journey-intro > .text-link, .journey-item', journey);
      const closing = element.querySelector<HTMLElement>('.home-contact');
      if (closing) revealAll('.eyebrow, h2, .home-contact-bottom, .contact-grid-art', closing);

      const hero = entrance.hero, orb = entrance.orb, portrait = entrance.portrait, intro = entrance.intro;
      if (hero) {
        gsap.timeline({
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true },
        })
          .to(orb, { yPercent: 12, scale: 1.08, rotate: 10, opacity: 0.16, ease: 'none' }, 0)
          .to(portrait, { yPercent: 9, scale: 1.08, ease: 'none' }, 0)
          .to(intro, { y: -18, opacity: 0.5, ease: 'none' }, 0);
      }
      if (orb && smallScreen) gsap.to(orb, { y: -5, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true });
      return undefined;
    };
    media.add('(min-width: 1024px)', makeDesktopStory);
    media.add('(max-width: 1023px)', () => makeResponsiveStory(window.matchMedia('(max-width: 760px)').matches));

    return () => media.revert();
  }, []);

  return (
    <main id="main-content" ref={root} className="home-page">
      <section className="hero-stage cinematic-scene" id="top" data-scene="hero">
        <div className="scene-progress" aria-hidden="true"><span /></div>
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
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container manifesto-grid">
          <div className="manifesto-left"><p className="eyebrow"><span className="eyebrow-dot"/>{t.home.manifestoLabel}</p><div className="manifesto-orbit" data-parallax><span>FG</span><img src="/images/profile/franck.webp" alt="Portrait de Franck GUEKEU" loading="lazy" decoding="async"/><i/><b/><small>BUILD WITH INTENTION</small></div></div>
          <div className="manifesto-right"><h2 className="manifesto-title">{t.home.manifestoTitle}</h2><p className="manifesto-copy">{t.home.manifestoText}</p><div className="focus-list">{t.home.focus.map((item, index) => <div className="focus-item" key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={16}/></div>)}</div></div>
        </div>
      </section>

      <section className="works-section section-pad cinematic-scene" data-scene="works">
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container"><SectionHeading reveal={false} eyebrow={t.home.worksLabel} title={t.home.worksTitle} text={t.home.worksText}/>
          <div className="works-rail-viewport"><div className="project-grid project-grid--home">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.slug}/>)}</div></div>
          <div className="works-progress"><span/></div><div className="section-footer-link"><Link to="/projects" className="text-link">{t.common.allProjects}<ArrowUpRight size={17}/></Link><span className="mono-note">08 PROJECTS / AND COUNTING</span></div>
        </div>
      </section>

      <section className="expertise-section section-pad cinematic-scene" data-scene="expertise">
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container expertise-home-grid"><div><SectionHeading reveal={false} eyebrow={t.home.expertiseLabel} title={t.home.expertiseTitle}/><Link to="/expertise" className="text-link expertise-more">{t.nav.expertise}<ArrowUpRight size={17}/></Link></div>
          <div className="expertise-list">{t.home.expertise.map((item, index) => {
            const icons = [<Braces size={20}/>, <Cpu size={20}/>, <Workflow size={20}/>, <Layers3 size={20}/>];
            return <article className="expertise-row" key={item.title}><span className="expertise-icon">{icons[index]}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="expertise-number">0{index + 1}</span></article>;
          })}</div>
          <div className="home-ticker"><TechStamp/></div>
        </div>
      </section>

      <section className="journey-section section-pad cinematic-scene" data-scene="journey">
        <div className="scene-progress" aria-hidden="true"><span /></div>
        <div className="container journey-grid"><div className="journey-intro"><SectionHeading reveal={false} eyebrow={t.home.journeyLabel} title={t.home.journeyTitle} text={t.home.journeyText}/><Link to="/about" className="text-link">{t.nav.about}<ArrowUpRight size={17}/></Link></div><div className="journey-timeline">{t.home.journeySteps.map((step) => <article className="journey-item" key={step.year}><span className="journey-dot"/><span className="journey-year">{step.year}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></div>
      </section>

      <section className="home-contact section-pad cinematic-scene" data-scene="contact"><div className="scene-progress" aria-hidden="true"><span /></div><div className="container home-contact-inner"><div className="contact-grid-art"><span/><span/><span/></div><p className="eyebrow"><span className="eyebrow-dot"/>{t.home.contactLabel}</p><h2>{t.home.contactTitle}</h2><div className="home-contact-bottom"><p>{t.home.contactText}</p><Link to="/contact" className="round-cta"><span>{t.home.contactCta}</span><ArrowUpRight size={23}/></Link></div></div></section>
    </main>
  );
}
