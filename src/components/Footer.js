import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiFillGithub, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <Row className="gy-4 align-items-start footer-top-row">
          <Col lg={5} md={12}>
            <Link to="/" className="brand-wordmark footer-brand">
              <span className="brand-monogram" aria-hidden="true">S</span>
              <span className="brand-text">
                Sushree<span className="brand-italic">.</span>
              </span>
            </Link>
            <p className="footer-tagline">
              Crafting expressive, high-performance web applications, GIS mapping experiences, and analytics interfaces with Angular &amp; TypeScript.
            </p>
          </Col>

          <Col lg={3} md={6} xs={6}>
            <h6 className="footer-heading">Navigation</h6>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/project">Projects</Link></li>
              <li><Link to="/resume">Resume</Link></li>
            </ul>
          </Col>

          <Col lg={4} md={6} xs={6}>
            <h6 className="footer-heading">Contact</h6>
            <ul className="footer-contact-list">
              <li>
                <FiMail />
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </li>
              <li>
                <FiPhone />
                <a href={`tel:${PROFILE.phone}`}>{PROFILE.phoneDisplay}</a>
              </li>
              <li>
                <FiMapPin />
                <span>{PROFILE.location}</span>
              </li>
            </ul>
          </Col>
        </Row>

        <div className="footer-divider" />

        <Row className="align-items-center gy-3 footer-bottom-row">
          <Col md={6} className="text-center text-md-start">
            <p className="footer-copyright mb-0">
              © {year} {PROFILE.name}. Designed &amp; built with precision.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <ul className="footer-social-list mb-0">
              <li>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <AiFillGithub />
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
              </li>
              <li>
                <a href={PROFILE.twitter} target="_blank" rel="noopener noreferrer" aria-label="X Twitter">
                  <FaXTwitter />
                </a>
              </li>
              <li>
                <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
