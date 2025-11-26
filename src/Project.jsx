import React from "react";
import PageLayout from "./components/PageLayout.jsx";
import { experience } from "./data.js";

export default function ProjectsPage() {
  return (
    <PageLayout activePath="/projects">
      <section className="resume-section personal-card">
        <h2>Project Portfolio</h2>
        <p className="lede">
          Collection of interactive schedulers, developer tooling, and teaching
          demos built to explore CPU algorithms and front-end polish.
        </p>
      </section>

      <section className="grid two-col">
        {experience.map((project) => (
          <article key={project.title} className="algo-card">
            <p className="section-label">{project.timeframe}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <button
              className="ghost-btn"
              type="button"
              onClick={() =>
                window.open("https://github.com/XxomelxX/AD-Project1", "_blank")
              }
            >
              GitHub Repo
            </button>
          </article>
        ))}
      </section>
    </PageLayout>
  );
}

