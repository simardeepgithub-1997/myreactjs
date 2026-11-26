import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sets up Lenis smooth scroll synchronized with GSAP ScrollTrigger,
 * scroll progress bar, ambient color shifts per section,
 * horizontal scroll-scrubbed watermarks, parallax depth layers, and kinetic reveals.
 */
export function useScrollAnimations(rootRef) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !rootRef.current) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Top scroll progress bar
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

      // Kinetic reveal blocks
      gsap.utils.toArray('[data-animate="reveal"]').forEach((el) => {
        const delay = parseFloat(el.getAttribute('data-delay') || '0');
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Staggered card groups
      gsap.utils.toArray('[data-animate="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll('[data-animate="stagger-item"]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 28, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // Horizontal scroll-scrubbed watermark text (like the video's giant sliding background words)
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

      // Floating parallax depth layers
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

      // Ambient color shift across sections (like "After dark, Cavita turns velvet")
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

    // Expose lenis scroll helper for smooth anchor navigation
    window.__lenisScrollTo = (target) => {
      lenis.scrollTo(target, { offset: -72, duration: 1.1 });
    };

    return () => {
      delete window.__lenisScrollTo;
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [rootRef]);
}
