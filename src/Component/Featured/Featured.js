import React, { useEffect, useState } from "react";
import { FiExternalLink } from "react-icons/fi";
import { FeaturedWork } from "../../Utils/Featured";

const ORANGE = "#FD6F00";

const Featured = ({ getTheme }) => {
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    setTheme(getTheme);
  }, [getTheme]);

  const isDark = theme === "dark";
  const cardBg = isDark ? "#262b36" : "#f5f7fb";
  const muted = isDark ? "#bfbaba" : "#555";

  return (
    <div className="position-relative py-5 m-auto px-3" style={{ maxWidth: "1180px" }}>
      <div className={`text-center ${!isDark ? "text-dark-blue" : ""}`}>
        <h1 className="pt-4 fw-bold m-0">Featured Work</h1>
        <p className="mt-2" style={{ color: muted }}>
          Production platforms I build professionally. Both are live.
        </p>
      </div>

      <div className="row g-4 mt-2">
        {FeaturedWork.map((item) => (
          <div className="col-lg-6 d-flex" key={item._id}>
            <div
              className="w-100 rounded-4 overflow-hidden d-flex flex-column"
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "#e3e6ee"}`,
                boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
              }}
            >
              {/* Banner: screenshot if provided, otherwise a gradient with the title */}
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "100%", height: "220px", objectFit: "cover", objectPosition: "top" }}
                />
              ) : (
                <div
                  className="d-flex flex-column justify-content-center px-4"
                  style={{ background: item.gradient, height: "160px", color: item.bannerText || "#fff" }}
                >
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={`${item.title} logo`}
                      style={{ height: "56px", maxWidth: "100%", objectFit: "contain", alignSelf: "flex-start" }}
                    />
                  ) : (
                    <h2 className="fw-bold m-0 ff-popins">{item.title}</h2>
                  )}
                  <div className="mt-2" style={{ fontSize: "14px", opacity: 0.9 }}>{item.tagline}</div>
                </div>
              )}

              <div className="p-4 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                  <div>
                    {(item.image || item.logo) && <h3 className="fw-bold m-0 ff-popins">{item.title}</h3>}
                    <div style={{ color: ORANGE, fontSize: "14px" }} className="fw-semibold">
                      {item.role}
                    </div>
                    <div style={{ color: muted, fontSize: "12px" }}>
                      {item.company}{item.date ? ` · ${item.date}` : ""}
                    </div>
                  </div>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm primary-button border-0 rounded-2 d-inline-flex align-items-center gap-1"
                  >
                    Live site <FiExternalLink />
                  </a>
                </div>

                <p className="mt-3 mb-2" style={{ fontSize: "14px" }}>
                  {item.description}
                </p>

                {item.stats.length > 0 && (
                  <div className="d-flex flex-wrap gap-2 my-2">
                    {item.stats.map((s) => (
                      <div
                        key={s.label}
                        className="rounded-3 px-3 py-2 text-center"
                        style={{ backgroundColor: isDark ? "#1E1E1E" : "#fff", minWidth: "80px" }}
                      >
                        <div className="fw-bold" style={{ color: ORANGE, fontSize: "18px" }}>
                          {s.value}
                        </div>
                        <div style={{ fontSize: "11px", color: muted }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="mt-2 ps-3" style={{ fontSize: "13px", color: muted }}>
                  {item.highlights.map((h, i) => (
                    <li key={i} className="mb-1">
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="d-flex flex-wrap gap-2 mt-auto pt-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-pill px-2 py-1"
                      style={{
                        fontSize: "11px",
                        border: `1px solid ${ORANGE}`,
                        color: isDark ? "#fff" : "#1E1E1E",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;
