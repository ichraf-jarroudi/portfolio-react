import { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Your name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    window.location.href =
      `mailto:ichrafjarroudi9@gmail.com?subject=Portfolio – ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0A${encodeURIComponent(form.email)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-5 text-white" style={{ background: "#1a1a2e" }}>
      <div className="container">
        <h2 className="section-title text-center mb-2" style={{ color: "white" }}>Contact</h2>
        <p className="text-secondary text-center mb-5">Available for full-time, freelance or remote positions — get in touch!</p>
        <div className="row justify-content-center">
          <div className="col-lg-6 fade-in">
            {sent ? (
              <div className="alert alert-success text-center fs-5">
                ✅ Thank you! Your mail client will open.
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label text-light">Name *</label>
                  <input
                    type="text"
                    className={`form-control bg-dark text-light border-secondary ${errors.name ? 'is-invalid' : ''}`}
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label text-light">Email *</label>
                  <input
                    type="email"
                    className={`form-control bg-dark text-light border-secondary ${errors.email ? 'is-invalid' : ''}`}
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
                <div className="mb-4">
                  <label className="form-label text-light">Message *</label>
                  <textarea
                    className={`form-control bg-dark text-light border-secondary ${errors.message ? 'is-invalid' : ''}`}
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                  />
                  {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                </div>
                <button
                  type="submit"
                  className="btn w-100 py-2 fw-bold"
                  style={{ background: "#6c63ff", color: "white" }}
                >
                  Send message ✉️
                </button>
              </form>
            )}
          </div>
          <div className="col-lg-4 d-flex flex-column justify-content-center align-items-center gap-3 mt-4 mt-lg-0 fade-in">
            <a href="mailto:ichrafjarroudi9@gmail.com" className="btn btn-outline-light w-100 px-4">
              ✉️ ichrafjarroudi9@gmail.com
            </a>
            <a href="https://github.com/ichraf-jarroudi" target="_blank" rel="noreferrer" className="btn btn-outline-light w-100 px-4">
              🐙 github.com/ichraf-jarroudi
            </a>
            <a href="https://www.linkedin.com/in/jarroudi-ichraf-057957246" target="_blank" rel="noreferrer" className="btn btn-outline-light w-100 px-4">
              💼 LinkedIn
            </a>
            <hr className="w-100 border-secondary" />
            <p className="text-light fw-semibold mb-1">📄 Download my CV</p>
            <img
              src="/images/qr_cv.png"
              alt="QR Code CV"
              style={{ width: "130px", height: "130px", borderRadius: "8px" }}
            />
            <p className="text-secondary small mb-1">Scan to download my CV</p>
            <div className="d-flex gap-2 flex-wrap justify-content-center">
              <a
                href="/assets/cv/Ichraf_Jarroudi_CV_FR.pdf"
                download
                className="btn btn-sm fw-bold"
                style={{ background: "#6c63ff", color: "white" }}
              >
                📄 CV (FR)
              </a>
              <a
                href="/assets/cv/Ichraf_Jarroudi_CV_ENG.pdf"
                download
                className="btn btn-sm btn-outline-light"
              >
                📄 CV (EN)
              </a>
            </div>
          </div>
        </div>
        <p className="mt-5 text-secondary small text-center">© 2026 Ichraf Jarroudi</p>
      </div>
    </section>
  );
}

export default Contact;