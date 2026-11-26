import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARCHITECTURE_STAGES } from '../../data/portfolioData';
import './ArchitecturePipeline.css';

gsap.registerPlugin(ScrollTrigger);

const ArchitecturePipeline = () => {
  const [activeStage, setActiveStage] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isCompact, setIsCompact] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [isVisible, setIsVisible] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const runwayRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth <= 900);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Desktop: sticky scroll-runway progression
  useEffect(() => {
    const el = runwayRef.current;
    if (!el || isCompact) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 12%',
      end: 'bottom 88%',
      onUpdate: (self) => {
        setScrollProgress(self.progress);
        const nextIdx = Math.min(
          ARCHITECTURE_STAGES.length - 1,
          Math.floor(self.progress * ARCHITECTURE_STAGES.length)
        );
        setActiveStage((prev) => (prev === nextIdx ? prev : nextIdx));
      },
    });

    return () => trigger.kill();
  }, [isCompact]);

  // Mobile: step smoothly when visible, without any tall empty runway
  useEffect(() => {
    const el = runwayRef.current;
    if (!el || !isCompact) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isCompact]);

  useEffect(() => {
    if (!isCompact || !isVisible || userInteracted) return undefined;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % ARCHITECTURE_STAGES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isCompact, isVisible, userInteracted]);

  const handleSelectStage = (idx) => {
    setUserInteracted(true);
    setActiveStage(idx);
    const el = runwayRef.current;
    if (!el || isCompact) return;

    const rect = el.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top - window.innerHeight * 0.12;
    const totalScrollable = el.offsetHeight - window.innerHeight * 0.76;
    if (totalScrollable > 100) {
      const targetY = runwayTop + ((idx + 0.45) / ARCHITECTURE_STAGES.length) * totalScrollable;
      if (window.__lenisScrollTo) {
        window.__lenisScrollTo(targetY);
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  };

  const slotSize = 1 / ARCHITECTURE_STAGES.length;
  const slotProgress = isCompact
    ? 1
    : Math.min(1, Math.max(0, (scrollProgress - activeStage * slotSize) / slotSize));

  return (
    <section
      className="arch-section section"
      id="architecture"
      data-ambient="rgba(167, 139, 250, 0.2)"
      data-ambient-secondary="rgba(251, 113, 133, 0.14)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>3D Engineering Stack</span>
          </div>
          <h2 className="section-title">
            How Systems <span className="section-title-serif">Ship</span>
          </h2>
        </div>
        <p className="section-subtitle">
          {isCompact
            ? 'Tap any layer 01–04 to inspect how products move from architecture to production.'
            : 'Scroll smoothly through 01 to 04—watched layers peel away in 3D while the next card rises to the front.'}
        </p>
      </div>

      <div ref={runwayRef} className="arch-scroll-runway">
        <div className="arch-sticky-frame">
          <div className="arch-grid">
            {/* 3D Perspective Peel-Away Deck */}
            <div className="arch-deck-stage">
              <div className="arch-scroll-pill">
                <span>0{activeStage + 1} / 0{ARCHITECTURE_STAGES.length}</span>
                <span className="arch-scroll-bar-track" aria-hidden="true">
                  <span
                    className="arch-scroll-bar-fill"
                    style={{ width: `${Math.round(slotProgress * 100)}%` }}
                  />
                </span>
                <span>{ARCHITECTURE_STAGES[activeStage].step} Active</span>
              </div>

              <div className="arch-deck">
                {ARCHITECTURE_STAGES.map((stage, idx) => {
                  const offset = idx - activeStage;
                  const isActive = idx === activeStage;
                  const isPassed = offset < 0;

                  const xStep = isCompact ? 10 : 28;
                  const yStep = isCompact ? 12 : 34;
                  const zStep = isCompact ? 32 : 70;
                  const transformStyle = isPassed
                    ? isCompact
                      ? 'translate3d(-40px, -90px, 80px) rotateX(12deg) rotateY(-12deg) rotateZ(-6deg) scale(0.92)'
                      : 'translate3d(-130px, -170px, 140px) rotateX(18deg) rotateY(-22deg) rotateZ(-9deg) scale(0.92)'
                    : `translate3d(${offset * xStep}px, ${offset * yStep}px, ${-offset * zStep}px) rotateX(${isCompact ? 8 : 12}deg) rotateY(${isCompact ? -10 : -16}deg) scale(${isActive ? 1.03 : Math.max(0.84, 1 - offset * 0.06)})`;

                  const opacityValue = isPassed
                    ? 0
                    : isActive
                      ? 1
                      : Math.max(0.32, 0.86 - offset * 0.22);

                  return (
                    <button
                      key={stage.step}
                      type="button"
                      className={`arch-layer-card ${isActive ? 'is-active' : ''}`}
                      style={{
                        '--layer-color': stage.color,
                        zIndex: isPassed ? 20 + idx : ARCHITECTURE_STAGES.length - offset,
                        transform: transformStyle,
                        opacity: opacityValue,
                        pointerEvents: isPassed ? 'none' : 'auto',
                      }}
                      onClick={() => handleSelectStage(idx)}
                    >
                      <div className="arch-layer-top">
                        <span className="arch-layer-step">{stage.step}</span>
                        <span className="arch-layer-tag">{stage.tag}</span>
                      </div>
                      <h3 className="arch-layer-title">{stage.title}</h3>
                      <div className="arch-layer-bar" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Synchronized Detail Inspector */}
            <div className="arch-inspector">
              {ARCHITECTURE_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                const isDone = idx < activeStage;
                const itemProgress = isDone ? 1 : isActive ? slotProgress : 0;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    className={`arch-detail-item ${isActive ? 'is-active' : ''}`}
                    style={{ '--layer-color': stage.color }}
                    onClick={() => handleSelectStage(idx)}
                  >
                    <div className="arch-detail-head">
                      <span className="arch-detail-num">{stage.step}</span>
                      <div>
                        <h3 className="arch-detail-title">{stage.title}</h3>
                        <span className="arch-detail-tag">{stage.tag}</span>
                      </div>
                    </div>
                    <p className="arch-detail-desc">{stage.detail}</p>
                    <span
                      className="arch-detail-progress"
                      style={{ transform: `scaleX(${itemProgress})` }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitecturePipeline;
