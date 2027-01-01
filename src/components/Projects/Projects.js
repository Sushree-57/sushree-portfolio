import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { FEATURED_PROJECTS, ARCHIVE_PROJECTS } from "../../data/portfolioData";

const FILTERS = ["All", "GIS & SaaS", "Analytics", "Web"];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredFeatured =
    activeFilter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeFilter);

  const filteredArchive =
    activeFilter === "All"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="page-section projects-editorial-page">
      <Container>
        <div className="page-intro-header">
          <span className="section-eyebrow">Selected Works</span>
          <h1 className="page-display-title">
            Projects &amp; <span className="serif-accent">Case Studies</span>
          </h1>
          <p className="page-lead-text">
            Production GIS platforms, interactive analytics dashboards, and responsive business websites crafted with clean frontend engineering.
          </p>

          <div className="filter-pill-bar" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill-btn ${activeFilter === filter ? "is-active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Resume Projects */}
        {filteredFeatured.length > 0 && (
          <div className="showcase-stack mt-5">
            {filteredFeatured.map((project, idx) => (
              <article
                key={project.id}
                className={`showcase-card ${idx % 2 === 1 ? "is-reversed" : ""}`}
              >
                <div className="showcase-media">
                  <div className="showcase-media-inner">
                    <img src={project.imgPath} alt={project.title} />
                  </div>
                  <span className="showcase-index-badge">{project.index}</span>
                </div>

                <div className="showcase-content">
                  <div className="showcase-meta">
                    <span className="category-pill">{project.category}</span>
                    <span className="showcase-subtitle">{project.subtitle}</span>
                  </div>

                  <h2 className="showcase-title">{project.title}</h2>
                  <p className="showcase-desc">{project.summary}</p>

                  <ul className="showcase-bullets">
                    {project.highlights.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tech-chip-row">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="showcase-footer-actions">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial-sm"
                      >
                        Live Preview <FiArrowUpRight />
                      </a>
                    ) : (
                      <span className="production-badge">Featured Resume Project</span>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-inline-subtle"
                      >
                        <FiGithub /> Source
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Earlier Academic & Web Projects */}
        {filteredArchive.length > 0 && (
          <div className="editorial-subsection">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">Archive</span>
                <h2 className="section-title">
                  More <span className="serif-accent">Explorations</span>
                </h2>
              </div>
            </div>

            <Row className="gy-4">
              {filteredArchive.map((project) => (
                <Col md={6} lg={6} key={project.id}>
                  <article className="archive-project-card">
                    <div className="archive-media">
                      <img src={project.imgPath} alt={project.title} />
                    </div>
                    <div className="archive-body">
                      <div className="showcase-meta mb-2">
                        <span className="category-pill category-pill-muted">
                          {project.category}
                        </span>
                        <span className="showcase-subtitle">{project.subtitle}</span>
                      </div>
                      <h3 className="archive-title">{project.title}</h3>
                      <p className="archive-desc">{project.summary}</p>
                      <div className="tech-chip-row mb-3">
                        {project.tech.map((tech) => (
                          <span key={tech} className="tech-chip tech-chip-subtle">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="archive-links mt-auto">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-inline-subtle"
                          >
                            Live Site <FiArrowUpRight />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-inline-subtle"
                          >
                            <FiGithub /> GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Container>
    </section>
  );
}

export default Projects;
