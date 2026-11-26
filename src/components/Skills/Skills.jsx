import { SKILL_CATEGORIES } from '../../data/portfolioData';
import './Skills.css';

const Skills = () => {
  return (
    <section
      className="skills section"
      id="skills"
      data-ambient="rgba(124, 107, 255, 0.18)"
      data-ambient-secondary="rgba(245, 158, 11, 0.14)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>Technical Matrix</span>
          </div>
          <h2 className="section-title">
            Technologies <span className="section-title-serif">&amp;</span> Capabilities
          </h2>
        </div>
        <p className="section-subtitle">
          Updated across recent Next.js, PostgreSQL, React, Vercel, and React Native production
          builds.
        </p>
      </div>

      <div className="skills-matrix" data-animate="stagger-group">
        {SKILL_CATEGORIES.map((group) => (
          <article
            key={group.id}
            className="skill-cluster"
            style={{ '--cluster-accent': group.accent }}
            data-animate="stagger-item"
          >
            <div className="skill-cluster-head">
              <span className="skill-cluster-num">{group.number}</span>
              <div>
                <h3 className="skills-group-title">{group.title}</h3>
                <p className="skill-cluster-desc">{group.description}</p>
              </div>
            </div>

            <ul className="skill-cards">
              {group.items.map((name) => (
                <li key={name} className="skill-card">
                  <span className="skill-icon" aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Skills;
