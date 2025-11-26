import React from "react";
import PageLayout from "./components/PageLayout.jsx";
import { skills } from "./data.js";

export default function SkillsPage() {
  return (
    <PageLayout activePath="/skills">
      <section>
        <p className="section-label">core skills</p>
        <ul className="chip-list">
          {skills.map((skill) => (
            <li key={skill.label}>
              <span>{skill.label}</span>
              <small>{skill.level}</small>
            </li>
          ))}
        </ul>
      </section>
    </PageLayout>
  );
}



