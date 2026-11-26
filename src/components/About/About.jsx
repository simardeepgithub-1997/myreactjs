import './About.css';

const About = () => {
  return (
    <section
      className="about section"
      id="about"
      data-ambient="rgba(124, 107, 255, 0.18)"
      data-ambient-secondary="rgba(34, 211, 238, 0.14)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>00 / Profile Evolution</span>
          </div>
          <h2 className="section-title">
            From Mobile <span className="section-title-serif">to</span> Full-Stack Systems
          </h2>
        </div>
      </div>

      <div className="about-grid" data-animate="reveal">
        <div className="about-lead-card">
          <span className="about-quote-mark" aria-hidden="true">“</span>
          <p className="about-lead-text">
            I started by architecting <strong>React Native &amp; Web3 mobile apps</strong> shipped to
            Google Play—and expanded into <strong>Next.js 16, TypeScript, PostgreSQL, Prisma, and
            interactive web platforms</strong> built for real business operations.
          </p>
          <div className="about-pill-row">
            <span>Next.js 16 + TypeScript</span>
            <span>PostgreSQL + Prisma</span>
            <span>React Native + Web3</span>
          </div>
        </div>

        <div className="about-content">
          <p>
            With <strong>6.5+ years</strong> of production engineering experience, I now deliver
            end-to-end across both <strong>cross-platform mobile</strong> and{' '}
            <strong>full-stack web</strong>. Recent work includes UK fleet &amp; driver compliance
            portals with <strong>AES-256 PII encryption</strong> and <strong>DVLA API</strong>{' '}
            checks, commercial freight telemetry platforms, and an interactive{' '}
            <strong>Web Audio</strong> Gurbani Santhia read-along engine.
          </p>
          <p>
            On the mobile and blockchain side, I have built and shipped 5 production fintech and
            multi-chain wallet applications on Google Play, handling native Android/iOS modules,
            cross-chain swaps, and chat-initiated crypto transactions.
          </p>
          <p>
            I pair this with <strong>AI-accelerated workflows</strong> using{' '}
            <strong>Cursor AI</strong> and <strong>Antigravity</strong> for rapid scaffolding and
            iteration—while keeping architecture, database design, security, and 60fps UI polish
            strictly under disciplined engineering control.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
