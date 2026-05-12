import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiReact,
  DiCss3,
  DiGit
} from "react-icons/di";
import { 
  FaHtml5,
  FaBootstrap
} from "react-icons/fa";
import { 
  SiAngular,
  SiTypescript,
  SiTailwindcss
} from "react-icons/si";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <SiAngular />
        <p className="tech-name">Angular</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiReact />
        <p className="tech-name">React JS</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiJavascript1 />
        <p className="tech-name">JavaScript</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <FaHtml5 />
        <p className="tech-name">HTML5</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiCss3 />
        <p className="tech-name">CSS3</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiTypescript />
        <p className="tech-name">TypeScript</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiTailwindcss />
        <p className="tech-name">Tailwind CSS</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <FaBootstrap />
        <p className="tech-name">Bootstrap</p>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <DiGit />
        <p className="tech-name">Git</p>
      </Col>
    </Row>
  );
}

export default Techstack;
