import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, MorphSVGPlugin, ScrambleTextPlugin);

/** The requested demos and healthcare illustrations, adapted to BIONEX. */
export function initMotion(app) {
  const media = gsap.matchMedia();
  const getHeaderHeight = () => app.querySelector('.header').getBoundingClientRect().height;
  const revealedText = new WeakSet();
  let destroyed = false;
  let introPlayed = false;

  document.fonts.ready.then(() => {
    if (destroyed) return;
    media.add({
      all: 'all',
      desktop: '(min-width: 801px)',
      finePointer: '(hover: hover) and (pointer: fine)',
      reduceMotion: '(prefers-reduced-motion: reduce)',
    }, context => {
      const { desktop, finePointer, reduceMotion } = context.conditions;
      const cleanups = [];
      const introSplits = [];
      const revealSplits = [];
      const gallery = app.querySelector('.bento-gallery');
      const galleryWrap = app.querySelector('.gallery-wrap');
      const galleryItems = [...gallery.querySelectorAll('.bento-item')];
      const scramble = app.querySelector('.scramble-experience');
      const scrambleWord = scramble.querySelector('.scramble-word');
      const scrambleButton = scramble.querySelector('.scramble-trigger');
      const connectedText = scrambleWord.textContent;
      const footer = app.querySelector('.footer');
      const footerPath = footer.querySelector('#footer-bounce');
      let galleryTimeline;
      let scrambleTween;
      let rebuildTimer;
      let refreshTimer;
      let currentWidth = innerWidth;
      let currentHeight = innerHeight;
      let active = true;
      app.dataset.motion = reduceMotion ? 'reduced' : 'full';

      if (reduceMotion) {
        app.querySelector('.hero').dataset.textReverted = 'true';
        scrambleButton.disabled = true;
        ScrollTrigger.refresh();
        return () => { scrambleButton.disabled = false; delete app.dataset.motion; };
      }

      // 1. Revert-after-animation: scale/flip each character into place, then
      // remove the split wrappers. The changing word remains its original node.
      if (!introPlayed && scrollY < innerHeight * .3) {
        const title = app.querySelector('#hero-title');
        app.querySelectorAll('.hero-reveal').forEach(element => {
          introSplits.push(SplitText.create(element, {
            type: 'words,chars', charsClass: 'intro-char', wordsClass: 'intro-word', aria: 'auto',
          }));
        });
        const chars = introSplits.flatMap(split => split.chars);
        gsap.set(title, { perspective: 700 });
        gsap.timeline({
          onComplete: () => {
            introSplits.forEach(split => split.revert());
            gsap.set(title, { clearProps: 'perspective' });
            app.querySelector('.hero').dataset.textReverted = 'true';
            document.dispatchEvent(new Event('bionex:introcomplete'));
          },
        })
          .from(chars, {
            duration: 1, autoAlpha: 0, scale: 0, y: 80, rotationX: 180,
            transformOrigin: '0% 50% -50px', ease: 'back.out(1.35)', stagger: .035,
          }, 0)
          .from(app.querySelector('.changing-word'), {
            duration: 1, autoAlpha: 0, scale: 0, y: 70, rotationX: 180,
            transformOrigin: '0% 50% -50px', ease: 'back.out(1.35)',
            clearProps: 'transform,opacity,visibility,transformOrigin',
          }, .72);
      } else {
        app.querySelector('.hero').dataset.textReverted = 'true';
      }
      introPlayed = true;

      // A quiet signal travels along the DNA ribbon. Pause it outside the hero,
      // when a menu is open, or when the document is hidden.
      const helixFlow = gsap.to(app.querySelectorAll('.hero-science .helix-flow'), {
        strokeDashoffset: '-=600', duration: 12, ease: 'none', repeat: -1, paused: true,
      });
      let helixVisible = true;
      const syncHelix = () => helixFlow.paused(!helixVisible || document.hidden || document.body.classList.contains('menu-open'));
      const helixTrigger = ScrollTrigger.create({
        trigger: app.querySelector('.hero'), start: 'top bottom', end: 'bottom top',
        onToggle: self => { helixVisible = self.isActive; syncHelix(); },
      });
      helixVisible = helixTrigger.isActive;
      syncHelix();
      document.addEventListener('visibilitychange', syncHelix);
      document.addEventListener('bionex:menu', syncHelix);
      cleanups.push(() => {
        document.removeEventListener('visibilitychange', syncHelix);
        document.removeEventListener('bionex:menu', syncHelix);
      });

      // 5. Magnetic calls to action: a stable hit area, reusable quickTo tweens,
      // overwrite:auto, and a restrained elastic return. Touch stays unchanged.
      if (desktop && finePointer) {
        const buttons = [...app.querySelectorAll('.header-cta, .hero-content > .button, .join-content > .button, .intelligence-features > .button, #contact-form > .button')];
        buttons.forEach(button => {
          const zone = document.createElement('span');
          zone.className = 'magnetic-zone';
          const label = document.createElement('span');
          label.className = 'magnetic-label';
          const textNodes = [...button.childNodes].filter(node => node.nodeType === Node.TEXT_NODE);
          button.before(zone);
          zone.append(button);
          if (textNodes.length) {
            textNodes[0].before(label);
            textNodes.forEach(node => label.append(node));
          }
          const xTo = gsap.quickTo(button, 'x', { duration: .6, ease: 'elastic.out(1,.5)', overwrite: 'auto' });
          const yTo = gsap.quickTo(button, 'y', { duration: .6, ease: 'elastic.out(1,.5)', overwrite: 'auto' });
          const labelX = gsap.quickTo(label, 'x', { duration: .4, ease: 'power2.out', overwrite: 'auto' });
          const labelY = gsap.quickTo(label, 'y', { duration: .4, ease: 'power2.out', overwrite: 'auto' });
          let bounds;
          const enter = () => { bounds = zone.getBoundingClientRect(); };
          const move = event => {
            if (event.pointerType === 'touch') return;
            if (!bounds) enter();
            const dx = event.clientX - bounds.left - bounds.width / 2;
            const dy = event.clientY - bounds.top - bounds.height / 2;
            xTo(gsap.utils.clamp(-14, 14, dx * .22));
            yTo(gsap.utils.clamp(-10, 10, dy * .3));
            labelX(gsap.utils.clamp(-4, 4, dx * .05));
            labelY(gsap.utils.clamp(-3, 3, dy * .07));
          };
          const leave = () => { xTo(0); yTo(0); labelX(0); labelY(0); bounds = undefined; };
          zone.addEventListener('pointerenter', enter);
          zone.addEventListener('pointermove', move, { passive: true });
          zone.addEventListener('pointerleave', leave);
          button.addEventListener('blur', leave);
          cleanups.push(() => {
            zone.removeEventListener('pointerenter', enter);
            zone.removeEventListener('pointermove', move);
            zone.removeEventListener('pointerleave', leave);
            button.removeEventListener('blur', leave);
            label.replaceWith(...label.childNodes);
            zone.replaceWith(button);
          });
        });
      }

      // 2. Scrubbed bento gallery. Read the expanded grid once; Flip animates
      // only transforms back and forth as native scrolling advances the timeline.
      context.add('buildGallery', () => {
        galleryTimeline?.scrollTrigger?.kill(true);
        galleryTimeline?.revert();
        gallery.classList.remove('bento-expanded');
        gsap.set(galleryItems, { clearProps: 'transform,width,height,position,top,left' });
        if (!desktop) {
          galleryTimeline = gsap.fromTo(galleryItems, {
            y: index => index % 2 ? 9 : -9,
          }, {
            y: index => index % 2 ? -9 : 9, ease: 'none',
            scrollTrigger: {
              id: 'bionex-bento-mobile', trigger: galleryWrap,
              start: 'top bottom', end: 'bottom top', scrub: .5,
            },
          });
          return;
        }
        gallery.classList.add('bento-expanded');
        const finalState = Flip.getState(galleryItems, { simple: true });
        gallery.classList.remove('bento-expanded');
        const flip = Flip.to(finalState, { duration: 1, scale: true, simple: true, ease: 'power1.inOut' });
        galleryTimeline = gsap.timeline({
          scrollTrigger: {
            id: 'bionex-bento', trigger: galleryWrap, start: () => `top ${getHeaderHeight()}px`,
            end: () => `+=${Math.round(innerHeight * 1.15)}`,
            scrub: .65, pin: galleryWrap, invalidateOnRefresh: true,
          },
        });
        galleryTimeline.add(flip, 0)
          .to(gallery.querySelectorAll('.bento-label'), { autoAlpha: 0, duration: .22 }, 0)
          .fromTo(app.querySelector('.gallery-focus-copy'), { autoAlpha: 0, y: 22 }, {
            autoAlpha: 1, y: 0, duration: .2, ease: 'power2.out',
          }, .74);
      });
      context.buildGallery();

      // Split editorial headings into words and supporting copy into lines.
      // Split only visible text, so closed accordions and filtered cards measure
      // correctly. Restore normal markup after each reveal for natural reflow.
      const textTargets = app.querySelectorAll(`
        .vision-intro > p, .story-chapter h2, .chapter-copy > p,
        .communities > h2, .communities > p,
        .ecosystem-heading > h2, .ecosystem-heading > p,
        .ecosystem-card > h3, .ecosystem-card > p,
        .intelligence-heading > h2, .intelligence-heading > p,
        .intelligence-features details > p,
        .join-content > h2, .join-content > p,
        .perspectives-heading > h2, .perspective-card > h3,
        .contact-heading > h2, .contact-heading > p,
        .footer-brand > p, .footer-mission > p
      `);
      context.add('revealText', element => {
        if (!active || revealedText.has(element)) return;
        const heading = element.matches('h2, h3, .vision-intro > p');
        element.dataset.textReveal = 'playing';
        revealSplits.push(SplitText.create(element, {
          type: heading ? 'words' : 'lines',
          wordsClass: 'text-reveal-word', linesClass: 'text-reveal-line',
          autoSplit: !heading, aria: 'auto',
          onSplit(self) {
            return gsap.from(heading ? self.words : self.lines, {
              y: heading ? 24 : 16, opacity: 0, duration: .7,
              stagger: heading ? .035 : .075, ease: 'power3.out',
              onComplete: () => {
                revealedText.add(element);
                element.dataset.textReveal = 'complete';
                self.revert();
              },
            });
          },
        }));
      });
      const textObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || !entry.boundingClientRect.height) return;
          textObserver.unobserve(entry.target);
          context.revealText(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
      textTargets.forEach(element => {
        if (!revealedText.has(element)) textObserver.observe(element);
      });
      cleanups.push(() => {
        textObserver.disconnect();
        revealSplits.forEach(split => split.revert());
        textTargets.forEach(element => {
          if (!revealedText.has(element)) delete element.dataset.textReveal;
        });
      });

      // The story now builds an actual care network instead of separating bubbles.
      gsap.fromTo(app.querySelectorAll('.care-connection'), {
        strokeDashoffset: 100, autoAlpha: .15,
      }, {
        strokeDashoffset: 0, autoAlpha: .85, duration: 1, stagger: .08, ease: 'none',
        scrollTrigger: {
          id: 'bionex-care-network', trigger: app.querySelector('[data-story="0"]'),
          start: 'top 65%', end: 'bottom 50%', scrub: .6,
        },
      });

      // 3. The requested ScrambleText reveal, once per interaction. The animated
      // text is hidden from assistive technology; the button keeps a stable name.
      const resetScramble = () => {
        scrambleTween?.kill();
        scrambleWord.textContent = connectedText;
        scramble.dataset.playing = 'false';
      };
      resetScramble();
      context.add('playScramble', () => {
        if (scrambleTween?.isActive() || document.hidden || document.body.classList.contains('menu-open')) return;
        scramble.dataset.playing = 'true';
        scrambleTween = gsap.to(scrambleWord, {
          duration: 1.35,
          scrambleText: {
            text: connectedText, chars: 'upperAndLowerCase',
            revealDelay: .2, speed: .45, tweenLength: false,
          },
          ease: 'power2.inOut', overwrite: 'auto',
          onComplete: resetScramble,
        });
      });
      const onScrambleVisibility = () => { if (document.hidden) resetScramble(); };
      const onMenu = event => { if (event.detail.open) resetScramble(); };
      // Touch browsers also emit pointerenter. Start touch playback on the click.
      const onScrambleEnter = event => { if (event.pointerType !== 'touch') context.playScramble(); };
      scrambleButton.addEventListener('pointerenter', onScrambleEnter);
      scrambleButton.addEventListener('focus', context.playScramble);
      scrambleButton.addEventListener('click', context.playScramble);
      document.addEventListener('visibilitychange', onScrambleVisibility);
      document.addEventListener('bionex:menu', onMenu);
      cleanups.push(() => {
        scrambleButton.removeEventListener('pointerenter', onScrambleEnter);
        scrambleButton.removeEventListener('focus', context.playScramble);
        scrambleButton.removeEventListener('click', context.playScramble);
        document.removeEventListener('visibilitychange', onScrambleVisibility);
        document.removeEventListener('bionex:menu', onMenu);
        resetScramble();
      });

      // 4. A velocity-aware MorphSVG spring along the top of the full footer.
      // The content stays on a stable surface while only the decorative edge moves.
      const flat = 'M0 0C240 0 480 0 720 0S1200 0 1440 0V600H0Z';
      footer.classList.add('has-bounce');
      context.add('bounceFooter', trigger => {
        const speed = Math.min(Math.abs(trigger.getVelocity()), 6000);
        const dip = desktop ? 95 + speed / 140 : 65 + speed / 240;
        const curved = `M0 0C240 0 480 ${dip} 720 ${dip}S1200 0 1440 0V600H0Z`;
        const variation = speed / 6000;
        gsap.fromTo(footerPath, { morphSVG: curved }, {
          duration: 1.8, morphSVG: flat,
          ease: `elastic.out(${1.05 + variation * .3}, ${.58 - variation * .13})`,
          overwrite: true,
        });
        footer.dataset.bounceCount = String(Number(footer.dataset.bounceCount || 0) + 1);
      });
      ScrollTrigger.create({
        id: 'bionex-footer-bounce', trigger: footer, start: 'top bottom',
        onEnter: context.bounceFooter,
        onLeaveBack: () => { gsap.killTweensOf(footerPath); footerPath.setAttribute('d', flat); },
      });

      context.add('rebuild', () => {
        if (!active) return;
        context.buildGallery();
        ScrollTrigger.refresh();
      });
      const onResize = () => {
        // Ignore mobile address-bar changes; rebuild geometry for real resizes.
        if (innerWidth === currentWidth && Math.abs(innerHeight - currentHeight) < 100) return;
        currentWidth = innerWidth; currentHeight = innerHeight;
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(context.rebuild, 220);
      };
      const onLayout = () => {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => { if (active) ScrollTrigger.refresh(); }, 140);
      };
      document.addEventListener('bionex:header', context.rebuild);
      window.addEventListener('resize', onResize);
      document.addEventListener('bionex:layout', onLayout);
      cleanups.push(() => {
        document.removeEventListener('bionex:header', context.rebuild);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('bionex:layout', onLayout);
      });
      ScrollTrigger.refresh();

      return () => {
        active = false;
        clearTimeout(rebuildTimer); clearTimeout(refreshTimer);
        cleanups.forEach(cleanup => cleanup());
        introSplits.forEach(split => split.revert());
        gallery.classList.remove('bento-expanded');
        footer.classList.remove('has-bounce');
        footerPath.setAttribute('d', flat);
        delete scramble.dataset.playing;
        delete app.dataset.motion;
      };
    }, app);
  });

  return () => {
    destroyed = true;
    media.revert();
  };
}
