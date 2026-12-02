
import React, { useState } from "react";

function Pol() {
  const [activeSection, setActiveSection] = useState(0);

  const policySections = [
    {
      title: "1. Introduction",
      content: `This Cancellation Policy explains the general procedures for requesting cancellations of bookings made through this website. Please review the terms carefully before submitting a booking request.`
    },
    {
      title: "2. Cancellation Requests",
      content: `Customers who wish to cancel a booking should contact our support team through the Contact Us or Booking Assistance page. Please provide your full name, email address, and booking reference to help identify the reservation.`
    },
    {
      title: "3. Cancellation Timeframes",
      content: `Cancellation deadlines may depend on the type of experience or reservation. Any applicable cancellation deadline should be clearly communicated before a booking is confirmed.`
    },
    {
      title: "4. Refund Policy",
      content: `Refund eligibility depends on the terms communicated for the specific booking. Where a refund is approved, the customer should be informed of the expected processing procedure and timeframe.`
    },
    {
      title: "5. Changes to Bookings",
      content: `Customers who wish to change their booking date, time, or other details should submit a request through our Booking Assistance page. Changes are subject to availability and confirmation.`
    },
    {
      title: "6. Cancellations by the Website",
      content: `In circumstances where an experience or booking cannot proceed, affected customers should be contacted using the details provided during the booking process. Available alternatives or refund arrangements should be communicated clearly.`
    },
    {
      title: "7. No-Show Policy",
      content: `Customers should arrive at the agreed time for their confirmed experience. Any consequences of missing a reservation without prior notice should be communicated in the specific booking terms.`
    },
    {
      title: "8. Policy Updates",
      content: `We reserve the right to update this policy when necessary. Changes will be published on this page, and customers should review the policy before making a new booking.`
    }
  ];

  const toggleSection = (index) => {
    setActiveSection(activeSection === index ? null : index);
  };

  return (
    <div className="cancellation-page">

      {/* HERO SECTION */}
      <section className="cancellation-hero">
        <div className="cancellation-hero-content">
          <span>BOOKING INFORMATION</span>
          <h1>Cancellation Policy</h1>
          <p>
            Clear information about cancellations,
            booking changes, and refund procedures.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="cancellation-intro">
        <span>YOUR BOOKING MATTERS</span>
        <h2>Our Cancellation Guidelines</h2>
        <p>
          We understand that plans can change. This page
          provides general information to help customers
          understand the cancellation process for bookings
          made through our website.
        </p>
      </section>

      {/* IMPORTANT NOTICE */}
      <section className="cancellation-notice">
        <div className="notice-icon">!</div>
        <div>
          <h3>Important Information</h3>
          <p>
            Please check the specific terms provided with
            your booking confirmation. Cancellation and
            refund conditions may differ depending on the
            experience or reservation.
          </p>
        </div>
      </section>

      {/* POLICY SECTIONS */}
      <section className="cancellation-content">

        <div className="cancellation-sidebar">
          <h3>Policy Contents</h3>

          {policySections.map((section, index) => (
            <button
              key={index}
              className={
                activeSection === index ? "selected" : ""
              }
              onClick={() => toggleSection(index)}
            >
              {section.title}
            </button>
          ))}
        </div>

        <div className="cancellation-details">
          {activeSection !== null ? (
            <>
              <span>POLICY DETAILS</span>
              <h2>{policySections[activeSection].title}</h2>
              <p>{policySections[activeSection].content}</p>

              <div className="policy-navigation">
                <button
                  disabled={activeSection === 0}
                  onClick={() =>
                    setActiveSection(activeSection - 1)
                  }
                >
                  PREVIOUS
                </button>

                <button
                  disabled={
                    activeSection === policySections.length - 1
                  }
                  onClick={() =>
                    setActiveSection(activeSection + 1)
                  }
                >
                  NEXT
                </button>
              </div>
            </>
          ) : (
            <div className="policy-empty">
              <h2>Select a Policy Section</h2>
              <p>
                Choose a section from the policy contents
                to read more information.
              </p>
            </div>
          )}
        </div>

      </section>

      {/* CANCELLATION PROCESS */}
      <section className="cancellation-process">
        <div className="cancellation-process-heading">
          <span>NEED TO CANCEL?</span>
          <h2>How to Request a Cancellation</h2>
          <p>Follow these simple steps to submit your request.</p>
        </div>

        <div className="cancellation-steps">

          <div className="cancellation-step">
            <span>01</span>
            <h3>Locate Your Booking</h3>
            <p>
              Find your booking confirmation and reference number.
            </p>
          </div>

          <div className="cancellation-step">
            <span>02</span>
            <h3>Contact Our Team</h3>
            <p>
              Visit the Booking Assistance page and explain
              your cancellation request.
            </p>
          </div>

          <div className="cancellation-step">
            <span>03</span>
            <h3>Await Confirmation</h3>
            <p>
              Wait for a response confirming the status
              and any applicable arrangements.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="cancellation-contact">
        <span>WE ARE HERE TO HELP</span>
        <h2>Need Assistance With Your Booking?</h2>
        <p>
          If you have questions about cancellation or
          booking changes, our assistance page can guide you.
        </p>

        <div className="cancellation-buttons">
          <a href="/booking-assistance">BOOKING ASSISTANCE</a>
          <a href="/contact" className="secondary-btn">CONTACT US</a>
        </div>
      </section>

    </div>
  );
}

export default Pol;
