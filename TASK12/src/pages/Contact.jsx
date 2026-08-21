function Contact() {
  return (
    <section className="page-container">

      <div className="page-card">

        <p className="small-title">
          CONTACT US
        </p>

        <h1>Get In Touch</h1>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;