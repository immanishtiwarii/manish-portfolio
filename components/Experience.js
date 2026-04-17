"use client";
import { useEffect, useRef, useState } from "react";

const experiences = [
  {
    company: "Wikreate Worldwide",
    role: "Senior Front-End Developer",
    period: "July 2023 – Present",
    location: "Noida, India",
    type: "Full-time",
    color: "#6366f1",
    projects: [
      {
        name: "KittySu — Event Management System",
        tech: ["Next.js", "React.js", "React Query", "REST APIs", "CMS"],
        points: [
          "Led frontend architecture of a scalable event management platform using Next.js (public website) and React.js CMS, ensuring high performance, SEO, and long-term maintainability.",
          "Implemented React Query–driven data management, enabling efficient API fetching, caching, background refetching, and consistent state synchronization.",
          "Developed user behavior analytics dashboards to track event traffic, registrations, attendance conversion, and engagement patterns.",
          "Optimized frontend performance using SSR, dynamic imports, memoization, and reusable component patterns.",
        ],
      },
      {
        name: "DR. B. Lal Lab — Clinic Laboratory Booking System",
        tech: ["Next.js", "React.js", "Google Maps API", "LIMS API" , "Payment Gateway"],
        points: [
          "Built a Next.js-based clinic laboratory platform with SSR to enhance SEO, performance, and overall user experience.",
          "Developed a test and package booking system enabling home or lab collections based on real-time location using Google Maps API.",
          "Integrated secure payment gateway and authentication modules for smooth online transactions.",
          "Connected to LIMS API to dynamically fetch real-time test details, improving data accuracy and operational efficiency by 30%.",
        ],
      },
      {
        name: "The Lalit London — Hotel Booking & Experience Platform",
        tech: ["Next.js", "React.js", "REST APIs", "CMS Architecture"],
        points: [
          "Owned end-to-end frontend development for The Lalit London digital platform covering hotel rooms, restaurants, and events.",
          "Designed a modular, scalable frontend architecture ensuring high performance, SEO optimization, and luxury brand-consistent UI/UX.",
          "Built seamless booking journeys including search, availability checks, booking flows, and confirmation states.",
          "Integrated multiple third-party booking APIs handling complex availability flows, pricing rules, and confirmations.",
        ],
      },
    ],
  },
  {
    company: "Born Unicorn Tech Pvt. Ltd.",
    role: "Front-End Developer",
    period: "Aug 2022 – July 2023",
    location: "Gurugram, India",
    type: "Full-time",
    color: "#a855f7",
    projects: [
      {
        name: "E-Commerce Platform with Customizable Combos",
        tech: ["Next.js", "React.js", "Redux"],
        points: [
          "Developed a Next.js-based e-commerce platform with SSR, improving SEO visibility and page performance.",
          "Built a custom CMS using React.js to manage product catalogs, categories, and inventory efficiently.",
          'Engineered a "Build Your Combo" feature with dynamic discount logic and real-time price updates.',
          "Contributed to an omnichannel inventory management system synchronizing stock across Pan-India stores.",
        ],
      },
    ],
  },
  {
    company: "Web Wolf",
    role: "Front-End Developer (Intern)",
    period: "Feb 2021 – March 2022",
    location: "Remote",
    type: "Internship",
    color: "#06b6d4",
    projects: [
      {
        name: "Web Development & UI Engineering",
        tech: ["HTML", "CSS", "Bootstrap", "React.js"],
        points: [
          "Worked extensively with HTML, CSS, and Bootstrap to build responsive, cross-browser compatible web pages.",
          "Developed dynamic user interfaces and reusable component-based architectures with React.js.",
          "Assisted in developing interactive web features, improving user engagement across multiple devices.",
        ],
      },
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeExp, setActiveExp] = useState(0);
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const exp = experiences[activeExp];

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ padding: "8rem 2rem", position: "relative" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "4rem",
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
        >
          <span className="section-label">01. experience</span>
          <div
            style={{
              flex: 1,
              height: "1px",
              background:
                "linear-gradient(90deg, rgba(99,102,241,0.4), transparent)",
            }}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
            opacity: visible ? 1 : 0,
            transition: "all 0.8s 0.2s ease",
          }}
        >
          {/* Company tabs */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            {experiences.map((e, i) => (
              <button
                key={i}
                onClick={() => {
                  setActiveExp(i);
                  setActiveProject(0);
                }}
                style={{
                  background:
                    activeExp === i
                      ? `rgba(${e.color === "#6366f1" ? "99,102,241" : e.color === "#a855f7" ? "168,85,247" : "6,182,212"},0.1)`
                      : "transparent",
                  border: `1px solid ${activeExp === i ? e.color : "transparent"}`,
                  borderLeft: `3px solid ${activeExp === i ? e.color : "rgba(99,102,241,0.1)"}`,
                  borderRadius: "6px",
                  padding: "1rem 1.2rem",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(99,102,241,0.05)")
                }
                onMouseLeave={(ev) =>
                  (ev.currentTarget.style.background =
                    activeExp === i ? `rgba(99,102,241,0.1)` : "transparent")
                }
              >
                <div
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: activeExp === i ? "#e2e2f0" : "#8888aa",
                  }}
                >
                  {e.company}
                </div>
                <div
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "0.65rem",
                    color: activeExp === i ? e.color : "#4a4a6a",
                    marginTop: "2px",
                  }}
                >
                  {e.period}
                </div>
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Role header */}
            <div style={{ marginBottom: "2rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: "Syne, sans-serif",
                      fontWeight: 800,
                      fontSize: "1.4rem",
                      color: "#e2e2f0",
                    }}
                  >
                    {exp.role}
                  </h3>
                  <span
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      color: exp.color,
                      fontSize: "0.85rem",
                    }}
                  >
                    @ {exp.company}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "0.7rem",
                    color: "#8888aa",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "4px",
                  }}
                >
                  <span>{exp.period}</span>
                  <span>📍 {exp.location}</span>
                  <span
                    style={{
                      padding: "2px 8px",
                      border: `1px solid ${exp.color}40`,
                      borderRadius: "3px",
                      color: exp.color,
                      fontSize: "0.65rem",
                    }}
                  >
                    {exp.type}
                  </span>
                </div>
              </div>
            </div>

            {/* Project tabs if multiple */}
            {exp.projects.length > 1 && (
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                  flexWrap: "wrap",
                }}
              >
                {exp.projects.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveProject(i)}
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "0.65rem",
                      padding: "4px 12px",
                      border: `1px solid ${activeProject === i ? exp.color : "rgba(99,102,241,0.2)"}`,
                      borderRadius: "3px",
                      background:
                        activeProject === i ? `${exp.color}15` : "transparent",
                      color: activeProject === i ? exp.color : "#8888aa",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    Project {i + 1}
                  </button>
                ))}
              </div>
            )}

            {/* Project details */}
            {exp.projects[activeProject] && (
              <div>
                <h4
                  style={{
                    fontFamily: "Syne, sans-serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    marginBottom: "0.8rem",
                    color: "#e2e2f0",
                  }}
                >
                  {exp.projects[activeProject].name}
                </h4>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    marginBottom: "1.2rem",
                  }}
                >
                  {exp.projects[activeProject].tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.8rem",
                  }}
                >
                  {exp.projects[activeProject].points.map((point, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        gap: "0.8rem",
                        alignItems: "flex-start",
                      }}
                    >
                      <span
                        style={{
                          color: exp.color,
                          marginTop: "0.3rem",
                          flexShrink: 0,
                        }}
                      >
                        ▸
                      </span>
                      <span
                        style={{
                          color: "#8888aa",
                          fontSize: "0.9rem",
                          lineHeight: 1.7,
                        }}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
