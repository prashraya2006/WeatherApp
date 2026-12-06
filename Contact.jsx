import { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  };

  return (
    <section className="content-page">
      <div className="contact-card">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Contact Us</h1>

        <p className="page-intro">
          Have a question or suggestion? Send us a message.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Write your message..."
              required
            />
          </div>

          <button type="submit" className="primary-button">
            Send Message
          </button>

          {submitted && (
            <p className="success-message" role="status">
              Thank you! Your message has been submitted.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;