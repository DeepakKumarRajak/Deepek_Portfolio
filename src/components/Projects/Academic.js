import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Live <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="JIOC"
              description="Jharkhand Institute of Cricket offers training programs, admissions, schedules, and online registration through a responsive website built using HTML, CSS, JavaScript, PHP, and MySQL."
              demoLink="https://jioc.in/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="SSR"
              description="Smart Shop Ranchi offers a responsive online shopping platform with product browsing, cart, and secure management built using HTML, CSS, JavaScript, PHP, and MySQL."
              demoLink="https://smartshopranchi.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="GPR"
              description="Government Polytechnic Ranchi website provides courses, admissions, notices, and student services through a responsive platform built using HTML, CSS, JavaScript, PHP, and MySQL."
              demoLink="https://gpranchi.co.in/"              
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
