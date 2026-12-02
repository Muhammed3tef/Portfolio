import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Mohamed Atef</span>{" "}
            from <span className="purple">Nasr City, Cairo, Egypt</span>.
            <br />
            I’m a{" "}
            <span className="purple">Full-Stack (MERN) Developer</span>. I
            previously worked as a Frontend Developer at Azzrak, and I'm now a{" "}
            <span className="purple">Backend Instructor at GDG on Campus Hurghada</span>,
            teaching Node.js, Express and TypeScript.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Mentoring and teaching beginners 👨‍🏫
            </li>
            <li className="about-activity">
              <ImPointRight /> Building side projects 💻
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

        
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
