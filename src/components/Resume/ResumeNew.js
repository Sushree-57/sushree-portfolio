import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiPrinter,
} from "react-icons/fi";
import {
  PROFILE,
  SKILL_CATEGORIES,
  EXPERIENCE,
  FEATURED_PROJECTS,
  EDUCATION,
  CERTIFICATIONS,
} from "../../data/portfolioData";

function ResumeNew() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="page-section resume-editorial-page">
      <Container>
        <div className="resume-toolbar no-print">
          <div>
            <span className="section-eyebrow">Curriculum Vitae</span>
            <h1 className="page-display-title mb-2">
              Professional <span className="serif-accent">Resume</span>
            </h1>
          </div>

          <div className="resume-toolbar-actions">
            <button
              type="button"
              onClick={handlePrint}
              className="btn-editorial-primary"
            >
              <FiPrinter /> Download / Print PDF
            </button>
          </div>
        </div>

        {/* Printable / Editorial Resume Sheet */}
        <article className="cv-sheet">
          <header className="cv-header">
            <h2 className="cv-name">{PROFILE.name}</h2>
            <p className="cv-role-line">{PROFILE.roleLine}</p>

            <div className="cv-contact-strip">
              <a href={`mailto:${PROFILE.email}`}>
                <FiMail /> {PROFILE.email}
              </a>
              <span className="cv-sep" aria-hidden="true">|</span>
              <a href={`tel:${PROFILE.phone}`}>
                <FiPhone /> {PROFILE.phone}
              </a>
              <span className="cv-sep" aria-hidden="true">|</span>
              <span>
                <FiMapPin /> {PROFILE.location}
              </span>
            </div>

            <div className="cv-contact-strip cv-social-strip">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                <FiGithub /> {PROFILE.githubHandle}
              </a>
              <span className="cv-sep" aria-hidden="true">|</span>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                <FiLinkedin /> {PROFILE.linkedinHandle}
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="cv-block">
            <h3 className="cv-section-title">Professional Summary</h3>
            <p className="cv-paragraph">{PROFILE.summary}</p>
          </section>

          {/* Technical Skills */}
          <section className="cv-block">
            <h3 className="cv-section-title">Technical Skills</h3>
            <div className="cv-skills-table">
              {SKILL_CATEGORIES.map((cat) => (
                <div className="cv-skill-row" key={cat.id}>
                  <span className="cv-skill-label">
                    {cat.id === "frontend"
                      ? "Frontend"
                      : cat.id === "architecture"
                      ? "Architecture / Tools"
                      : cat.id === "core"
                      ? "Core"
                      : cat.title}
                  </span>
                  <span className="cv-skill-values">{cat.skills.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="cv-block">
            <h3 className="cv-section-title">Professional Experience</h3>
            {EXPERIENCE.map((exp) => (
              <div className="cv-entry" key={exp.id}>
                <div className="cv-entry-head">
                  <strong>
                    {exp.role} — {exp.company}, {exp.location}
                  </strong>
                  <span className="cv-entry-date">{exp.period}</span>
                </div>
                <ul className="cv-bullets">
                  {exp.highlights.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Selected Projects */}
          <section className="cv-block">
            <h3 className="cv-section-title">Selected Projects</h3>
            {FEATURED_PROJECTS.map((project) => (
              <div className="cv-entry" key={project.id}>
                <div className="cv-entry-head">
                  <strong>
                    {project.title} — {project.subtitle}
                  </strong>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cv-entry-link no-print"
                    >
                      {project.liveUrl.replace("https://", "").replace("/", "")}
                    </a>
                  )}
                </div>
                <ul className="cv-bullets">
                  {project.highlights.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Education */}
          <section className="cv-block">
            <h3 className="cv-section-title">Education</h3>
            {EDUCATION.map((edu, idx) => (
              <div className="cv-edu-row" key={idx}>
                <div>
                  <div className="cv-edu-degree">{edu.degree}</div>
                  <div className="cv-edu-inst">{edu.institution}</div>
                </div>
                <div className="cv-edu-meta">
                  <div>{edu.period}</div>
                  <div className="cv-edu-score">{edu.score}</div>
                </div>
              </div>
            ))}
          </section>

          {/* Certification & Target Role */}
          <Row className="gy-3">
            <Col md={12}>
              <section className="cv-block">
                <h3 className="cv-section-title">Certification</h3>
                <ul className="cv-bullets mb-0">
                  {CERTIFICATIONS.map((c, idx) => (
                    <li key={idx}>
                      <strong>{c.title}</strong>
                    </li>
                  ))}
                </ul>
              </section>
            </Col>
            <Col md={12}>
              <section className="cv-block mb-0">
                <h3 className="cv-section-title">Target Role</h3>
                <p className="cv-paragraph mb-0">{PROFILE.targetRole}</p>
              </section>
            </Col>
          </Row>
        </article>
      </Container>
    </section>
  );
}

export default ResumeNew;
