function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <h2 className="section-title text-center mb-4">About Me</h2>
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm p-4 text-center fade-in">
              <div className="mb-3">
                <span style={{ fontSize: "3rem" }}>👩‍💻</span>
              </div>
              <p className="lead mb-3">
                Odoo &amp; Web Developer with <strong>2+ years</strong> of experience in
                custom module development, database migration, API integration,
                and ERP solution deployment.
              </p>
              <p className="text-muted mb-2">
                🌍 Open to international mobility and remote work opportunities.
              </p>
              <p className="text-muted mb-0">
                💼 Available for <strong>freelance missions</strong> and full-time opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;