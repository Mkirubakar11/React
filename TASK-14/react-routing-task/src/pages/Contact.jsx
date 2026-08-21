function Contact() {
  return (
    <section className="contact-page">

      <div className="contact-heading">
        <p className="small-title">GET IN TOUCH</p>

        <h1>Let's Start a Conversation</h1>

        <p>
          Have a question about our products or need help choosing
          the right smartphone? Our team is here to help you.
        </p>
      </div>

      <div className="contact-layout">

        {/* Contact Information */}
        <div className="contact-info-card">

          <div className="contact-info-header">
            <span className="contact-icon">💬</span>

            <div>
              <h2>Let's Talk</h2>
              <p>
                Reach out to us through any of these channels.
              </p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon">📧</span>

            <div>
              <h3>Email</h3>
              <p>support@techstore.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon">📞</span>

            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon">📍</span>

            <div>
              <h3>Location</h3>
              <p>Chennai, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon">🕒</span>

            <div>
              <h3>Business Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 7:00 PM</p>
            </div>
          </div>

        </div>


        {/* Contact Form */}
        <div className="contact-form-card">

          <div className="form-heading">
            <h2>Send Us a Message</h2>

            <p>
              Fill out the form and we'll get back to you shortly.
            </p>
          </div>

          <form>

            <div className="form-row">

              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

            </div>

            <div className="form-group">
              <label>Subject</label>

              <input
                type="text"
                placeholder="Enter subject"
              />
            </div>

            <div className="form-group">
              <label>Message</label>

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message →
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;