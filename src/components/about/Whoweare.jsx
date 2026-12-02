
import React from "react";

const Whoweare = () => {
  return (
    <main className="pagani-about">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-label">PAGANI AUTOMOBILI</span>
          <h1>THE ART OF<br /><span>PERFECTION.</span></h1>
          <p>
            A journey where imagination, engineering
            and Italian craftsmanship become one.
          </p>
          <a href="#who-we-are" className="about-button">
            DISCOVER PAGANI
          </a>
        </div>
        <div className="hero-bottom-text">
          ART • SCIENCE • PASSION
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="who-section" id="who-we-are">
        <div className="who-image">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
            alt="Luxury automobile"
          />
        </div>

        <div className="who-content">
          <span className="about-label">01 — WHO WE ARE</span>
          <h2>WE ARE <span>PAGANI.</span></h2>

          <p>
            Pagani is an Italian automotive company
            founded on the belief that a car can be
            more than a machine. It can be a masterpiece
            of art, science and engineering.
          </p>

          <p>
            Founded by Horacio Pagani, the company
            brings together talented designers,
            engineers and craftspeople to create
            extraordinary hypercars with distinctive
            character and exceptional attention to detail.
          </p>

          <p>
            Every creation reflects a philosophy of
            innovation, individuality and the pursuit
            of perfection.
          </p>

          <div className="who-signature">
            ART MEETS SCIENCE.
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="story-section" id="our-story">
        <div className="story-heading">
          <span className="about-label">02 — OUR STORY</span>
          <h2>A DREAM THAT<br /><span>CHANGED EVERYTHING.</span></h2>
          <p>
            Every masterpiece begins with a dream.
            This is the story behind Pagani.
          </p>
        </div>

        <div className="story-content">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=85"
              alt="Automotive design"
            />
          </div>

          <div className="story-text">
            <h3>THE BEGINNING OF A DREAM</h3>

            <p>
              The Pagani story began in Casilda,
              Argentina, where a young Horacio Pagani
              developed a deep passion for automobiles.
              As a child, he created miniature car models
              and imagined a future in automotive design.
            </p>

            <p>
              His discovery of Leonardo da Vinci's
              philosophy that art and science belong
              together became a defining inspiration
              for his approach to design and engineering.
            </p>

            <h3>THE JOURNEY TO ITALY</h3>

            <p>
              Driven by ambition, Horacio moved to Italy
              and joined Lamborghini, where he developed
              his expertise in advanced materials and
              composite technology.
            </p>

            <h3>THE BIRTH OF PAGANI</h3>

            <p>
              In 1991, he founded Modena Design,
              laying the foundation for his independent
              engineering vision. In 1998, Pagani
              Automobili officially emerged, introducing
              the world to a new philosophy of hypercar
              creation.
            </p>

            <p>
              The Zonda became the beginning of an
              extraordinary legacy, followed by the
              Huayra and Utopia.
            </p>
          </div>
        </div>

        <div className="story-timeline">
          <div>
            <strong>1991</strong>
            <span>Modena Design</span>
          </div>
          <div>
            <strong>1998</strong>
            <span>Pagani Automobili</span>
          </div>
          <div>
            <strong>1999</strong>
            <span>Zonda Debut</span>
          </div>
          <div>
            <strong>2011</strong>
            <span>Huayra</span>
          </div>
          <div>
            <strong>2022</strong>
            <span>Utopia</span>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-vision" id="mission">
        <div className="mv-heading">
          <span className="about-label">03 — OUR PURPOSE</span>
          <h2>OUR MISSION <span>& VISION.</span></h2>
        </div>

        <div className="mv-grid">
          <div className="mv-card">
            <span className="mv-number">01</span>
            <span className="about-label">OUR MISSION</span>
            <h3>CREATING<br />THE EXCEPTIONAL.</h3>
            <p>
              Our mission is to unite art, science
              and advanced engineering to create
              extraordinary automobiles. We pursue
              excellence through creativity, innovation,
              precision and exceptional craftsmanship.
            </p>
          </div>

          <div className="mv-card vision-card">
            <span className="mv-number">02</span>
            <span className="about-label">OUR VISION</span>
            <h3>INSPIRING<br />THE FUTURE.</h3>
            <p>
              Our vision is to continue exploring the
              boundaries of automotive design and
              technology while preserving the artistic
              spirit, individuality and timeless elegance
              that define the Pagani philosophy.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE PAGANI */}
      <section className="why-section" id="why-pagani">
        <div className="why-heading">
          <span className="about-label">04 — THE PAGANI DIFFERENCE</span>
          <h2>WHY CHOOSE <span>PAGANI?</span></h2>
          <p>
            Because extraordinary is never ordinary.
            Discover the values that make every creation
            distinctive.
          </p>
        </div>

        <div className="why-grid">

          <div className="why-card">
            <span>01</span>
            <h3>EXCLUSIVE DESIGN</h3>
            <p>
              Distinctive styling and carefully
              considered details give every Pagani
              creation its own identity.
            </p>
          </div>

          <div className="why-card">
            <span>02</span>
            <h3>ADVANCED ENGINEERING</h3>
            <p>
              Innovative engineering and advanced
              materials bring together strength,
              precision and performance.
            </p>
          </div>

          <div className="why-card">
            <span>03</span>
            <h3>MASTER CRAFTSMANSHIP</h3>
            <p>
              Every detail receives extraordinary
              attention, combining specialist skills
              with artistic expression.
            </p>
          </div>

          <div className="why-card">
            <span>04</span>
            <h3>LIMITED EXCLUSIVITY</h3>
            <p>
              Carefully limited production makes
              Pagani automobiles highly distinctive
              and sought after by collectors.
            </p>
          </div>

          <div className="why-card">
            <span>05</span>
            <h3>ART AND SCIENCE</h3>
            <p>
              Inspired by Renaissance thinking,
              Pagani combines aesthetic beauty
              with technological innovation.
            </p>
          </div>

          <div className="why-card">
            <span>06</span>
            <h3>TIMELESS LEGACY</h3>
            <p>
              From Zonda to Huayra and Utopia,
              each generation contributes to
              a remarkable automotive heritage.
            </p>
          </div>

        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="about-final">
        <span className="about-label">PAGANI AUTOMOBILI</span>
        <h2>NOT BUILT TO FOLLOW.<br />
          <span>BUILT TO INSPIRE.</span>
        </h2>
        <p>
          Discover a world where every detail
          has a purpose and every creation tells a story.
        </p>

        <a href="/cars" className="about-button">
          EXPLORE OUR COLLECTION
        </a>
      </section>

    </main>
  );
};

export default Whoweare;
