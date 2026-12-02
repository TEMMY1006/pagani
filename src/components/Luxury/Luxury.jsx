
import React from "react";

const paganiCars = [
  {
    name: "PAGANI ZONDA",
    model: "Zonda C12",
    year: "1999",
    image: "/images/zonda.jpg",
    history:
      "The Zonda was the first production car created by Pagani Automobili. Horacio Pagani developed it after years of working in automotive engineering and pursuing his dream of building an extraordinary supercar. It made its public debut at the 1999 Geneva Motor Show.",
    highlight: "The beginning of the Pagani legend"
  },
  {
    name: "PAGANI ZONDA F",
    model: "Zonda F",
    year: "2005",
    image: "/images/zonda-f.jpg",
    history:
      "Named in honour of Formula One champion Juan Manuel Fangio, the Zonda F developed the original Zonda concept with improved performance, refined engineering and distinctive craftsmanship.",
    highlight: "Inspired by motorsport excellence"
  },
  {
    name: "PAGANI HUAYRA",
    model: "Huayra",
    year: "2011",
    image: "/images/huayra.jpg",
    history:
      "The Huayra followed the Zonda as Pagani's next major creation. Named after Huayra-Tata, an Andean wind deity, it introduced advanced aerodynamic technology and active aerodynamic components.",
    highlight: "Inspired by the power of the wind"
  },
  {
    name: "PAGANI HUAYRA BC",
    model: "Huayra BC",
    year: "2016",
    image: "/images/huayra-bc.jpg",
    history:
      "The Huayra BC was created as a more focused and performance-oriented version of the Huayra. Its name honours Benny Caiola, a close friend of Horacio Pagani and one of the company's earliest customers.",
    highlight: "A tribute to Benny Caiola"
  },
  {
    name: "PAGANI HUAYRA ROADSTER",
    model: "Huayra Roadster",
    year: "2017",
    image: "/images/huayra-roadster.jpg",
    history:
      "The Huayra Roadster brought open-top driving to the Huayra family. Pagani engineers worked to combine an open-air experience with sophisticated engineering and structural performance.",
    highlight: "Open-top Italian craftsmanship"
  },
  {
    name: "PAGANI IMOLA",
    model: "Imola",
    year: "2020",
    image: "/images/imola.jpg",
    history:
      "The Pagani Imola was developed through extensive testing at the famous Imola circuit in Italy. It represents Pagani's dedication to aerodynamic development, performance and technical refinement.",
    highlight: "Born from the racetrack"
  },
  {
    name: "PAGANI HUAYRA R",
    model: "Huayra R",
    year: "2021",
    image: "/images/huayra-r.jpg",
    history:
      "The Huayra R is a track-focused creation developed around Pagani's passion for naturally aspirated engines and racing technology. It was designed specifically for circuit driving.",
    highlight: "A track-focused masterpiece"
  },
  {
    name: "PAGANI UTOPIA",
    model: "Utopia",
    year: "2022",
    image: "/images/utopia.jpg",
    history:
      "The Utopia represents Pagani's vision of combining timeless design, mechanical engagement and advanced engineering. Its development focused on preserving the emotional experience of driving.",
    highlight: "A vision of timeless perfection"
  },
  {
    name: "PAGANI UTOPIA ROADSTER",
    model: "Utopia Roadster",
    year: "2024",
    image: "/images/utopia-roadster.jpg",
    history:
      "The Utopia Roadster brings the Utopia philosophy into an open-top design. It combines sculptural styling, handcrafted details and the driving experience associated with Pagani.",
    highlight: "The Utopia without boundaries"
  },
  {
    name: "PAGANI CODALUNGA",
    model: "Huayra Codalunga",
    year: "2022",
    image: "/images/codalunga.jpg",
    history:
      "The Huayra Codalunga was inspired by long-tail racing cars of the 1960s. Its elegant extended bodywork was developed through a collaboration between Pagani and a group of devoted customers.",
    highlight: "Inspired by classic long-tail racers"
  }
];

function Luxury() {
  return (
    <main className="pagani-luxury">

      {/* HERO SECTION */}
      <section className="pagani-luxury-hero">
        <div className="pagani-hero-content">
          <span>THE ART OF PAGANI AUTOMOBILI</span>

          <h1>
            A LEGACY OF
            <br />
            <strong>EXCELLENCE</strong>
          </h1>

          <p>
            Discover the extraordinary creations of Pagani.
            Every model tells a story of imagination,
            engineering, art and passion.
          </p>

          <a href="#pagani-models">
            DISCOVER THE COLLECTION
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="pagani-introduction">
        <span>THE PAGANI PHILOSOPHY</span>

        <h2>Where Art Meets Science</h2>

        <p>
          Founded by Horacio Pagani, Pagani Automobili is
          known for combining advanced engineering with
          artistic creativity. Each automobile is developed
          with extraordinary attention to detail, materials
          and craftsmanship.
        </p>
      </section>

      {/* FOUNDER STORY */}
      <section className="pagani-founder">
        <div className="pagani-founder-image">
          <img
            src="/images/horacio-pagani.jpg"
            alt="Horacio Pagani"
            loading="lazy"
          />
        </div>

        <div className="pagani-founder-text">
          <span>THE VISIONARY BEHIND THE BRAND</span>

          <h2>Horacio Pagani</h2>

          <p>
            Horacio Pagani was born in Argentina and developed
            an interest in design and engineering from an early
            age. Inspired by Leonardo da Vinci's relationship
            between art and science, he pursued a career in
            automotive design.
          </p>

          <p>
            After moving to Italy and gaining experience in
            the automotive industry, he established Pagani
            Automobili. His vision was to create cars that
            could be appreciated as both engineering
            achievements and works of art.
          </p>

          <h3>"Art and Science"</h3>
        </div>
      </section>

      {/* CAR COLLECTION */}
      <section className="pagani-models" id="pagani-models">

        <div className="pagani-models-heading">
          <span>THE PAGANI COLLECTION</span>
          <h2>LEGENDARY CREATIONS</h2>
          <p>
            Explore the remarkable models that have shaped
            the Pagani automotive story.
          </p>
        </div>

        <div className="pagani-model-grid">

          {paganiCars.map((car, index) => (
            <article className="pagani-model-card" key={car.model}>

              <div className="pagani-model-image">
                <img
                  src={car.image}
                  alt={car.model}
                  loading="lazy"
                />

                <span className="pagani-model-number">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
              </div>

              <div className="pagani-model-info">

                <span className="pagani-model-year">
                  {car.year}
                </span>

                <h3>{car.name}</h3>

                <h4>{car.highlight}</h4>

                <p>{car.history}</p>

              </div>

            </article>
          ))}

        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="pagani-closing">
        <span>PAGANI AUTOMOBILI</span>

        <h2>NOT JUST A CAR. A WORK OF ART.</h2>

        <p>
          A philosophy built on passion, innovation,
          craftsmanship and the pursuit of perfection.
        </p>
      </section>

    </main>
  );
}

export default Luxury;
