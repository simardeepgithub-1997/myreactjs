import { Check } from 'lucide-react';
import { ENGINEERING_STRENGTHS } from '../../data/portfolioData';
import './EngineeringStrengths.css';

const EngineeringStrengths = () => {
  return (
    <section
      className="strengths section"
      id="strengths"
      data-ambient="rgba(124, 107, 255, 0.16)"
      data-ambient-secondary="rgba(34, 211, 238, 0.14)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>Core Competencies</span>
          </div>
          <h2 className="section-title">
            Engineering <span className="section-title-serif">Strengths</span>
          </h2>
        </div>
      </div>

      <ul className="strengths-grid" data-animate="stagger-group">
        {ENGINEERING_STRENGTHS.map((item, idx) => (
          <li key={item} className="strength-item" data-animate="stagger-item">
            <span className="strength-num">0{idx + 1}</span>
            <span className="strength-text">{item}</span>
            <Check size={16} className="strength-check" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default EngineeringStrengths;
