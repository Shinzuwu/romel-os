import React from "react";
import PageLayout from "./components/PageLayout.jsx";
import {
  education,
  employmentHistory,
  hobbies,
  languages,
  personalDetails,
  professionalSummary,
  skills,
} from "./data.js";

export default function ResumePage() {
  return (
    <PageLayout activePath="/resume">
      <div className="resume-layout">
        <aside className="resume-sidebar">
          <div className="sidebar-card">
            <h2>{personalDetails.name}</h2>
            <p className="subtitle">Front-end Engineer</p>
            <div className="sidebar-details">
              <p>{personalDetails.address}</p>
              <p>Age: {personalDetails.age}</p>
              <p>Gender: {personalDetails.gender}</p>
              <p>romel.premacio@email.com</p>
              <p>+63 909 966 5866</p>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Skills</h3>
            <ul className="dot-list">
              {skills.map((skill) => (
                <li key={skill.label}>
                  <span>{skill.label}</span>
                  <span className="progress-dots">
                    {[...Array(5)].map((_, idx) => (
                      <span
                        key={idx}
                        className={idx < skill.rating ? "filled" : ""}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-card">
            <h3>Languages</h3>
            <ul className="dot-list">
              {languages.map((lang) => (
                <li key={lang.label}>
                  <span>{lang.label}</span>
                  <span className="progress-dots">
                    {[...Array(5)].map((_, idx) => (
                      <span
                        key={idx}
                        className={idx < lang.rating ? "filled" : ""}
                      />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-card">
            <h3>Hobbies</h3>
            <ul className="pill-list">
              {hobbies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="resume-content">
          <section className="resume-section personal-card">
            <h2>Professional Summary</h2>
            <p className="lede">{professionalSummary}</p>
            <p>{personalDetails.objective}</p>
          </section>

          <section className="resume-section">
            <h2>Employment History</h2>
            <ul className="experience-list">
              {employmentHistory.map((item) => (
                <li key={item.title}>
                  <div className="exp-header">
                    <h3>{item.title}</h3>
                    <span>
                      {item.location} · {item.range}
                    </span>
                  </div>
                  <ul className="bullet-list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-section">
            <h2>Education</h2>
            <ul className="experience-list">
              {education.map((item) => (
                <li key={item.school}>
                  <div className="exp-header">
                    <h3>{item.school}</h3>
                    <span>{item.range}</span>
                  </div>
                  <p>{item.focus}</p>
                  <small>{item.notes}</small>
                </li>
              ))}
            </ul>
          </section>

        </div>
      </div>
    </PageLayout>
  );
}

