
import React from "react";

const cars = [
  {
    name: "Pagani Zonda F",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Zonda R",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Huayra",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Huayra BC",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Huayra Roadster",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Huayra R",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Utopia",
    image: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Utopia Roadster",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Imola",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Pagani Huayra Codalunga",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85"
  }
];

const Show = () => {
  return (
    <section className="pagani-gallery">

      <div className="gallery-heading">
        <span>THE ART OF AUTOMOTIVE EXCELLENCE</span>
        <h1>OUR <strong>COLLECTION</strong></h1>
      </div>

      <div className="gallery-grid">
        {cars.map((car, index) => (
          <div className="gallery-card" key={car.name}>
            <div className="gallery-image">
              <img src={car.image} alt={car.name} />
              <span className="gallery-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h2>{car.name}</h2>
            <div className="gallery-line"></div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Show;
