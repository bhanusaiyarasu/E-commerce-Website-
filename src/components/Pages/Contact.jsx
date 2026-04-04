import React, { useState } from 'react';
import './Contact.css';
import contactImg from '../../assets/contact_hero.png';

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Inquiry Submitted:", formData);
    alert("Your inquiry has been received. Our concierge will contact you shortly   .");
  };

  return (
    <div className="contact-container">
      <div className="contact-grid">

        <div className="contact-details">
          <h1>Connect</h1>
          <p>
            Our concierge team is available to assist with bespoke inquiries,
            collection details, and after-care services.
          </p>

          <div className="contact-info-item">
            <h3>General Inquiries</h3>
            <span>concierge@huskharbour.com</span>
          </div>

          <div className="contact-info-item">
            <h3>The Studio</h3>
            <span>Mon — Fri: 09:00 — 18:00 EST</span>
          </div>

          <img src={contactImg} alt="Husk & Harbour Studio" className="contact-studio-img" />
        </div>

     
        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="E.g. Julian Vane"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="julian@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Regarding the collection..."
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we assist you?"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Inquiry</button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
