import { EXPERIENCE_TIMELINE } from '../../data/portfolioData';
import './Experience.css';

const Experience = () => {
  return (
    <section
      className="experience section"
      id="experience"
      data-ambient="rgba(245, 158, 11, 0.16)"
      data-ambient-secondary="rgba(124, 107, 255, 0.16)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>Career Trajectory</span>
          </div>
          <h2 className="section-title">
            Experience <span className="section-title-serif">Timeline</span>
          </h2>
        </div>
        <p className="section-subtitle">
          6.5+ years of shipping production apps—from mobile fintech &amp; Web3 wallets to
          enterprise Next.js &amp; PostgreSQL web platforms.
        </p>
      </div>

      <div className="timeline" data-animate="stagger-group">
        {EXPERIENCE_TIMELINE.map((item, idx) => (
          <article key={item.role} className="timeline-item" data-animate="stagger-item">
            <div className="timeline-rail">
              <span className="timeline-marker">0{idx + 1}</span>
            </div>
            <div className="timeline-content">
              <div className="timeline-meta">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-badge">{item.badge}</span>
              </div>
              <h3>{item.role}</h3>
              <p>{item.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
