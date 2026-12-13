import { profile } from "../data/projects";

function About() {
  return (
    <section className="section container split" id="about">
      <div className="section-head">
        <h2>Developer with a practical mindset.</h2>
      </div>

      <div className="prose">
        <p>
          I am a trained Fachinformatiker für Anwendungsentwicklung from
          Metzingen, Germany. I build full-stack web applications with
          React, TypeScript and Java / Spring Boot — from database
          to user interface.
        </p>
        <p>
          During my 6-month internship at enisyst GmbH, I worked on real
          production code with React, TypeScript and REST APIs. In my
          own projects like SuperAnzeigen, I built a complete marketplace
          with authentication, image upload, search and payments logic.
        </p>
        <p>
          I care about clean code, clear structure and interfaces that
          just work — and I learn something new on every project.
        </p>
        <a href={profile.github} target="_blank" rel="noreferrer">
          See my code on GitHub
        </a>
      </div>
    </section>
  );
}

export default About;
