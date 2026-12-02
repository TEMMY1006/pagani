
import React, { useState } from "react";

function Assist() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    bookingReference: "",
    assistanceType: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.assistanceType ||
      !formData.message
    ) {
      alert("Please complete all required fields.");
      return;
    }

    const subject = encodeURIComponent("Pagani Booking Assistance Request");

    const body = encodeURIComponent(`
Name: ${formData.fullName}
Email: ${formData.email}
Booking Reference: ${formData.bookingReference || "Not provided"}
Assistance Type: ${formData.assistanceType}

Message:
${formData.message}
    `);

    window.location.href =
      `mailto:your-email@example.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <div className="booking-assistance-page">

      {/* HERO SECTION */}
      <section className="assistance-hero">
        <div className="assistance-hero-content">
          <span>PERSONALISED SUPPORT</span>
          <h1>Booking Assistance</h1>
          <p>
            We're here to help make your Pagani experience
            exceptional from the very beginning.
          </p>
          <a href="#assistance-form">REQUEST ASSISTANCE</a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="assistance-intro">
        <span>YOUR EXPERIENCE MATTERS</span>
        <h2>How Can We Help You?</h2>
        <p>
          Whether you need help with an existing booking,
          have questions about an upcoming experience, or
          require further information, our assistance section
          is designed to guide you.
        </p>
      </section>

      {/* ASSISTANCE OPTIONS */}
      <section className="assistance-options">

        <div className="assistance-card">
          <div className="assistance-card-icon">01</div>
          <h3>Booking Enquiries</h3>
          <p>
            Get assistance with booking details,
            availability enquiries, and reservation questions.
          </p>
        </div>

        <div className="assistance-card">
          <div className="assistance-card-icon">02</div>
          <h3>Booking Changes</h3>
          <p>
            Request help with changing your booking
            information or updating your reservation.
          </p>
        </div>

        <div className="assistance-card">
          <div className="assistance-card-icon">03</div>
          <h3>Booking Confirmation</h3>
          <p>
            Ask questions about booking references,
            confirmation details, and reservation status.
          </p>
        </div>

        <div className="assistance-card">
          <div className="assistance-card-icon">04</div>
          <h3>General Support</h3>
          <p>
            Receive guidance about Pagani experiences
            and other booking-related enquiries.
          </p>
        </div>

      </section>

      {/* BOOKING PROCESS */}
      <section className="assistance-process">
        <div className="process-image"></div>

        <div className="process-content">
          <span>HOW IT WORKS</span>
          <h2>Your Booking Journey</h2>

          <div className="process-step">
            <span>01</span>
            <div>
              <h3>Submit Your Request</h3>
              <p>
                Complete the assistance form with your
                details and enquiry.
              </p>
            </div>
          </div>

          <div className="process-step">
            <span>02</span>
            <div>
              <h3>Provide Booking Details</h3>
              <p>
                Include your booking reference if you
                already have a reservation.
              </p>
            </div>
          </div>

          <div className="process-step">
            <span>03</span>
            <div>
              <h3>Receive Assistance</h3>
              <p>
                Your request can be reviewed through the
                contact channel configured for this website.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ASSISTANCE FORM */}
      <section className="assistance-form-section" id="assistance-form">

        <div className="assistance-form-heading">
          <span>WE ARE READY TO HELP</span>
          <h2>Request Booking Assistance</h2>
          <p>
            Fill in the form below to explain how we can assist you.
          </p>
        </div>

        {submitted && (
          <div className="assistance-notice">
            Your email application should open with your
            assistance request. Please send the email to complete
            your enquiry.
          </div>
        )}

        <form className="assistance-form" onSubmit={handleSubmit}>

          <div className="assistance-input-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="assistance-input-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="assistance-input-group">
            <label>Booking Reference</label>
            <input
              type="text"
              name="bookingReference"
              placeholder="Enter your booking reference (if available)"
              value={formData.bookingReference}
              onChange={handleChange}
            />
          </div>

          <div className="assistance-input-group">
            <label>Type of Assistance *</label>
            <select
              name="assistanceType"
              value={formData.assistanceType}
              onChange={handleChange}
              required
            >
              <option value="">Select assistance type</option>
              <option value="Booking Enquiry">Booking Enquiry</option>
              <option value="Change Booking">Change Booking</option>
              <option value="Booking Confirmation">Booking Confirmation</option>
              <option value="Cancellation Enquiry">Cancellation Enquiry</option>
              <option value="General Support">General Support</option>
            </select>
          </div>

          <div className="assistance-input-group full-width">
            <label>Your Message *</label>
            <textarea
              name="message"
              rows="6"
              placeholder="Describe how we can assist you..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="assistance-submit">
            SUBMIT REQUEST
          </button>

        </form>
      </section>

      {/* CONTACT CTA */}
      <section className="assistance-bottom">
        <h2>Need More Information?</h2>
        <p>
          Visit our contact page for additional enquiries
          and information.
        </p>
        <a href="/contact">CONTACT US</a>
      </section>

    </div>
  );
}

export default Assist;
