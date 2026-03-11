const projects = [
  {
    title: "Voucher Generator",
    tech: "Odoo",
    description: "Odoo module for automatic customer voucher generation with QR code, unique code creation, PDF reporting, and management interface.",
    icon: "🎟️",
    github: "https://github.com/ichraf-jarroudi/voucher_generator",
    status: "public",
  },
  {
    title: "IT Asset Management",
    tech: "Odoo",
    description: "Odoo module to manage company IT assets: categories, brands, serial numbers, warranty & maintenance tracking, Kanban/Graph/Form views, Chatter integration.",
    icon: "🖥️",
    github: "https://github.com/ichraf-jarroudi/it_asset_management",
    status: "public",
  },
  {
    title: "OCR Document Reader",
    tech: "Python · Odoo",
    description: "Module that reads scanned documents and automatically imports extracted data into Odoo. Developed in a professional context.",
    icon: "📄",
    github: null,
    status: "private",
  },
  {
    title: "BookingHub Gateway",
    tech: "Django · REST API",
    description: "Tourism booking management API Gateway with JWT authentication and multi-provider integration. Professional project.",
    icon: "🧳",
    github: null,
    status: "private",
  },
  {
    title: "Excursions CG",
    tech: "Odoo · Python",
    description: "Excursion and tourism operations management module: circuits, guides, payments and reports. Developed for a professional client.",
    icon: "🗺️",
    github: null,
    status: "private",
  },
  {
    title: "Portfolio React",
    tech: "React · Bootstrap",
    description: "This portfolio! Built with React, Bootstrap 5 and CSS animations to showcase my skills and projects.",
    icon: "💻",
    github: "https://github.com/ichraf-jarroudi",
    status: "public",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="section-title text-center mb-5">Projects</h2>
        <div className="row g-4 justify-content-center">
          {projects.map(p => (
            <div key={p.title} className="col-md-4 fade-in">
              <div className="card h-100 border-0 shadow-sm project-card">
                <div className="card-body text-center p-4">
                  <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>{p.icon}</div>
                  <h5 className="card-title fw-bold">{p.title}</h5>
                  <div className="d-flex justify-content-center gap-2 mb-3 flex-wrap">
                    <span className="badge" style={{ background: "#6c63ff" }}>{p.tech}</span>
                    {p.status === "public" ? (
                      <span className="badge bg-success">🔓 Public</span>
                    ) : (
                      <span className="badge bg-secondary">🔒 Private</span>
                    )}
                  </div>
                  <p className="card-text text-muted">{p.description}</p>
                  {p.github ? (
                    <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-secondary mt-2">
                      🐙 View on GitHub
                    </a>
                  ) : (
                    <span className="text-muted small fst-italic">Professional project — code not public</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;