import React, { useEffect, useState } from "react";
import Typewriter from "typewriter-effect";
import { FiDownload } from "react-icons/fi";

const Introduction = ({ getTheme, scrollToSection, footerRef }) => {
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    setTheme(getTheme);
  }, [getTheme]);
  return (
    <div
      className="postition-relative row m-md-auto px-2 align-items-self py-3 m-0"
      style={{ maxWidth: "1180px" }}
      data-bs-theme={theme}
    >
      <div
        className="col-md-6 text-lg-start text-center order-2 order-md-2"
        data-bs-theme={theme}
      >
        <h4 className="fw-normal mt-5 pt-2" data-bs-theme={theme}>
          Hi I am
        </h4>
        <h2
          className={`fw-bolder primary-color ${
            theme !== "dark" && "text-dark-blue"
          }`}
        >
          Pintu Singh
        </h2>
        <h1 className={`fw-bold ${theme !== "dark" && "text-dark-blue"}`}>
          {" "}
          <Typewriter
            options={{
              strings: ["Full Stack Developer", "MERN Stack Developer", "3+ Years of Experience"],
              autoStart: true,
              loop: true,
            }}
          />
        </h1>
        <p data-bs-theme={theme}>
          I am a MERN / Full Stack developer with 3+ years of experience building scalable, production-grade
          web applications with React, Next.js, Node.js, TypeScript, MongoDB and
          PostgreSQL. Currently at DevScript (Fusion Code), I lead work on an
          enterprise telecom GIS platform with hybrid Leaflet / Google Maps
          rendering, offline-first sync, Salesforce & ArcGIS integrations, and
          AI-powered document extraction with the Claude API. Passionate about
          problem-solving, performance and clean architecture.
        </p>
        <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
          <div
            className="btn btn-primary primary-button border-0 rounded-2 px-4"
            aria-label="Hire me"
            data-bs-theme={theme}
            onClick={() => scrollToSection(footerRef)}
          >
            Hire me
          </div>
          <a
            href="https://drive.google.com/file/d/1gQeh7x6EEifORljwxxUEkQH0bGQjJ8eE/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="btn rounded-2 px-4 d-inline-flex align-items-center gap-2"
            style={{ border: "2px solid #FD6F00", color: "#FD6F00" }}
          >
            <FiDownload /> View Resume
          </a>
        </div>
      </div>
      <div className="col-md-6 text-center order-1 order-md-2 position-relative d-flex align-items-center justify-content-center">
        <div
          className="circle position-relative"
          style={{
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            top: "10%",
          }}
        >
          <img src="/images/pintu.png" alt="profile" className="mt-5 profile" />
        </div>
      </div>
    </div>
  );
};

export default Introduction;
