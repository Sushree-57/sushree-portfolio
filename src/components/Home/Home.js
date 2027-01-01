import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBriefcase,
  FiCode,
  FiDownload,
  FiLayers,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { AiFillGithub, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import portraitImg from "../../Assets/sushree-portrait.jpg";
import Type from "./Type";
import {
  PROFILE,
  METRICS,
  MARQUEE_STACK,
  FEATURED_PROJECTS,
  EXPERIENCE,
  SKILL_CATEGORIES,
} from "../../data/portfolioData";

function Home() {
  return (
    <div className="editorial-home">
      {/* 1. HERO SECTION */}
      <section className="hero-editorial" id="home">
        <div className="hero-orb hero-orb-violet" aria-hidden="true" />
        <div className="hero-orb hero-orb-cyan" aria-hidden="true" />

        <Container>
          <Row className="align-items-center gy-5 hero-row">
            <Col lg={7} className="hero-copy-col">
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="hero-display-title">
                <span className="hero-first">{PROFILE.firstName}</span>
                <span className="hero-last">{PROFILE.lastName}</span>
              </h1>

              <div className="hero-role-line">
                <span className="hero-role-prefix">{"//"}</span>
                <Type />
              </div>

              <p className="hero-summary">
                Frontend Developer with <strong>3 years of experience</strong> crafting
                production <span className="text-highlight">GIS / SaaS platforms</span>,
                interactive <span className="text-highlight">OpenLayers</span> maps, and
                scalable analytics dashboards with Angular, TypeScript &amp; Tailwind CSS.
              </p>

              <div className="hero-actions">
                <Link to="/project" className="btn-editorial-primary">
                  Explore Selected Work <FiArrowRight />
                </Link>
                <Link to="/resume" className="btn-editorial-ghost">
                  <FiDownload /> View Resume
                </Link>
              </div>

              <div className="hero-metrics-strip">
                {METRICS.map((item) => (
                  <div key={item.label} className="metric-card">
                    <span className="metric-value">{item.value}</span>
                    <span className="metric-label">{item.label}</span>
                    <span className="metric-detail">{item.detail}</span>
                  </div>
                ))}
              </div>
            </Col>

            <Col lg={5} className="hero-portrait-col">
              <Tilt
                tiltMaxAngleX={6}
                tiltMaxAngleY={6}
                perspective={1100}
                transitionSpeed={1600}
                className="portrait-tilt-wrap"
              >
                <div className="portrait-stage">
                  <div className="portrait-halo" aria-hidden="true" />
                  <div className="portrait-corner portrait-corner-tl" aria-hidden="true" />
                  <div className="portrait-corner portrait-corner-br" aria-hidden="true" />

                  <div className="portrait-arch-frame">
                    <img
                      src={portraitImg}
                      alt={PROFILE.name}
                      className="portrait-image"
                    />
                    <div className="portrait-vignette" aria-hidden="true" />
                    <div className="portrait-caption">
                      <span className="portrait-caption-index">PORTFOLIO ’27</span>
                      <span className="portrait-caption-loc">
                        <FiMapPin /> {PROFILE.location}
                      </span>
                    </div>
                  </div>

                  <div className="floating-chip floating-chip-top">
                    <FiLayers className="chip-icon chip-icon-cyan" />
                    <div>
                      <span className="chip-title">GIS &amp; Mapping</span>
                      <span className="chip-sub">OpenLayers · WMS/WFS</span>
                    </div>
                  </div>

                  <div className="floating-chip floating-chip-bottom">
                    <FiCode className="chip-icon chip-icon-lilac" />
                    <div>
                      <span className="chip-title">Frontend Craft</span>
                      <span className="chip-sub">Angular · TypeScript · Nx</span>
                    </div>
                  </div>
                </div>
              </Tilt>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. TECH MARQUEE */}
      <section className="marquee-band" aria-label="Core Technologies">
        <div className="marquee-track">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
            <span key={`${tech}-${idx}`} className="marquee-item">
              <span className="marquee-spark" aria-hidden="true">✦</span>
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 3. SELECTED PROJECTS */}
      <section className="home-section-block" id="work">
        <Container>
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">01 — Selected Projects</span>
              <h2 className="section-title">
                Crafted <span className="serif-accent">Digital</span> Products
              </h2>
            </div>
            <Link to="/project" className="section-link-all">
              View All Work <FiArrowUpRight />
            </Link>
          </div>

          <div className="showcase-stack">
            {FEATURED_PROJECTS.map((project, idx) => (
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

                  <h3 className="showcase-title">{project.title}</h3>
                  <p className="showcase-desc">{project.summary}</p>

                  <ul className="showcase-bullets">
                    {project.highlights.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tech-chip-row">
                    {project.tech.map((item) => (
                      <span key={item} className="tech-chip">
                        {item}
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
                        Visit Live Site <FiArrowUpRight />
                      </a>
                    ) : (
                      <span className="production-badge">Production Enterprise Project</span>
                    )}
                    <Link to="/project" className="link-inline-subtle">
                      Case Details <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. EXPERIENCE TIMELINE */}
      <section className="home-section-block home-experience-band" id="experience">
        <Container>
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">02 — Career Journey</span>
              <h2 className="section-title">
                Professional <span className="serif-accent">Experience</span>
              </h2>
            </div>
            <Link to="/about" className="section-link-all">
              Full Profile &amp; Skills <FiArrowUpRight />
            </Link>
          </div>

          <Row className="gy-4">
            {EXPERIENCE.map((exp) => (
              <Col lg={6} key={exp.id}>
                <div className={`experience-card ${exp.current ? "is-current" : ""}`}>
                  <div className="exp-card-header">
                    <div className="exp-icon-wrap">
                      <FiBriefcase />
                    </div>
                    <div className="exp-period-wrap">
                      {exp.current && <span className="exp-current-pill">Current</span>}
                      <span className="exp-period">{exp.period}</span>
                    </div>
                  </div>

                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">
                    {exp.company} <span className="exp-dot">•</span>{" "}
                    <span className="exp-loc">{exp.location}</span>
                  </p>

                  <ul className="exp-highlights">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tech-chip-row mt-auto">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tech-chip tech-chip-subtle">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 5. CORE CAPABILITIES SNAPSHOT */}
      <section className="home-section-block" id="capabilities">
        <Container>
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">03 — Expertise</span>
              <h2 className="section-title">
                Technical <span className="serif-accent">Arsenal</span>
              </h2>
            </div>
          </div>

          <Row className="gy-4">
            {SKILL_CATEGORIES.slice(0, 4).map((cat) => (
              <Col md={6} lg={3} key={cat.id}>
                <div className="capability-card">
                  <span className="capability-index">{cat.caption}</span>
                  <h3 className="capability-title">{cat.title}</h3>
                  <p className="capability-desc">{cat.description}</p>
                  <div className="capability-tags">
                    {cat.skills.slice(0, 5).map((s) => (
                      <span key={s} className="capability-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 6. SIGNATURE CONNECT CTA */}
      <section className="home-connect-section" id="contact">
        <Container>
          <div className="connect-panel">
            <div className="connect-glow" aria-hidden="true" />
            <span className="section-eyebrow justify-content-center">04 — Get In Touch</span>
            <h2 className="connect-title">
              Let’s build something <span className="serif-accent">extraordinary.</span>
            </h2>
            <p className="connect-sub">
              {PROFILE.targetRole}
            </p>

            <div className="connect-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn-editorial-primary">
                <FiMail /> {PROFILE.email}
              </a>
              <a href={`tel:${PROFILE.phone}`} className="btn-editorial-ghost">
                <FiPhone /> {PROFILE.phoneDisplay}
              </a>
            </div>

            <div className="connect-socials">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <AiFillGithub />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href={PROFILE.twitter} target="_blank" rel="noopener noreferrer" aria-label="X Twitter">
                <FaXTwitter />
              </a>
              <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <AiFillInstagram />
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Home;
