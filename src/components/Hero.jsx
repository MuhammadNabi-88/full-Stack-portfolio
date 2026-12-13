import { useEffect, useState } from "react";
import { profile } from "../data/projects";
import SkillsOrbit from "./SkillsOrbit.jsx";

const phrases = [
  "Full-Stack Developer.",
  "HR Dashboards & Web Apps.",
  "Java & Spring Boot.",
  "React & TypeScript.",
  "SoftOutlet HR Dashboard.",
  "From Database to Interface.",
];

const reducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useTypewriter(list) {
  const [step, setStep] = useState({ word: 0, length: 0, deleting: false });
  useEffect(() => {
    if (reducedMotion) return undefined;
    const current = list[step.word];
    let delay = step.deleting ? 35 : 85;
    if (!step.deleting && step.length === current.length) delay = 1700;
    if (step.deleting && step.length === 0) delay = 350;
    const timer = setTimeout(() => {
      setStep((s) => {
        const text = list[s.word];
        if (!s.deleting) {
          return s.length < text.length
            ? { ...s, length: s.length + 1 }
            : { ...s, deleting: true };
        }
        return s.length > 0
          ? { ...s, length: s.length - 1 }
          : { word: (s.word + 1) % list.length, length: 0, deleting: false };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [step, list]);
  return reducedMotion ? list[0] : list[step.word].slice(0, step.length);
}

function Hero() {
  const typed = useTypewriter(phrases);
  return (
    <section className="hero container" id="home">
      <div className="hero-copy">
        <h1>
          FULL-STACK DEVELOPER.
          <span className="typed-line">
            <span className="sr">From Metzingen.</span>
            <span aria-hidden="true">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </span>
        </h1>
        <p className="lead">
          I am a Fachinformatiker für Anwendungsentwicklung. I build web
          applications with Java, Spring Boot, React and JavaScript, database to
          interface.
        </p>

        <div className="hero-actions">
          <a
            href="https://www.superanzeigen.de/"
            target="_blank"
            rel="noreferrer"
            className="btn primary"
          >
            🚀 Live: SuperAnzeigen
          </a>
          <a href="#projects" className="btn ghost">
            View projects
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn ghost"
          >
            GitHub profile
          </a>
        </div>

        <div className="hero-bottom-row">
          <a
            href="https://www.superanzeigen.de/"
            target="_blank"
            rel="noreferrer"
            className="featured-banner"
          >
            <span className="featured-label">⭐ FEATURED PROJECT</span>
            <span className="featured-title">
              SuperAnzeigen - Full-Stack Marketplace
            </span>
            <span className="featured-desc">
              Like famous anzeigen: Create ads, search & filter, upload photos,
              login, favorites. React + Supabase + PostgreSQL.
            </span>
            <span className="featured-link">
              View Live: SuperAnzeigen → superanzeigen.de
            </span>
          </a>
        </div>
      </div>

      <aside className="hero-status" aria-label=" ability">
        <p className="status-title">
          <span className="status-dot" /> Open to new roles
        </p>
        <dl>
          <div>
            <dt>Focus</dt>
            <dd> Web Apps & Business Tools</dd>
          </div>
          <div>
            <dt>Main stack</dt>
            <dd>Java, Spring Boot, React, JavaScript</dd>
          </div>
        </dl>
        <div className="hero-bottom-row">
          <a
            href="https://frontend-three-theta-21.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="featured-banner"
          >
            <span className="featured-label">⭐ FEATURED PROJECT</span>
            <span className="featured-title">SoftOutlet – Full-Stack</span>
            <span className="featured-desc">
              Employee management: Dashboard, search, filter, departments,
              status & CSV export. React + Spring Boot + MySQL
            </span>
            <a
              href="https://frontend-three-theta-21.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="btn primary"
            >
              🚀 Live: SoftOutlet
            </a>
          </a>
        </div>
      </aside>

      <div className="orbit-right">
        <SkillsOrbit />
      </div>
    </section>
  );
}

export default Hero;
