import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion(app) {
  const controller = new AbortController();
  const { signal } = controller;
  const hero = app.querySelector('.hero');
  const media = gsap.matchMedia();
  const header = app.querySelector('.header');
  function updateHeader() {
    header.classList.toggle('scrolled', scrollY > 30);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true, signal });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let intro, refresh;
  function revealHero(first = false) {
    intro?.progress(1);
    if (reduced.matches || app.dataset.ambientPaused === 'true') return;
    const ease = 'power3.out';
    intro = gsap.timeline({ defaults: { ease, clearProps: 'opacity,transform' } });
    intro
      .from(hero.querySelector('.chapter'), { opacity: 0, y: 8, duration: 0.44 })
      .from(hero.querySelectorAll('.line>span'), { yPercent: 104, duration: 0.82, stagger: 0.078 }, 0.035)
      .from(hero.querySelector('.hero-description'), { opacity: 0, y: 16, duration: 0.6 }, 0.21);
    if (first) intro.from(hero.querySelector('.hero-actions'), { opacity: 0, y: 18, duration: 0.65 }, 0.34);
  }
  if (scrollY < innerHeight * 0.4) revealHero(true);

  let pageMotion;
  const seen = new WeakSet();
  function syncMotion() {
    pageMotion?.revert();
    if (app.dataset.ambientPaused === 'true' || reduced.matches) {
      intro?.progress(1);
      return;
    }
    pageMotion = gsap.context(() => {
      app.querySelectorAll('[data-reveal], .audience').forEach((element, index) => {
        if (seen.has(element)) return;
        ScrollTrigger.create({
          trigger: element,
          start: 'top 96%',
          once: true,
          onEnter: () => {
            seen.add(element);
            gsap.from(element, {
              y: 30,
              opacity: 0,
              duration: 0.76,
              ease: 'power3.out',
              clearProps: 'opacity,transform',
              delay: element.matches('.audience,article') ? (index % 3) * 0.045 : 0,
            });
          },
        });
      });
      const inset = matchMedia('(min-width:961px)').matches ? '22%' : '6%';
      gsap.fromTo(
        '.vision-stage',
        { '--inset': inset, '--corner': '20px' },
        {
          '--inset': '0%',
          '--corner': '0px',
          ease: 'none',
          scrollTrigger: { trigger: '.vision-stage', start: 'top 76%', end: 'top 18%', scrub: 0.5 },
        },
      );
      gsap.fromTo(
        '.vision-film video',
        { scale: 1.16, yPercent: -5 },
        {
          yPercent: 5,
          scale: 1.16,
          ease: 'none',
          scrollTrigger: { trigger: '.vision-film', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      );
      gsap.from('.research', {
        clipPath: 'inset(12% 5% 12% 5% round 80px)',
        duration: 1.25,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.research', start: 'top 92%', once: true },
      });
    }, app);
  }
  media.add(
    { all: 'all', reduce: '(prefers-reduced-motion: reduce)', wide: '(min-width:961px)' },
    syncMotion,
  );
  document.addEventListener('bionex:ambient', syncMotion, { signal });
  document.addEventListener(
    'bionex:layout',
    () => {
      clearTimeout(refresh);
      refresh = setTimeout(() => ScrollTrigger.refresh(), 120);
    },
    { signal },
  );
  return {
    slide() {
      revealHero();
    },
    dispose() {
      controller.abort();
      clearTimeout(refresh);
      intro?.kill();
      pageMotion?.revert();
      media.revert();
    },
  };
}
