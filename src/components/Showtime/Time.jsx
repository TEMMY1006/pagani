
import React from "react";

const events = [
  {
    day: "12",
    month: "JAN",
    year: "2027",
    time: "10:00 AM – 5:00 PM",
    title: "Pagani Hypercar Exhibition",
    location: "Modena, Italy",
    category: "CAR EXHIBITION",
    description:
      "Discover the extraordinary design, engineering and craftsmanship behind the Pagani Zonda, Huayra and Utopia.",
    image: "/images/showtime-exhibition.jpg"
  },
  {
    day: "20",
    month: "FEB",
    year: "2027",
    time: "11:00 AM – 6:00 PM",
    title: "The Art of Pagani",
    location: "Milan, Italy",
    category: "DESIGN SHOWCASE",
    description:
      "Explore the relationship between art and science through the design philosophy and creative vision of Pagani Automobili.",
    image: "/images/showtime-art.jpg"
  },
  {
    day: "15",
    month: "MAR",
    year: "2027",
    time: "9:00 AM – 4:00 PM",
    title: "Pagani Performance Experience",
    location: "Italy",
    category: "AUTOMOTIVE SHOWCASE",
    description:
      "An exhibition celebrating the engineering, aerodynamic innovation and performance philosophy of Pagani hypercars.",
    image: "/images/showtime-performance.jpg"
  },
  {
    day: "08",
    month: "APR",
    year: "2027",
    time: "10:00 AM – 5:00 PM",
    title: "Zonda and Huayra Heritage",
    location: "Modena, Italy",
    category: "BRAND EXPERIENCE",
    description:
      "Take a closer look at two iconic Pagani model families and discover their contribution to the brand's history.",
    image: "/images/showtime-heritage.jpg"
  }
];

function Time() {
  return (
    <main className="showtimes-page">

      {/* HERO */}
      <section className="showtimes-hero">
        <div className="showtimes-hero-content">
          <span>EXPERIENCE THE PAGANI WORLD</span>

          <h1>
            PAGANI
            <br />
            <strong>SHOWTIMES</strong>
          </h1>

          <p>
            Discover exclusive automotive exhibitions,
            design showcases and experiences celebrating
            the extraordinary world of Pagani.
          </p>

          <a href="#upcoming-events">
            EXPLORE EVENTS
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="showtimes-intro">
        <span>THE EXPERIENCE</span>

        <h2>More Than a Showcase</h2>

        <p>
          Step into the world of Pagani and experience
          the beauty of handcrafted hypercars, innovative
          engineering and extraordinary automotive design.
          Every showcase celebrates the passion behind
          the Pagani name.
        </p>
      </section>

      {/* UPCOMING EVENTS */}
      <section
        className="showtimes-events"
        id="upcoming-events"
      >
        <div className="showtimes-heading">
          <span>DISCOVER WHAT'S NEXT</span>
          <h2>UPCOMING SHOWTIMES</h2>
          <p>
            Explore our sample schedule of Pagani-themed
            automotive experiences.
          </p>
        </div>

        <div className="showtimes-list">

          {events.map((event, index) => (
            <article
              className="showtime-card"
              key={event.title}
            >

              <div className="showtime-image">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                />

                <span className="showtime-number">
                  0{index + 1}
                </span>
              </div>

              <div className="showtime-date">
                <h3>{event.day}</h3>
                <span>{event.month}</span>
                <small>{event.year}</small>
              </div>

              <div className="showtime-details">

                <span className="showtime-category">
                  {event.category}
                </span>

                <h2>{event.title}</h2>

                <p>{event.description}</p>

                <div className="showtime-meta">
                  <span>
                    <i className="bi bi-clock"></i>
                    {event.time}
                  </span>

                  <span>
                    <i className="bi bi-geo-alt"></i>
                    {event.location}
                  </span>
                </div>

              </div>

            </article>
          ))}

        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="showtimes-experience">

        <div className="showtimes-experience-content">
          <span>DISCOVER THE PAGANI UNIVERSE</span>

          <h2>WHERE ART MEETS SCIENCE</h2>

          <p>
            Every Pagani creation tells a story of
            imagination, precision and passion.
            Experience the philosophy that transforms
            extraordinary ideas into automotive art.
          </p>

          <a
            href="https://www.pagani.com/press/"
            target="_blank"
            rel="noreferrer"
          >
            EXPLORE PAGANI NEWS
          </a>
        </div>

      </section>

      {/* FOOTER MESSAGE */}
      <section className="showtimes-footer">
        <h2>THE PAGANI EXPERIENCE</h2>

        <p>
          A celebration of beauty, innovation and
          automotive excellence.
        </p>
      </section>

    </main>
  );
}

export default Time;
