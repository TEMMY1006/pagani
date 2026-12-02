
import React, { useState } from "react";

const Cont = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = "your-email@example.com";

    const body = `
Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}
    `;

    window.location.href =
      `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="pagani-contact">

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span>PAGANI AUTOMOBILI</span>
          <h1>LET'S START<br /><strong>A CONVERSATION.</strong></h1>
          <p>
            Every extraordinary journey begins with
            a conversation. We are here to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT INTRO */}
      <section className="contact-intro">
        <span>GET IN TOUCH</span>
        <h2>CONNECT WITH <strong>PAGANI.</strong></h2>
        <p>
          Whether you are interested in our automobiles,
          have a question or would like to make an enquiry,
          our team is ready to assist.
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-container">

        {/* CONTACT DETAILS */}
        <div className="contact-info">
          <span className="contact-label">CONTACT INFORMATION</span>
          <h2>WE WOULD LOVE<br />TO HEAR FROM YOU.</h2>

          <p>
            Reach out to us through any of the
            following channels.
          </p>

          <div className="contact-detail">
            <span>01</span>
            <div>
              <h3>EMAIL</h3>
              <p>info@pagani.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>02</span>
            <div>
              <h3>LOCATION</h3>
              <p>San Cesario sul Panaro, Modena, Italy</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>03</span>
            <div>
              <h3>WEBSITE</h3>
              <p>www.pagani.com</p>
            </div>
          </div>

          <div className="contact-socials">
            <h3>FOLLOW OUR JOURNEY</h3>
            <a href="https://www.instagram.com/paganiautomobili/" target="_blank" rel="noreferrer">INSTAGRAM</a>
            <a href="https://www.facebook.com/PaganiAutomobili/" target="_blank" rel="noreferrer">FACEBOOK</a>
            <a href="https://www.youtube.com/user/PaganiAutomobili" target="_blank" rel="noreferrer">YOUTUBE</a>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-wrapper">
          <span className="contact-label">SEND AN ENQUIRY</span>
          <h2>HOW CAN WE HELP?</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>YOUR FULL NAME</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>EMAIL ADDRESS</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>SUBJECT</label>
              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
              >
                <option value="">Select an enquiry</option>
                <option value="Car Purchase">Car Purchase</option>
                <option value="Car Information">Car Information</option>
                <option value="Partnership">Partnership</option>
                <option value="General Enquiry">General Enquiry</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>YOUR MESSAGE</label>
              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              SEND YOUR MESSAGE <span>→</span>
            </button>

          </form>
        </div>

      </section>

      {/* CLOSING */}
      <section className="contact-closing">
        <span>PAGANI AUTOMOBILI</span>
        <h2>EXCELLENCE BEGINS<br /><strong>WITH A CONNECTION.</strong></h2>
      </section>

    </main>
  );
};

export default Cont;
