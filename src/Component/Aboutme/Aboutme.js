import React, { useEffect, useState } from "react";

// Edit names / scores (out of 10) here.
const SKILL_BARS = [
  { name: "React / Next.js", score: 9 },
  { name: "TypeScript", score: 8 },
  { name: "Node.js / Express", score: 9 },
  { name: "PostgreSQL / Prisma", score: 8 },
  { name: "MongoDB", score: 8 },
  { name: "GIS Mapping (Leaflet / Google Maps / ArcGIS)", score: 8 },
];

const Aboutme = ({ getTheme }) => {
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
      <div className="col-md-6 text-center order-1 order-md-2 align-items-center justify-content-center d-flex flex-column">
        <img
          src="/images/knight.gif"
          alt="profile"
          className="mt-5"
          style={{
            width: "240px",
            minHeight: "200px",
          }}
        />
        <div
          className="btn-group w-100 mt-4"
          role="group"
          aria-label="Basic example"
          data-bs-theme={theme}
        >
          <div
            className="btn btn-primary"
            data-bs-theme={theme}
            style={{ width: "25%" }}
          >
            <h1 className="fw-bold mb-0 mt-2">20+</h1>
            <p className="f-10">SKILLS</p>
          </div>
          <div
            className="btn btn-primary margin-lr-capsule"
            style={{ width: "25%" }}
          >
            <h1 className="fw-bold mb-0 mt-2">10+</h1>
            <p className="f-10">PROJECTS</p>
          </div>
          <div className="btn btn-primary margin-lr-capsule" style={{ width: "25%" }}>
            <h1 className="fw-bold mb-0 mt-2">500+</h1>
            <p className="f-10">DSA PROBLEMS SOLVED</p>
          </div>
          <div className="btn btn-primary" style={{ width: "25%" }}>
            <h1 className="fw-bold mb-0 mt-2">3+ Yrs</h1>
            <p className="f-10">Working Experience</p>
          </div>
        </div>
      </div>
      <div
        className="col-md-6 text-lg-start text-center order-2 order-md-2"
        data-bs-theme={theme}
      >
        <h1 className="fw-normal mt-5 pt-2 fw-bold" data-bs-theme={theme}>
          Why Hire me?
        </h1>
        <p data-bs-theme={theme}>
          I have a proven track record of shipping industry-grade software, from
          multi-tenant enterprise GIS platforms to AI-powered document and event
          platforms. I've eliminated production server errors with optimized
          PostgreSQL queries and caching, designed offline-first sync with
          idempotent write-backs, and integrated Salesforce, Esri ArcGIS, Stripe,
          SendGrid, OpenAI and the Claude API. With 3+ years of professional
          experience, 10+ projects, and 500+ DSA problems solved (LeetCode
          Knight, Codeforces Specialist, CodeChef 4★, HackerRank 5★), I bring
          strong problem-solving and a focus on scalable, high-quality solutions.
        </p>
        {SKILL_BARS.map((bar) => (
          <div className="my-2" key={bar.name}>
            {bar.name}
            <div
              className="progress position-relative overflow-visible bg-white mt-2 h-10"
              role="progressbar"
              aria-label={bar.name}
              aria-valuenow={bar.score * 10}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="progress-bar bg-orange rounded-5 border-none"
                style={{ width: `${bar.score * 10}%` }}
              >
                {bar.score}/10
              </div>
              <div className="red-dot"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Aboutme;
