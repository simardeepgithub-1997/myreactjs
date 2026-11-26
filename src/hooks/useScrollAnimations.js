import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Sets up Lenis smooth scroll synchronized with GSAP ScrollTrigger,
 * resilient IntersectionObserver reveals (never stuck at opacity: 0 on mobile),
 * scroll progress bar, ambient color shifts, horizontal watermarks, and parallax.
 */
export function useScrollAnimations(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealEls = Array.from(root.querySelectorAll('[data-animate="reveal"]'));
    const staggerGroups = Array.from(root.querySelectorAll('[data-animate="stagger-group"]'));

    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      staggerGroups.forEach((group) => {
        group.querySelectorAll('[data-animate="stagger-item"]').forEach((item) => {
          item.classList.add('is-revealed');
        });
      });
      return undefined;
    }

    // Native IntersectionObserver ensures elements on mobile never get stuck at opacity: 0
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          if (target.getAttribute('data-animate') === 'stagger-group') {
            target.querySelectorAll('[data-animate="stagger-item"]').forEach((item, idx) => {
              item.style.transitionDelay = `${Math.min(idx * 55, 330)}ms`;
              item.classList.add('is-revealed');
            });
          } else {
            target.classList.add('is-revealed');
          }
          revealObserver.unobserve(target);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
    );

    revealEls.forEach((el) => {
      el.classList.add('anim-reveal-ready');
      revealObserver.observe(el);
    });

    staggerGroups.forEach((group) => {
      group.querySelectorAll('[data-animate="stagger-item"]').forEach((item) => {
        item.classList.add('anim-reveal-ready');
      });
      revealObserver.observe(group);
    });

    const isTouchDevice =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 900);

    let lenis = null;
    let tick = null;

    if (!isTouchDevice) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);

      tick = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const progressEl = document.querySelector('.scroll-progress-bar');
      if (progressEl) {
        gsap.to(progressEl, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        });
      }

      gsap.utils.toArray('[data-marquee-scrub]').forEach((el) => {
        const dir = el.getAttribute('data-marquee-scrub') === 'right' ? 1 : -1;
        gsap.fromTo(
          el,
          { xPercent: dir * -8 },
          {
            xPercent: dir * 12,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      if (!isTouchDevice) {
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const speed = parseFloat(el.getAttribute('data-parallax') || '30');
          gsap.fromTo(
            el,
            { y: speed },
            {
              y: -speed,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        });
      }

      gsap.utils.toArray('[data-ambient]').forEach((section) => {
        const color = section.getAttribute('data-ambient');
        const secondary = section.getAttribute('data-ambient-secondary');
        ScrollTrigger.create({
          trigger: section,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            if (color) document.documentElement.style.setProperty('--ambient-color', color);
            if (secondary) document.documentElement.style.setProperty('--ambient-secondary', secondary);
          },
          onEnterBack: () => {
            if (color) document.documentElement.style.setProperty('--ambient-color', color);
            if (secondary) document.documentElement.style.setProperty('--ambient-secondary', secondary);
          },
        });
      });
    }, rootRef);

    const refreshTriggers = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshTriggers);
    document.fonts?.ready?.then(refreshTriggers);

    window.__lenisScrollTo = (target) => {
      if (lenis) {
        lenis.scrollTo(target, { offset: -72, duration: 1.05 });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return () => {
      delete window.__lenisScrollTo;
      window.removeEventListener('load', refreshTriggers);
      revealObserver.disconnect();
      ctx.revert();
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
    };
  }, [rootRef]);
}
