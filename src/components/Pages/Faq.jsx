import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Faq.css';

const faqItems = [
  {
    id: 1,
    category: 'Orders & Transit',
    question: 'How long does atelier preparation and global delivery take?',
    answer: 'Orders undergo careful inspection and keepsake packaging within 1–2 business days. Estimated transit after dispatch is 2–4 business days across the UK/Europe, 3–5 business days across North America, and 5–8 business days globally.'
  },
  {
    id: 2,
    category: 'Orders & Transit',
    question: 'Is shipping complimentary on every order?',
    answer: 'Yes. Husk & Harbour provides complimentary insured shipping worldwide with no minimum threshold.'
  },
  {
    id: 3,
    category: 'Returns & Exchanges',
    question: 'What is your return and exchange window?',
    answer: 'Unworn, unused items with original boxes, dust bags, authenticity certificates, and unbroken seals may be returned or exchanged within 14 calendar days of delivery.'
  },
  {
    id: 4,
    category: 'Returns & Exchanges',
    question: 'How soon are approved refunds processed?',
    answer: 'Once your parcel returns to our atelier and clears inspection, refunds are issued to your original payment method within 5–7 business days.'
  },
  {
    id: 5,
    category: 'Materials & Care',
    question: 'Why does vegetable-tanned leather show slight variations in grain?',
    answer: 'Our hides are minimally finished without heavy synthetic coatings, allowing natural grain character and patina to develop uniquely with wear.'
  },
  {
    id: 6,
    category: 'Materials & Care',
    question: 'How do I care for botanical soy candles on the first burn?',
    answer: 'Trim the braided cotton wick to 5mm prior to lighting and allow the wax pool to reach the glass wall (2–3 hours) to ensure clean, even burning across the full 50-hour lifespan.'
  },
  {
    id: 7,
    category: 'Warranty & Authenticity',
    question: 'Do timepieces and tech pieces include warranty coverage?',
    answer: 'Yes. All Husk & Harbour timepieces and audio devices carry 2-year mechanical/hardware coverage alongside numbered provenance documentation.'
  },
  {
    id: 8,
    category: 'Warranty & Authenticity',
    question: 'Can I request bespoke gifting or wax-sealed presentation?',
    answer: 'Every piece arrives in signature presentation packaging. For corporate or bespoke gifting notes, contact our concierge directly prior to dispatch.'
  }
];

const faqCategories = ['All', 'Orders & Transit', 'Returns & Exchanges', 'Materials & Care', 'Warranty & Authenticity'];

const Faq = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [openId, setOpenId] = useState(1);

  const filtered = faqItems.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="faq-page">
      <header className="faq-header">
        <span className="faq-eyebrow">Atelier Support</span>
        <h1>Frequently Asked Questions</h1>
        <p>Clear guidance on shipping, provenance, returns, and care.</p>
        <input
          type="text"
          className="faq-search"
          placeholder="Search questions (e.g. shipping, leather, refund)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search FAQs"
        />
      </header>

      <div className="faq-container">
        <div className="faq-cats" role="tablist" aria-label="FAQ categories">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`faq-cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="faq-list">
          {filtered.length === 0 ? (
            <p className="faq-empty">No questions match your search. Reach out to our concierge directly below.</p>
          ) : (
            filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article key={item.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="faq-item-cat">{item.category}</span>
                      <strong>{item.question}</strong>
                    </div>
                    <span className="faq-plus">{isOpen ? '—' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.answer}</p>}
                </article>
              );
            })
          )}
        </div>

        <div className="faq-concierge-cta">
          <div>
            <h2>Still have a bespoke inquiry?</h2>
            <p>Our concierge desk responds Monday through Friday, 09:00 — 18:00 EST.</p>
          </div>
          <Link to="/contact" className="faq-contact-btn">Contact Concierge</Link>
        </div>
      </div>
    </div>
  );
};

export default Faq;
