
import React from "react";

const cars = [
  {
    name: "Pagani Zonda F",
    year: "2005",
    price: "$1,500,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    description: "An iconic expression of Italian automotive artistry."
  },
  {
    name: "Pagani Zonda R",
    year: "2009",
    price: "$2,500,000",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    description: "Track-focused engineering without compromise."
  },
  {
    name: "Pagani Huayra",
    year: "2011",
    price: "$2,600,000",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=85",
    description: "A remarkable fusion of technology and beauty."
  },
  {
    name: "Pagani Huayra Roadster",
    year: "2017",
    price: "$3,000,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
    description: "Open-air driving with extraordinary performance."
  },
  {
    name: "Pagani Huayra BC",
    year: "2016",
    price: "$2,800,000",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=85",
    description: "A tribute to lightweight design and precision."
  },
  {
    name: "Pagani Huayra R",
    year: "2021",
    price: "$3,100,000",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=85",
    description: "A racing-inspired masterpiece built for the track."
  },
  {
    name: "Pagani Utopia",
    year: "2022",
    price: "$2,500,000",
    image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=900&q=85",
    description: "A new chapter in timeless automotive design."
  },
  {
    name: "Pagani Utopia Roadster",
    year: "2024",
    price: "$3,400,000",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=900&q=85",
    description: "Freedom, elegance and performance in one creation."
  },
  {
    name: "Pagani Imola",
    year: "2020",
    price: "$5,400,000",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
    description: "Extreme aerodynamic engineering and exclusivity."
  },
  {
    name: "Pagani Huayra Codalunga",
    year: "2022",
    price: "$7,400,000",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=85",
    description: "An exclusive long-tail design inspired by the past."
  }
];

const VehiPrice = () => {
  return (
    <main className="pagani-cars">

      {/* PAGE HERO */}
      <section className="cars-hero">
        <div className="cars-hero-content">
          <span>THE PAGANI COLLECTION</span>
          <h1>BEAUTY IN<br /><strong>MOTION.</strong></h1>
          <p>
            Discover extraordinary machines where
            performance, craftsmanship and art become one.
          </p>
          <a href="#collection" className="cars-hero-btn">
            EXPLORE COLLECTION
          </a>
        </div>
      </section>

      {/* COLLECTION INTRO */}
      <section className="collection-heading" id="collection">
        <span>EXCLUSIVE AUTOMOBILES</span>
        <h2>THE <strong>COLLECTION</strong></h2>
        <p>
          Every Pagani tells a story of innovation,
          passion and exceptional craftsmanship.
          Discover the machines that define our legacy.
        </p>
      </section>

      {/* CAR COLLECTION */}
      <section className="cars-grid">
        {cars.map((car, index) => (
          <article className="car-card" key={car.name}>

            <div className="car-image">
              <img src={car.image} alt={car.name} />
              <span className="car-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="car-year">{car.year}</span>
            </div>

            <div className="car-details">
              <span className="car-label">PAGANI AUTOMOBILI</span>
              <h3>{car.name}</h3>
              <p>{car.description}</p>

              <div className="car-price">
                <span>ESTIMATED PRICE</span>
                <h4>{car.price}</h4>
              </div>

              <a
                className="buy-car-btn"
                href={`/contact?model=${encodeURIComponent(car.name)}`}
              >
                ENQUIRE / BUY <span>→</span>
              </a>
            </div>

          </article>
        ))}
      </section>

      {/* BOTTOM CTA */}
      <section className="cars-cta">
        <span>YOUR NEXT MASTERPIECE AWAITS</span>
        <h2>EXPERIENCE THE<br /><strong>EXTRAORDINARY.</strong></h2>
        <p>
          Contact our team for availability,
          specifications and private enquiries.
        </p>
        <a href="/contact" className="cars-hero-btn">
          CONTACT OUR TEAM
        </a>
      </section>

    </main>
  );
};

export default VehiPrice;
