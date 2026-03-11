const experiences = [
  {
    period: "2023 – Présent",
    role: "Odoo / ERP Developer",
    company: "CTT",
    description:
      "Development and maintenance of custom Odoo modules. ERP integration, QWeb Reports, HTTP controllers and access management (ACL, record rules).",
    color: "#6c63ff",
    badge: "Currently",
  },
  {
    period: "Internship",
    role: "Web Developer Intern",
    company: "Inovup",
    description:
      "Web development internship: UI design and integration, participation in team technical projects.",
    color: "#4ecdc4",
  },
  {
    period: "Internship",
    role: "Web Developer Intern",
    company: "Tunisie Telecom",
    description:
      "Web development internship within the IT department of Tunisie Telecom.",
    color: "#f7b731",
  },
];

function Experience() {
  return (
    <section id="experience" className="py-5">
      <div className="container">
        <h2 className="section-title text-center mb-5">Experience</h2>
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="timeline">
              {experiences.map((exp, i) => (
                <div key={i} className="timeline-item fade-in">
                  <div
                    className="timeline-dot"
                    style={{ background: exp.color, boxShadow: `0 0 0 3px ${exp.color}40` }}
                  />
                  <div className="card border-0 shadow-sm p-3">
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-1">
                      <div>
                        <h5 className="fw-bold mb-0">{exp.role}</h5>
                        <span className="text-muted small fw-semibold">{exp.company}</span>
                      </div>
                      <div className="d-flex flex-column align-items-end gap-1">
                        <span
                          className="badge rounded-pill"
                          style={{ background: exp.color, fontSize: "0.75rem", padding: "6px 12px", whiteSpace: "nowrap" }}
                        >
                          {exp.period}
                        </span>
                        {exp.badge && (
                          <span className="badge rounded-pill bg-success" style={{ fontSize: "0.7rem" }}>
                            ● {exp.badge}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-muted mb-0 mt-2 small">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
