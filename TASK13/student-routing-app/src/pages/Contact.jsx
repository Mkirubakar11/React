function Contact() {
  return (
    <section className="page-container">

      <span className="badge">Contact Us</span>

      <h1>Contact</h1>

      <p className="page-description">
        Get in touch with StudentHub.
      </p>

      <div className="card-grid">

        <div className="content-card">
          <h3>Email</h3>
          <p>studenthub@gmail.com</p>
        </div>

        <div className="content-card">
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="content-card">
          <h3>Location</h3>
          <p>Chennai, Tamil Nadu</p>
        </div>

      </div>

    </section>
  );
}

export default Contact;