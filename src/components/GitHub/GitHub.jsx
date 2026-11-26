import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon } from '../Icons';
import { PROFILE } from '../../data/portfolioData';
import './GitHub.css';

const GitHub = () => {
  return (
    <section className="github-section section" id="github">
      <div className="github-card" data-animate="reveal">
        <div className="github-card-left">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>Open Source &amp; Repositories</span>
          </div>
          <h2 className="section-title">
            Explore Code <span className="section-title-serif">on</span> GitHub
          </h2>
          <p>
            Browse production repositories spanning Next.js 16 logistics &amp; EdTech platforms,
            React 19 SaaS websites, Prisma schemas, and React Native Web3 builds.
          </p>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
        >
          <GitHubIcon size={18} />
          <span>github.com/{PROFILE.githubHandle}</span>
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
};

export default GitHub;
