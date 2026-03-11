import { useEffect } from 'react';
import './App.css';
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section id="hero" className="hero-section d-flex align-items-center justify-content-center text-center text-white">
        <div>
          <img
            src="/images/profile.jpg"
            alt="Ichraf Jarroudi"
            className="hero-profile-pic mb-4"
          />
          <h1 className="display-3 fw-bold">Ichraf Jarroudi</h1>
          <h2 className="fs-4 mb-3" style={{ color: "#b0aaff" }}>Odoo &amp; Web Developer</h2>
          <p className="lead mb-4">Custom Odoo modules • API Integration • ERP Deployment</p>
          <div className="d-flex justify-content-center gap-2 flex-wrap mb-4">
            {["Python", "Odoo", "QWeb", "Django", "React", "Git"].map(tag => (
              <span key={tag} className="badge rounded-pill" style={{ background: "#6c63ff", fontSize: "0.9rem", padding: "8px 16px" }}>{tag}</span>
            ))}
          </div>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <a href="#about" className="btn btn-outline-light px-4">Discover my work ↓</a>
            <a
              href="/assets/cv/Ichraf_Jarroudi_CV_FR.pdf"
              download
              className="btn px-4 fw-semibold"
              style={{ background: "#6c63ff", color: "white" }}
            >
              📄 CV (FR)
            </a>
            <a
              href="/assets/cv/Ichraf_Jarroudi_CV_ENG.pdf"
              download
              className="btn btn-outline-light px-4"
            >
              📄 CV (EN)
            </a>
          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}

export default App;