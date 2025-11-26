import React from "react";
import ReactDOM from "react-dom/client";
import Portfolio from "./App.jsx";
import Projects from "./Project.jsx";
import CPUScheduling from "./CPUScheduling.jsx";
import Resume from "./Resume.jsx";
import Skills from "./Skills.jsx";
import Contact from "./Contact.jsx";
import "./App.css";

const routes = {
  "/": <Portfolio />,
  "/portfolio": <Portfolio />,
  "/projects": <Projects />,
  "/cpu-scheduling": <CPUScheduling />,
  "/resume": <Resume />,
  "/skills": <Skills />,
  "/contact": <Contact />,
};

const app = routes[window.location.pathname] ?? routes["/"];

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>{app}</React.StrictMode>
);

