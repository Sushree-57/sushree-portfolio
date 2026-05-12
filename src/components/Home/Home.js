import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M
                <strong className="main-name"> Sushree Sasmita Sa</strong>
              </h1>

              <div style={{ padding: "20px 45px", textAlign: "left" }}>
                <Type />
              </div>

              <div style={{ padding: "20px 45px", textAlign: "left" }} className="home-cta-buttons">
                <Link to="/project" className="home-btn" style={{ marginRight: "20px", textDecoration: "none" }}>
                  View Projects
                </Link>
                <a href="#about" className="home-btn-outline" style={{ textDecoration: "none" }}>
                  Know Me More
                </a>
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid home-img"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
