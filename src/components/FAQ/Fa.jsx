
import React, { useState } from "react";

const faqData = [
  {
    category: "About Pagani",
    questions: [
      {
        question: "What is Pagani Automobili?",
        answer:
          "Pagani Automobili is an Italian luxury hypercar manufacturer founded by Horacio Pagani in 1998. The company is known for combining advanced engineering, artistic design, and exceptional craftsmanship."
      },
      {
        question: "Who founded Pagani?",
        answer:
          "Pagani was founded by Horacio Pagani, an Argentine-born engineer and designer with a passion for automotive innovation."
      },
      {
        question: "Where is Pagani located?",
        answer:
          "Pagani Automobili is based in San Cesario sul Panaro, near Modena, Italy."
      }
    ]
  },
  {
    category: "Pagani Models",
    questions: [
      {
        question: "What are the most popular Pagani models?",
        answer:
          "Some well-known Pagani models include the Zonda, Huayra, and Utopia. Each model represents a unique chapter in the company's design and engineering history."
      },
      {
        question: "What makes the Pagani Utopia special?",
        answer:
          "The Utopia combines distinctive design, advanced materials, and a focus on the driving experience. It continues Pagani's tradition of handcrafted hypercars."
      },
      {
        question: "Does Pagani manufacture electric cars?",
        answer:
          "Pagani is best known for its combustion-engine hypercars. For the latest information about its vehicle technology and future developments, visit the official Pagani website."
      }
    ]
  },
  {
    category: "Purchasing & Ownership",
    questions: [
      {
        question: "How can I purchase a Pagani vehicle?",
        answer:
          "Interested customers can contact Pagani through its official website or an authorised representative to enquire about availability and purchasing arrangements."
      },
      {
        question: "Can customers customise their Pagani cars?",
        answer:
          "Pagani is recognised for its bespoke approach to craftsmanship. Customers can discuss personalisation possibilities directly with the company."
      },
      {
        question: "Are Pagani cars produced in limited numbers?",
        answer:
          "Many Pagani models and special editions are produced in limited quantities, contributing to their exclusivity."
      }
    ]
  },
  {
    category: "Services & Support",
    questions: [
      {
        question: "How do I contact Pagani?",
        answer:
          "You can use the Contact Us page on this website to send an enquiry. For official company support, visit Pagani's official website."
      },
      {
        question: "Where can I find information about Pagani events?",
        answer:
          "Check our Showtimes page for sample event listings and visit Pagani's official channels for verified event announcements."
      },
      {
        question: "How can I learn more about Pagani's history?",
        answer:
          "Visit our About Us and Luxury Cars pages to explore the company's story, founder, and iconic vehicle models."
      }
    ]
  }
];

function Fa() {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleQuestion = (id) => {
    setActiveQuestion(activeQuestion === id ? null : id);
  };

  const filteredCategories = faqData
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (item) =>
          item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <div className="faqs-page">

      {/* HERO SECTION */}
      <section className="faqs-hero">
        <div className="faqs-hero-content">
          <span>HELP & INFORMATION</span>
          <h1>Frequently Asked Questions</h1>
          <p>
            Discover answers to common questions about Pagani,
            its extraordinary vehicles, craftsmanship, and services.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="faqs-intro">
        <p className="faqs-label">WE ARE HERE TO HELP</p>
        <h2>How Can We Assist You?</h2>
        <p>
          Find helpful information about the world of Pagani.
          Browse the questions below or search for a specific topic.
        </p>

        <div className="faqs-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search for a question..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* FAQ QUESTIONS */}
      <section className="faqs-content">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category, categoryIndex) => (
            <div className="faq-category" key={category.category}>
              <h2>{category.category}</h2>

              {category.questions.map((item, questionIndex) => {
                const questionId = `${categoryIndex}-${questionIndex}`;
                const isOpen = activeQuestion === questionId;

                return (
                  <div
                    className={`faq-item ${isOpen ? "active" : ""}`}
                    key={questionId}
                  >
                    <button
                      className="faq-question"
                      onClick={() => toggleQuestion(questionId)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <span className="faq-icon">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))
        ) : (
          <div className="faq-no-results">
            <h3>No questions found</h3>
            <p>Try searching with a different keyword.</p>
          </div>
        )}
      </section>

      {/* CONTACT SECTION */}
      <section className="faqs-contact">
        <div>
          <span>NEED MORE INFORMATION?</span>
          <h2>Still Have Questions?</h2>
          <p>
            Our contact page is available for enquiries and
            additional information about our website.
          </p>
        </div>

        <a href="/contact">CONTACT US</a>
      </section>

    </div>
  );
}

export default Fa;
