const skills = [
  { name: "Python / XML (Odoo modules)", level: 90 },
  { name: "Odoo (v15 – v17)",            level: 88 },
  { name: "QWeb Reports & PDF",          level: 82 },
  { name: "HTTP Controllers & API",      level: 80 },
  { name: "Frontend (OWL, HTML, JS)",    level: 75 },
  { name: "Django",                      level: 75 },
  { name: "React",                       level: 70 },
  { name: "Security & ACL (Odoo)",       level: 78 },
  { name: "Git / GitHub / Agile",        level: 85 },
  { name: "PostgreSQL",                  level: 65 },
];

function Skills() {
  return (
    <section id="skills" className="py-5">
      <div className="container">
        <h2 className="section-title text-center mb-5">Skills</h2>
        <div className="row justify-content-center">
          <div className="col-lg-7">
            {skills.map(skill => (
              <div key={skill.name} className="mb-3 fade-in">
                <div className="d-flex justify-content-between mb-1">
                  <span className="fw-semibold">{skill.name}</span>
                  <span className="text-muted">{skill.level}%</span>
                </div>
                <div className="progress" style={{ height: "10px", borderRadius: "8px" }}>
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${skill.level}%`, background: "#6c63ff", borderRadius: "8px" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
