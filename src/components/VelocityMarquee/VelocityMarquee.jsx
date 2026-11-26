import { MARQUEE_GALLERY } from '../../data/portfolioData';
import './VelocityMarquee.css';

const TECH_RIBBON = [
  'NEXT.JS 16',
  'REACT 19',
  'TYPESCRIPT',
  'POSTGRESQL',
  'PRISMA ORM',
  'REACT NATIVE',
  'TAILWIND V4',
  'WEB3 WALLETS',
  'AES-256 PII',
  'GSAP MOTION',
  'VERCEL API',
  'WEB AUDIO',
];

const VelocityMarquee = () => {
  const rowA = [...MARQUEE_GALLERY, ...MARQUEE_GALLERY];
  const rowB = [...TECH_RIBBON, ...TECH_RIBBON];

  return (
    <section
      className="velocity-marquee-section"
      aria-label="Shipped screens and engineering capabilities marquee"
      data-ambient="rgba(251, 113, 133, 0.16)"
      data-ambient-secondary="rgba(124, 107, 255, 0.18)"
    >
      <div className="velocity-header">
        <span className="velocity-kicker">SHIPPED INTERFACES &amp; CORE STACK</span>
        <h2 className="velocity-title">
          MOBILE <span className="section-title-serif">&amp;</span> WEB IN MOTION
        </h2>
      </div>

      {/* Track 1: Visual Product Screens */}
      <div className="marquee-viewport">
        <div className="marquee-track marquee-track-left">
          {rowA.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="marquee-media-card">
              <img src={item.src} alt={item.title} loading="lazy" />
              <div className="marquee-media-caption">
                <span className="marquee-media-tag">{item.tag}</span>
                <span className="marquee-media-name">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Track 2: Kinetic Stack Typography Ribbon */}
      <div className="marquee-viewport marquee-ribbon-viewport">
        <div className="marquee-track marquee-track-right">
          {rowB.map((label, idx) => (
            <span key={`${label}-${idx}`} className="marquee-ribbon-item">
              <span className="marquee-ribbon-dot" aria-hidden="true">◆</span>
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VelocityMarquee;
