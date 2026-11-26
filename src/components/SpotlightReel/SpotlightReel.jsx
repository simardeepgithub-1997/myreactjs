import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SPOTLIGHT_ITEMS } from '../../data/portfolioData';
import './SpotlightReel.css';

gsap.registerPlugin(ScrollTrigger);

const SpotlightReel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [isVisible, setIsVisible] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const runwayRef = useRef(null);
  const prevIndexRef = useRef(0);

  const updateActive = (nextIdx) => {
    if (nextIdx === prevIndexRef.current) return;
    setDirection(nextIdx > prevIndexRef.current ? 'next' : 'prev');
    prevIndexRef.current = nextIdx;
    setActiveIndex(nextIdx);
  };

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Desktop: sticky scroll-runway progression
  useEffect(() => {
    const el = runwayRef.current;
    if (!el || isMobile) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 12%',
      end: 'bottom 88%',
      onUpdate: (self) => {
        setScrollProgress(self.progress);
        const nextIdx = Math.min(
          SPOTLIGHT_ITEMS.length - 1,
          Math.floor(self.progress * SPOTLIGHT_ITEMS.length)
        );
        updateActive(nextIdx);
      },
    });

    return () => trigger.kill();
  }, [isMobile]);

  // Mobile: track visibility so cards auto-cycle gently when in view without any tall empty runway
  useEffect(() => {
    const el = runwayRef.current;
    if (!el || !isMobile) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile]);

  useEffect(() => {
    const shouldAuto = autoPlay || (isMobile && isVisible);
    if (!shouldAuto) return undefined;
    const timer = window.setInterval(() => {
      const next = (prevIndexRef.current + 1) % SPOTLIGHT_ITEMS.length;
      updateActive(next);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoPlay, isMobile, isVisible]);

  const item = SPOTLIGHT_ITEMS[activeIndex];
  const circumference = 2 * Math.PI * 108;
  const dashOffset = circumference * (1 - (activeIndex + 1) / SPOTLIGHT_ITEMS.length);

  const selectProject = (idx) => {
    setAutoPlay(false);
    updateActive(idx);
    const el = runwayRef.current;
    if (!el || isMobile) return;

    const rect = el.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top - window.innerHeight * 0.12;
    const totalScrollable = el.offsetHeight - window.innerHeight * 0.76;
    if (totalScrollable > 100) {
      const targetY = runwayTop + ((idx + 0.45) / SPOTLIGHT_ITEMS.length) * totalScrollable;
      if (window.__lenisScrollTo) {
        window.__lenisScrollTo(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  };

  const handlePrev = () => {
    selectProject((activeIndex - 1 + SPOTLIGHT_ITEMS.length) % SPOTLIGHT_ITEMS.length);
  };

  const handleNext = () => {
    selectProject((activeIndex + 1) % SPOTLIGHT_ITEMS.length);
  };

  const handleMouseMove = (event) => {
    if (isMobile) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const slotSize = 1 / SPOTLIGHT_ITEMS.length;
  const slotProgress = isMobile
    ? 1
    : Math.min(1, Math.max(0, (scrollProgress - activeIndex * slotSize) / slotSize));

  return (
    <section
      className="spotlight-section section"
      id="spotlight"
      data-ambient="rgba(34, 211, 238, 0.2)"
      data-ambient-secondary="rgba(245, 158, 11, 0.14)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>Interactive Spotlight</span>
          </div>
          <h2 className="section-title">
            Selected <span className="section-title-serif">Flagship</span> Builds
          </h2>
        </div>
        <p className="section-subtitle">
          {isMobile
            ? 'Swipe or tap 01–05 to inspect each flagship full-stack and Web3 build.'
            : 'Scroll smoothly through 01 to 05—each project holds in place while you read, then flips cleanly to the next build.'}
        </p>
      </div>

      <div ref={runwayRef} className="spotlight-scroll-runway">
        <div className="spotlight-sticky-frame">
          <div
            className="spotlight-stage"
            style={{
              '--spot-accent': item.accent,
              '--spot-glow': item.accentGlow,
            }}
          >
            <div className="spotlight-watermark" data-marquee-scrub="right" aria-hidden="true">
              {item.watermark} · {item.watermark}
            </div>

            <div className="spotlight-nav" role="tablist" aria-label="Featured builds">
              {SPOTLIGHT_ITEMS.map((entry, idx) => {
                const isActive = idx === activeIndex;
                const isDone = idx < activeIndex;
                const fillWidth = isDone ? 100 : isActive ? Math.round(slotProgress * 100) : 0;
                return (
                  <button
                    key={entry.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`spotlight-nav-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => selectProject(idx)}
                  >
                    <span className="spotlight-nav-num">{entry.index}</span>
                    <span className="spotlight-nav-meta">
                      <span className="spotlight-nav-title">{entry.title}</span>
                      <span className="spotlight-nav-sub">{entry.category}</span>
                    </span>
                    <span
                      className="spotlight-nav-progress"
                      style={{ transform: `scaleX(${fillWidth / 100})` }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div
              className="spotlight-showcase"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            >
              <div
                className="spotlight-card"
                style={{
                  transform: isMobile
                    ? 'none'
                    : `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                }}
              >
                <div className="spotlight-card-top">
                  <div className="spotlight-ring-box" aria-hidden="true">
                    <svg viewBox="0 0 240 240" className="spotlight-ring-svg">
                      <circle cx="120" cy="120" r="108" className="spotlight-ring-track" />
                      <circle
                        cx="120"
                        cy="120"
                        r="108"
                        className="spotlight-ring-fill"
                        style={{
                          strokeDasharray: circumference,
                          strokeDashoffset: dashOffset,
                        }}
                      />
                    </svg>
                    <div className="spotlight-ring-center">
                      <span key={item.index} className="spotlight-ring-index">
                        {item.index}
                      </span>
                      <span className="spotlight-ring-total">/ 0{SPOTLIGHT_ITEMS.length}</span>
                    </div>
                  </div>

                  <div
                    key={`head-${item.index}`}
                    className={`spotlight-card-heading spotlight-anim-${direction}`}
                  >
                    <span className="spotlight-badge">{item.category}</span>
                    <h3 className="spotlight-title">{item.title}</h3>
                    <p className="spotlight-subtitle">{item.subtitle}</p>
                  </div>
                </div>

                <div
                  key={`body-${item.index}`}
                  className={`spotlight-body-swap spotlight-anim-${direction}`}
                >
                  <ul className="spotlight-highlights">
                    {item.highlights.map((line) => (
                      <li key={line}>
                        <CheckCircle2 size={16} className="spotlight-check" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="spotlight-stack">
                    {item.stack.map((tech) => (
                      <span key={tech} className="spotlight-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="spotlight-footer">
                  <a
                    href={item.repoUrl || item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spotlight-cta"
                  >
                    <span>{item.repoUrl ? 'Inspect Repository' : 'View on Play Store'}</span>
                    <ArrowUpRight size={16} />
                  </a>

                  <div className="spotlight-controls">
                    <button
                      type="button"
                      className="spotlight-ctrl-btn"
                      onClick={handlePrev}
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="spotlight-ctrl-btn"
                      onClick={() => setAutoPlay((v) => !v)}
                      aria-label={autoPlay ? 'Pause auto showcase' : 'Play auto showcase'}
                    >
                      {autoPlay ? <Pause size={14} /> : <Play size={14} />}
                    </button>
                    <button
                      type="button"
                      className="spotlight-ctrl-btn"
                      onClick={handleNext}
                      aria-label="Next project"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpotlightReel;
