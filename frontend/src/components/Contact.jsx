
import { useState } from "react";
import emailjs from "@emailjs/browser";
import API from "../services/api";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);
      setStatus("");
      setSuccess(false);

      // Send email using EmailJS
      await emailjs.send(
        "service_7nm99s8",
        "template_esgzsmz",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message
        },
        "opQJOFkZEJ1ygkN5J"
      );

      // Try saving the message in the existing database
      let databaseSaved = false;

      try {
        await API.post("/contacts", formData);
        databaseSaved = true;
      } catch (dbError) {
        console.error("Database save failed:", dbError);
      }

      setSuccess(true);

      setStatus(
        databaseSaved
          ? "Message sent successfully! Thank you for contacting me."
          : "Email sent successfully! Database save was unsuccessful."
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("EmailJS error:", error);

      setSuccess(false);
      setStatus(
        "Unable to send message. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact-section" id="contact">

      <div className="section-heading">
        <p>LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>

        <p className="contact-subtitle">
          Have an opportunity or project in mind?
          Let's discuss!
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's work together!</h3>

          <p>
            I'm interested in learning, collaborating
            and exploring new opportunities in software
            development.
          </p>

          <div className="contact-detail">
            <span>📧</span>
            <div>
              <h4>Email</h4>
              <a href="mailto:smalathi7227@gmail.com">
                smalathi7227@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <span>💻</span>
            <div>
              <h4>GitHub</h4>
              <a
                href="https://github.com/Malathi2307"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Malathi2307
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <span>💼</span>
            <div>
              <h4>LinkedIn</h4>
              <a
                href="https://linkedin.com/in/malathi-s"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/malathi-s
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h4>Location</h4>
              <p>Virudhunagar, Tamil Nadu</p>
            </div>
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={80}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            maxLength={120}
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
            maxLength={150}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
            minLength={10}
            maxLength={2000}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message ↗"}
          </button>

          {status && (
            <p
              className="form-status"
              style={{
                color: success ? "green" : "red"
              }}
            >
              {status}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;
