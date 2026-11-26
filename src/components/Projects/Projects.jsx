import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Smartphone } from 'lucide-react';
import { MOBILE_PROJECTS, WEB_PROJECTS } from '../../data/portfolioData';
import './Projects.css';

const FILTERS = ['All', 'Full-Stack & SaaS', 'Web Platforms', 'Mobile & Web3'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (!previewImage) return undefined;

    const onEscape = (event) => {
      if (event.key === 'Escape') setPreviewImage(null);
    };

    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [previewImage]);

  const filteredWeb = WEB_PROJECTS.filter(
    (item) => activeFilter === 'All' || item.category === activeFilter
  );
  const showMobile = activeFilter === 'All' || activeFilter === 'Mobile & Web3';

  return (
    <section
      className="projects section"
      id="projects"
      data-ambient="rgba(34, 211, 238, 0.18)"
      data-ambient-secondary="rgba(124, 107, 255, 0.16)"
    >
      <div className="section-header-row" data-animate="reveal">
        <div>
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            <span>Complete Portfolio</span>
          </div>
          <h2 className="section-title">
            Production <span className="section-title-serif">Projects</span>
          </h2>
        </div>

        <div className="projects-filters" role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Web & Full-Stack Projects */}
      {filteredWeb.length > 0 && (
        <div className="projects-block">
          <div className="projects-block-header">
            <Code2 size={18} className="projects-block-icon" />
            <h3>Full-Stack SaaS &amp; Web Platforms</h3>
            <span className="projects-count">{filteredWeb.length}</span>
          </div>

          <div className="projects-grid">
            {filteredWeb.map((site, idx) => (
              <article key={site.name} className="project-card project-card-web">
                <div className="project-card-header">
                  <span className="project-index">0{idx + 1}</span>
                  <span className="project-industry project-industry-web">{site.industry}</span>
                </div>

                <h4 className="project-name">{site.name}</h4>
                <p className="project-tech">{site.techStack}</p>
                <p className="project-desc">{site.description}</p>

                {site.highlights?.length ? (
                  <div className="project-highlights">
                    {site.highlights.map((tag) => (
                      <span key={tag} className="project-highlight-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="project-actions">
                  {site.liveUrl ? (
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-primary"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : null}
                  {site.githubUrl ? (
                    <a
                      href={site.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link-ghost"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Mobile & Web3 Play Store Apps */}
      {showMobile && (
        <div className="projects-block projects-block-mobile">
          <div className="projects-block-header">
            <Smartphone size={18} className="projects-block-icon" />
            <h3>Mobile &amp; Web3 Play Store Apps</h3>
            <span className="projects-count">{MOBILE_PROJECTS.length}</span>
          </div>

          <div className="projects-grid">
            {MOBILE_PROJECTS.map((app) => (
              <article key={app.name} className="project-card">
                <div className="project-card-header">
                  <h4 className="project-name">{app.name}</h4>
                  <span className={`project-industry project-industry-${app.industry.toLowerCase()}`}>
                    {app.industry}
                  </span>
                </div>
                <p className="project-tech">{app.techStack}</p>
                <p className="project-desc">{app.description}</p>

                {app.images?.length ? (
                  <div className="project-gallery" aria-label={`${app.name} screenshots`}>
                    {app.images.map((img, index) => (
                      <button
                        key={`${app.name}-img-${index + 1}`}
                        type="button"
                        className="project-gallery-button"
                        onClick={() =>
                          setPreviewImage({ src: img, alt: `${app.name} screenshot ${index + 1}` })
                        }
                        aria-label={`Open ${app.name} screenshot ${index + 1}`}
                      >
                        <img
                          src={img}
                          alt={`${app.name} screenshot ${index + 1}`}
                          className="project-gallery-image"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="project-actions">
                  <a
                    href={app.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link-primary"
                  >
                    <span>View on Play Store</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {previewImage ? (
        <div
          className="image-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewImage(null)}
        >
          <button
            type="button"
            className="image-lightbox-close"
            onClick={() => setPreviewImage(null)}
            aria-label="Close image preview"
          >
            ×
          </button>
          <img
            src={previewImage.src}
            alt={previewImage.alt}
            className="image-lightbox-preview"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </section>
  );
};

export default Projects;
