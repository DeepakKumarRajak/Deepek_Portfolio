import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import web1 from "../../Assets/Projects/web1.png";
import web2 from "../../Assets/Projects/web2.png";
import web3 from "../../Assets/Projects/web3.png";
import academic from "../../Assets/Projects/academic.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Live <strong className="purple">Projects </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={web1}
              isBlog={false}
              title="JIOC"
              description="Jharkhand Institute of Cricket offers training programs, admissions, schedules, and online registration through a responsive website built using HTML, CSS, JavaScript, PHP, and MySQL."
              demoLink="https://jioc.in/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={web2}
              isBlog={false}
              title="SSR"
              description="Smart Shop Ranchi offers a responsive online shopping platform with product browsing, cart, and secure management built using HTML, CSS, JavaScript, PHP, and MySQL."
              demoLink="https://smartshopranchi.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={web3}
              isBlog={false}
              title="GPR"
              description="Government Polytechnic Ranchi website provides courses, admissions, notices, and student services through a responsive platform built using HTML, CSS, JavaScript, PHP, and MySQL."
              demoLink="https://gpranchi.co.in/"              
            />
          </Col>
        </Row>
      </Container>
      <Container>
        <h1 className="project-heading">
          My Academics <strong className="purple">Pojects </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on during my academics.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Online Scholarship System(PHP/MySQL)"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Aadhaar Generation System(PHP/MySQL)"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="E-commerce Website(PHP/MySQL)"            
            />
          </Col>
          
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Online Shopping System(MERN Stack)"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Blood Bank System(MERN Stack)"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Tour and Travel System(MERN Stack)"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Wheater Prediction System(Python AI/ML Based)"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Smart CCTV Surveillance System(Python AI/ML Based)"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={academic}
              isBlog={false}
              title="Face Attendance System(Python AI/ML Based)"            
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
