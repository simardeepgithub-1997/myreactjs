import { Cpu, Zap } from 'lucide-react';
import './AIWorkflow.css';

const AI_PILLARS = [
  'Rapid full-stack scaffolding across Next.js & Prisma',
  'Systematic refactoring & TypeScript type hardening',
  'Root-cause debugging & edge-case test generation',
  'Faster interactive UI & motion prototyping',
];

const AIWorkflow = () => {
  return (
    <section className="ai-workflow section" id="ai-workflow">
      <div className="ai-workflow-shell" data-animate="reveal">
        <div className="ai-workflow-left">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>AI-Accelerated Delivery</span>
          </div>
          <h2 className="section-title">
            Cursor AI <span className="section-title-serif">&amp;</span> Antigravity
          </h2>
          <p className="ai-workflow-lead">
            <strong>Architecture</strong>, <strong>security</strong>, <strong>performance</strong>,
            and <strong>production code quality</strong> remain under direct engineering control—AI
            multiplies velocity without compromising disciplined design.
          </p>
        </div>

        <div className="ai-workflow-right">
          <div className="ai-workflow-badge">
            <Cpu size={15} />
            <span>Human-Led · AI-Augmented</span>
          </div>
          <ul className="ai-list">
            {AI_PILLARS.map((item) => (
              <li key={item}>
                <Zap size={15} className="ai-list-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AIWorkflow;
