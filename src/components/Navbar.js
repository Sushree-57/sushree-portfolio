import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const scrollHandler = () => {
      setScrolled(window.scrollY >= 24);
    };
    window.addEventListener("scroll", scrollHandler, { passive: true });
    scrollHandler();
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/project", label: "Projects" },
    { path: "/resume", label: "Resume" },
  ];

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={`site-navbar ${scrolled ? "site-navbar-scrolled" : ""}`}
    >
      <Container className="nav-inner-container">
        <Navbar.Brand
          as={Link}
          to="/"
          className="brand-wordmark"
          onClick={() => updateExpanded(false)}
        >
          <span className="brand-monogram" aria-hidden="true">S</span>
          <span className="brand-text">
            Sushree<span className="brand-italic">.</span>
          </span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          className="editorial-toggler"
          onClick={() => updateExpanded(expand ? false : "expanded")}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="mx-auto nav-pill-group">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Nav.Item key={item.path}>
                  <Nav.Link
                    as={Link}
                    to={item.path}
                    className={`editorial-nav-link ${isActive ? "is-active" : ""}`}
                    onClick={() => updateExpanded(false)}
                  >
                    {item.label}
                  </Nav.Link>
                </Nav.Item>
              );
            })}
          </Nav>

          <div className="nav-cta-wrap">
            <a
              href={`mailto:${PROFILE.email}`}
              className="nav-talk-btn"
              onClick={() => updateExpanded(false)}
            >
              Let’s Talk <FiArrowUpRight />
            </a>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
