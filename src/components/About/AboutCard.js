import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Deepak Kumar Rajak</span>{" "}
            from <span className="purple">Ranchi, Jharkhand, India</span>.
            <br />
            I’m currently working as a{" "}
            <span className="purple">Software Developer Trainer</span> at{" "}
            <span className="purple">Briztech Infosystems PVT. LTD.</span>.
            <br />I hold an {" "}
            <span className="purple">Master in Computer Application</span> from{" "}
            <span className="purple">Dr. Shyama Prasad Mukherjee University</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Deepak</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
