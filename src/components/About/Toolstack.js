import React from "react";
import { Col, Row } from "react-bootstrap";
import windows from "../../Assets/TechIcons/windows11.svg";
import chrome from "../../Assets/TechIcons/Google Chrome.svg";
import vsCode from "../../Assets/TechIcons/vscode.svg";
import intelliJ from "../../Assets/TechIcons/intellij-idea.svg";
import spyder from "../../Assets/TechIcons/spyder.svg";
import jupyter from "../../Assets/TechIcons/jupyter.svg";
import pycharm from "../../Assets/TechIcons/pycharm.svg";
import eclipse from "../../Assets/TechIcons/eclipse.svg";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <img src={windows} alt="windows" className="tech-icon-images" />
        <div className="tech-icons-text">Windows</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={chrome} alt="Chrome" className="tech-icon-images" />
        <div className="tech-icons-text">Google Chrome</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={vsCode} alt="vsCode" className="tech-icon-images" />
        <div className="tech-icons-text">Vs Code</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={eclipse} alt="eclipse" className="tech-icon-images" />
        <div className="tech-icons-text">Eclipse</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={spyder} alt="spyder" className="tech-icon-images" />
        <div className="tech-icons-text">Spyder</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={jupyter} alt="jupyter" className="tech-icon-images" />
        <div className="tech-icons-text">Jupyter</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={intelliJ} alt="intelliJ" className="tech-icon-images" />
        <div className="tech-icons-text">IntelliJ</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={pycharm} alt="pycharm" className="tech-icon-images" />
        <div className="tech-icons-text">PyCharm</div>
      </Col>
    </Row>
  );
}

export default Toolstack;
