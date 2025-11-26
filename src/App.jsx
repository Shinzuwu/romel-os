import React from "react";
import PageLayout from "./components/PageLayout.jsx";
import { experience } from "./data.js";

export default function PortfolioPage() {
  return (
    <PageLayout activePath="/portfolio">
      <header className="hero">
        <div className="badge">Portfolio</div>
        <div>
          <p className="eyebrow">Online Resume</p>
          <h1>
            Romel Premacio <span>(CPU Scheduling)</span>
          </h1>
          <p className="lede">
            Front-end engineer focused on building memorable learning tools and
            performance dashboards.
          </p>
        </div>
      </header>

      <section className="portfolio">
        <p className="section-label">featured work</p>
        <ul className="experience-list">
          {experience.map((item) => (
            <li key={item.title}>
              <div className="exp-header">
                <h3>{item.title}</h3>
                <span>{item.timeframe}</span>
              </div>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </PageLayout>
  );
}

