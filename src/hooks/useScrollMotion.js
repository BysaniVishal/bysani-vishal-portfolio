import { useLayoutEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/** Inertial wheel scrolling plus smooth in-page links. Returns a cleanup function. */
function startSmoothScroll(root) {
  const lenis = new Lenis({ lerp: 0.12 });
  const tick = (time) => lenis.raf(time * 1000);

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href^="#"]:not(.skip-link)');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target) return;

    e.preventDefault();
    lenis.scrollTo(target);
    window.history.pushState(null, '', link.hash);
    // Match native anchors: keyboard focus continues from the section jumped to.
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  root.addEventListener('click', onClick);

  return () => {
    root.removeEventListener('click', onClick);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
}

/** Calls `move(x, y)` with the pointer's offset from each element's centre, from -1 to 1. */
function followPointer(elements, makeMove) {
  const cleanups = elements.map((el) => {
    const move = makeMove(el);
    const onMove = (e) => {
      const box = el.getBoundingClientRect();
      move(((e.clientX - box.left) / box.width - 0.5) * 2, ((e.clientY - box.top) / box.height - 0.5) * 2);
    };
    const onLeave = () => move(0, 0);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  });
  return () => cleanups.forEach((cleanup) => cleanup());
}

const magnet = (el) => {
  const options = { duration: 0.6, ease: 'power3.out' };
  const x = gsap.quickTo(el, 'x', options);
  const y = gsap.quickTo(el, 'y', options);
  return (px, py) => {
    x(px * 9);
    y(py * 7);
  };
};

const tilt = (el) => {
  gsap.set(el, { transformPerspective: 1100 });
  const options = { duration: 0.5, ease: 'power3.out' };
  const rotateX = gsap.quickTo(el, 'rotationX', options);
  const rotateY = gsap.quickTo(el, 'rotationY', options);
  return (px, py) => {
    rotateX(py * -2.5);
    rotateY(px * 2.5);
  };
};

function revealContent() {
  // Headings rise line by line from behind their own baseline.
  gsap.utils.toArray('.reveal-lines').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'line',
      autoSplit: true,
      aria: 'none',
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 115,
          duration: 1,
          stagger: 0.09,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'clamp(top 90%)', once: true },
        }),
    });
  });

  // Everything else fades up, staggered with whatever arrives alongside it.
  gsap.set('.rise', { opacity: 0, y: 32 });
  ScrollTrigger.batch('.rise', {
    start: 'clamp(top 93%)',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
      }),
  });

  gsap.utils.toArray('.case-cover').forEach((el) => {
    gsap.from(el, {
      y: 0,
      duration: 1.3,
      ease: 'power3.inOut',
      scrollTrigger: { trigger: el.parentElement, start: 'clamp(top 78%)', once: true },
    });
  });

  gsap.from('.timeline-line', {
    scaleY: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 60%', scrub: true },
  });
  gsap.utils.toArray('.timeline-dot').forEach((el) => {
    gsap.from(el, {
      scale: 0,
      duration: 0.6,
      ease: 'back.out(2.5)',
      scrollTrigger: { trigger: el.parentElement, start: 'top 72%', once: true },
    });
  });

  gsap.to('.type-strip-track', {
    xPercent: -45,
    ease: 'none',
    scrollTrigger: { trigger: '.type-strip', start: 'top bottom', end: 'bottom top', scrub: true },
  });
}

function playHeroIntro() {
  const delay = document.querySelector('.loader') ? 1.05 : 0.1;
  gsap
    .timeline({ delay, defaults: { ease: 'power4.out' } })
    .from('.hero-word > span', { yPercent: 118, duration: 1.1, stagger: 0.1 })
    .from('.hero-hi', { opacity: 0, y: 20, duration: 0.8 }, 0.15)
    .from('.hero-intro > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.3);
}

/**
 * All scroll-linked motion for the page. Only transform and opacity are animated.
 *  - hover-capable devices: Lenis, parallax depth, magnetic buttons
 *  - touch devices: native scrolling with the same reveals
 *  - reduced motion: static page (the progress bar still tracks scroll)
 */
export default function useScrollMotion(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    const mm = gsap.matchMedia(root);

    mm.add('all', () => {
      gsap.fromTo(
        '.scroll-progress',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } }
      );
    });

    mm.add(MOTION_OK, () => {
      playHeroIntro();
      revealContent();
    });

    mm.add(`(hover: hover) and ${MOTION_OK}`, () => {
      const cleanups = [
        startSmoothScroll(root),
        followPointer(gsap.utils.toArray('.magnetic'), magnet),
        followPointer(gsap.utils.toArray('.case-shot'), tilt),
      ];

      // The copy sinks back while the portrait lifts, so the hero has depth.
      const leaveHero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-content', { y: 140, scale: 0.92, ease: 'none', scrollTrigger: leaveHero });
      gsap.to('.hero-portrait', { y: -70, ease: 'none', scrollTrigger: { ...leaveHero } });

      // The opening statement inks in as it is read.
      SplitText.create('.reveal-words', {
        type: 'words',
        autoSplit: true,
        aria: 'none',
        onSplit: (self) =>
          gsap.from(self.words, {
            opacity: 0.2,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: self.elements[0], start: 'top 85%', end: 'bottom 60%', scrub: true },
          }),
      });

      // Screenshots tip upright as they rise into view.
      gsap.utils.toArray('.case-media').forEach((el) => {
        gsap.from(el, {
          y: 70,
          scale: 0.93,
          rotationX: 9,
          transformPerspective: 1300,
          transformOrigin: '50% 100%',
          ease: 'power1.out',
          scrollTrigger: { trigger: el, start: 'clamp(top bottom)', end: 'clamp(top 45%)', scrub: true },
        });
      });

      return () => cleanups.forEach((cleanup) => cleanup());
    });

    // The page renders after the browser has looked for the #section in the URL.
    // Reloads and back/forward are left alone so their scroll position is restored.
    const openHashTarget = () => {
      const [navigation] = performance.getEntriesByType('navigation');
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && navigation?.type === 'navigate') target.scrollIntoView({ behavior: 'instant' });
    };
    if (document.readyState === 'complete') openHashTarget();
    else window.addEventListener('load', openHashTarget, { once: true });

    return () => {
      window.removeEventListener('load', openHashTarget);
      mm.revert();
    };
  }, [rootRef]);
}
