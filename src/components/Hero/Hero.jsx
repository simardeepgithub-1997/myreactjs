import { useEffect, useState } from 'react';
import { ArrowDownRight, FileDown, Layers, Smartphone, Globe } from 'lucide-react';
import { GitHubIcon } from '../Icons';
import { PROFILE } from '../../data/portfolioData';
import './Hero.css';

const DISCIPLINES = [
  {
    key: 'fullstack',
    label: 'Full-Stack Web & SaaS',
    detail: 'Next.js 16 · React 19 · TypeScript · PostgreSQL · Prisma',
    accent: '#22d3ee',
    icon: Globe,
  },
  {
    key: 'mobile',
    label: 'React Native Mobile',
    detail: '6.5+ Yrs · iOS & Android · Native Modules · 60fps UI',
    accent: '#f59e0b',
    icon: Smartphone,
  },
  {
    key: 'web3',
    label: 'Web3 & Security Systems',
    detail: 'Multi-Chain Wallets · AES-256 PII · JWT · Cross-Chain Swaps',
    accent: '#a78bfa',
    icon: Layers,
  },
];

const Hero = () => {
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveDiscipline((prev) => (prev + 1) % DISCIPLINES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const current = DISCIPLINES[activeDiscipline];
  const progressRatio = (activeDiscipline + 1) / DISCIPLINES.length;
  const ringCircumference = 2 * Math.PI * 134;
  const ringOffset = ringCircumference * (1 - progressRatio);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.__lenisScrollTo) window.__lenisScrollTo(el);
      else el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="hero"
      id="hero"
      data-ambient="rgba(124, 107, 255, 0.22)"
      data-ambient-secondary="rgba(34, 211, 238, 0.14)"
    >
      {/* Full-bleed Studio Background Photo with Parallax */}
      <div className="hero-bg-media" aria-hidden="true">
        <img
          src="/hero-bg.jpg"
          alt=""
          className="hero-bg-photo"
          data-parallax="-22"
        />
        <div className="hero-bg-scrim" />
      </div>

      {/* Subtle kinetic background watermark */}
      <div className="hero-bg-word" data-marquee-scrub="left" aria-hidden="true">
        FULL-STACK · MOBILE · WEB3 · NEXT.JS · REACT NATIVE
      </div>

      <div className="hero-container">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-eyebrow">
            <span className="hero-pulse" aria-hidden="true" />
            <span>Amritsar, India · Building Globally</span>
            <span className="hero-eyebrow-sep">/</span>
            <span className="hero-eyebrow-mono">CV 2026</span>
          </div>

          <h1 className="hero-name">
            <span>Simardeep</span>{' '}
            <span className="hero-name-serif">Singh</span>
          </h1>

          <p className="hero-title">{PROFILE.role}</p>

          {/* Interactive Discipline Switcher */}
          <div className="hero-discipline-bar" role="tablist" aria-label="Core engineering disciplines">
            {DISCIPLINES.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeDiscipline;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`hero-discipline-pill ${isActive ? 'is-active' : ''}`}
                  style={{ '--pill-accent': item.accent }}
                  onClick={() => setActiveDiscipline(idx)}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hero-discipline-detail" style={{ '--pill-accent': current.accent }}>
            <span className="hero-discipline-index">0{activeDiscipline + 1}</span>
            <span>{current.detail}</span>
          </div>

          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollTo('spotlight')}
            >
              <span>Explore Work</span>
              <ArrowDownRight size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => window.print()}
            >
              <FileDown size={16} />
              <span>Print / Save CV</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Video-inspired Orbital SVG Ring + 3D Tilted Portrait Stage */}
        <div
          className="hero-stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-parallax="-18"
        >
          <div
            className="hero-orbital-frame"
            style={{
              transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            }}
          >
            <svg className="hero-orbital-svg" viewBox="0 0 300 300" aria-hidden="true">
              <circle
                cx="150"
                cy="150"
                r="134"
                className="hero-orbital-track"
              />
              <circle
                cx="150"
                cy="150"
                r="134"
                className="hero-orbital-progress"
                style={{
                  stroke: current.accent,
                  strokeDasharray: ringCircumference,
                  strokeDashoffset: ringOffset,
                }}
              />
            </svg>

            <div className="hero-photo-wrap">
              <img
                src={PROFILE.photo}
                alt="Simardeep Singh — Senior Full-Stack, Mobile & Web3 Engineer"
                className="hero-photo-img"
              />
            </div>

            <div className="hero-floating-tag hero-floating-top" data-parallax="14">
              <span className="hero-tag-mono">0{activeDiscipline + 1} / 0{DISCIPLINES.length}</span>
              <span className="hero-tag-label">{current.label}</span>
            </div>

            <div className="hero-floating-tag hero-floating-bottom" data-parallax="-14">
              <span className="hero-tag-dot" />
              <span>Next.js · React Native · Web3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Executive Metrics Strip */}
      <div className="hero-metrics" data-animate="stagger-group">
        {PROFILE.metrics.map((metric) => (
          <div key={metric.label} className="hero-metric-card" data-animate="stagger-item">
            <span className="hero-metric-value">{metric.value}</span>
            <span className="hero-metric-label">{metric.label}</span>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default Hero;
