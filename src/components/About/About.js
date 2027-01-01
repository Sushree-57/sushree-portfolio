import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FiAward, FiBookOpen, FiHeart, FiMapPin, FiTarget } from "react-icons/fi";
import portraitImg from "../../Assets/sushree-portrait.jpg";
import {
  PROFILE,
  SKILL_CATEGORIES,
  EDUCATION,
  CERTIFICATIONS,
} from "../../data/portfolioData";

function About() {
  return (
    <section className="page-section about-editorial-page">
      <Container>
        {/* Intro Header */}
        <Row className="align-items-center gy-5 about-hero-row">
          <Col lg={5}>
            <div className="about-portrait-wrapper">
              <div className="about-portrait-arch">
                <img src={portraitImg} alt={PROFILE.name} className="about-portrait-img" />
              </div>
              <div className="about-portrait-meta">
                <span className="about-meta-name">{PROFILE.name}</span>
                <span className="about-meta-loc">
                  <FiMapPin /> {PROFILE.hometown}
                </span>
              </div>
            </div>
          </Col>

          <Col lg={7}>
            <span className="section-eyebrow">About Me</span>
            <h1 className="page-display-title">
              Engineering Interfaces That Feel <span className="serif-accent">Effortless</span>
            </h1>
            <p className="about-lead-text">{PROFILE.summary}</p>

            <div className="about-quote-box">
              <p className="about-quote-text">“{PROFILE.quote.text}”</p>
              <span className="about-quote-author">— {PROFILE.quote.author}</span>
            </div>

            <div className="about-hobbies-bar">
              <span className="about-hobbies-label">
                <FiHeart /> Beyond Code:
              </span>
              <div className="tech-chip-row">
                {PROFILE.hobbies.map((hobby) => (
                  <span key={hobby} className="tech-chip">
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </Col>
        </Row>

        {/* Technical Skills Grid */}
        <div className="editorial-subsection">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Skills &amp; Capabilities</span>
              <h2 className="section-title">
                Technical <span className="serif-accent">Proficiency</span>
              </h2>
            </div>
          </div>

          <Row className="gy-4">
            {SKILL_CATEGORIES.map((cat) => (
              <Col md={6} lg={4} key={cat.id}>
                <div className="skill-group-card">
                  <div className="skill-group-top">
                    <span className="capability-index">{cat.caption}</span>
                    <h3 className="skill-group-title">{cat.title}</h3>
                  </div>
                  <p className="skill-group-desc">{cat.description}</p>
                  <div className="tech-chip-row">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="tech-chip tech-chip-subtle">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Col>
            ))}

            {/* Target Role Card fills the 6th slot cleanly on desktop */}
            <Col md={6} lg={4}>
              <div className="skill-group-card skill-target-card">
                <div className="skill-group-top">
                  <span className="capability-index">
                    <FiTarget />
                  </span>
                  <h3 className="skill-group-title">Target Role</h3>
                </div>
                <p className="skill-target-text">{PROFILE.targetRole}</p>
              </div>
            </Col>
          </Row>
        </div>

        {/* Education & Certification */}
        <div className="editorial-subsection">
          <Row className="gy-4">
            <Col lg={8}>
              <div className="section-header-row mb-4">
                <div>
                  <span className="section-eyebrow">Academic Background</span>
                  <h2 className="section-title">
                    <span className="serif-accent">Education</span>
                  </h2>
                </div>
              </div>

              <div className="education-timeline">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="edu-item-card">
                    <div className="edu-icon-box">
                      <FiBookOpen />
                    </div>
                    <div className="edu-content">
                      <div className="edu-header">
                        <h3 className="edu-degree">{edu.degree}</h3>
                        <span className="edu-period">{edu.period}</span>
                      </div>
                      <p className="edu-institution">{edu.institution}</p>
                      <span className="edu-score-pill">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Col>

            <Col lg={4}>
              <div className="section-header-row mb-4">
                <div>
                  <span className="section-eyebrow">Credentials</span>
                  <h2 className="section-title">
                    <span className="serif-accent">Certification</span>
                  </h2>
                </div>
              </div>

              {CERTIFICATIONS.map((cert, idx) => (
                <div key={idx} className="cert-card">
                  <div className="cert-icon-wrap">
                    <FiAward />
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
              ))}
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}

export default About;
