
import React, { useState } from "react";
import { Link } from "react-router-dom";

const initialBookings = [
  {
    id: "PAG-2027-001",
    experience: "Pagani Private Viewing",
    model: "Pagani Utopia",
    date: "2027-01-15",
    time: "10:00 AM",
    location: "Modena, Italy",
    status: "Pending",
    description:
      "A private viewing experience featuring the Pagani Utopia."
  },
  {
    id: "PAG-2027-002",
    experience: "Pagani Collection Showcase",
    model: "Pagani Huayra",
    date: "2027-02-20",
    time: "12:00 PM",
    location: "Milan, Italy",
    status: "Confirmed",
    description:
      "An exclusive showcase celebrating Pagani automotive design."
  }
];

function Book() {
  const [bookings, setBookings] = useState(initialBookings);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const filteredBookings = bookings.filter((booking) => {
    if (activeFilter === "All") return true;

    return booking.status === activeFilter;
  });

  const cancelBooking = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Cancelled" }
          : booking
      )
    );

    setSelectedBooking(null);
  };

  return (
    <main className="pagani-bookings">

      {/* HERO */}
      <section className="booking-hero">
        <div className="booking-hero-content">
          <span>PAGANI AUTOMOBILI</span>

          <h1>
            MY <strong>BOOKINGS</strong>
          </h1>

          <p>
            Manage your Pagani experiences, review your
            reservations and discover your upcoming visits.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="booking-intro">
        <span>YOUR PERSONAL EXPERIENCE</span>

        <h2>Every Experience Begins Here</h2>

        <p>
          View your requested Pagani experiences and
          keep track of your reservation information
          from one convenient location.
        </p>
      </section>

      {/* BOOKING DASHBOARD */}
      <section className="booking-dashboard">

        <div className="booking-heading">
          <div>
            <span>RESERVATION MANAGEMENT</span>
            <h2>Booking Dashboard</h2>
          </div>

          <Link to="/showtimes" className="booking-new">
            EXPLORE SHOWTIMES
          </Link>
        </div>

        {/* STATISTICS */}
        <div className="booking-stats">

          <div className="booking-stat">
            <span>TOTAL BOOKINGS</span>
            <h3>{bookings.length}</h3>
          </div>

          <div className="booking-stat">
            <span>CONFIRMED</span>
            <h3>
              {bookings.filter(
                (b) => b.status === "Confirmed"
              ).length}
            </h3>
          </div>

          <div className="booking-stat">
            <span>PENDING</span>
            <h3>
              {bookings.filter(
                (b) => b.status === "Pending"
              ).length}
            </h3>
          </div>

          <div className="booking-stat">
            <span>CANCELLED</span>
            <h3>
              {bookings.filter(
                (b) => b.status === "Cancelled"
              ).length}
            </h3>
          </div>

        </div>

        {/* FILTERS */}
        <div className="booking-filters">

          {["All", "Pending", "Confirmed", "Cancelled"].map(
            (filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "selected" : ""
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            )
          )}

        </div>

        {/* BOOKINGS */}
        <div className="booking-list">

          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (

              <article className="booking-card" key={booking.id}>

                <div className="booking-card-top">
                  <span className="booking-reference">
                    REF: {booking.id}
                  </span>

                  <span
                    className={`booking-status ${booking.status.toLowerCase()}`}
                  >
                    {booking.status}
                  </span>
                </div>

                <div className="booking-card-content">

                  <div className="booking-model">
                    <img
                      src="/images/booking-pagani.jpg"
                      alt="Pagani hypercar"
                    />
                  </div>

                  <div className="booking-information">

                    <span className="booking-category">
                      {booking.experience}
                    </span>

                    <h3>{booking.model}</h3>

                    <p>{booking.description}</p>

                    <div className="booking-details">
                      <span>
                        <strong>Date:</strong> {booking.date}
                      </span>

                      <span>
                        <strong>Time:</strong> {booking.time}
                      </span>

                      <span>
                        <strong>Location:</strong> {booking.location}
                      </span>
                    </div>

                    <div className="booking-actions">

                      <button
                        onClick={() => setSelectedBooking(booking)}
                      >
                        VIEW DETAILS
                      </button>

                      {booking.status !== "Cancelled" && (
                        <button
                          className="booking-cancel"
                          onClick={() => cancelBooking(booking.id)}
                        >
                          CANCEL BOOKING
                        </button>
                      )}

                    </div>

                  </div>

                </div>

              </article>

            ))
          ) : (
            <div className="booking-empty">
              <h3>No Bookings Found</h3>

              <p>
                You currently have no bookings in this category.
              </p>

              <Link to="/showtimes">
                EXPLORE PAGANI EXPERIENCES
              </Link>
            </div>
          )}

        </div>

      </section>

      {/* BOOKING DETAILS MODAL */}
      {selectedBooking && (
        <div
          className="booking-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="booking-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="booking-modal-close"
              onClick={() => setSelectedBooking(null)}
              aria-label="Close booking details"
            >
              ×
            </button>

            <span>BOOKING INFORMATION</span>

            <h2>{selectedBooking.experience}</h2>

            <div className="booking-modal-details">
              <p>
                <strong>Reference:</strong> {selectedBooking.id}
              </p>

              <p>
                <strong>Model:</strong> {selectedBooking.model}
              </p>

              <p>
                <strong>Date:</strong> {selectedBooking.date}
              </p>

              <p>
                <strong>Time:</strong> {selectedBooking.time}
              </p>

              <p>
                <strong>Location:</strong> {selectedBooking.location}
              </p>

              <p>
                <strong>Status:</strong> {selectedBooking.status}
              </p>
            </div>

            <button
              className="booking-modal-button"
              onClick={() => setSelectedBooking(null)}
            >
              CLOSE
            </button>

          </div>
        </div>
      )}

      {/* CLOSING SECTION */}
      <section className="booking-bottom">
        <span>THE PAGANI EXPERIENCE</span>

        <h2>AN EXPERIENCE BEYOND EXPECTATIONS</h2>

        <p>
          Discover the craftsmanship, passion and
          engineering behind every Pagani creation.
        </p>

      </section>

    </main>
  );
}

export default Book;
