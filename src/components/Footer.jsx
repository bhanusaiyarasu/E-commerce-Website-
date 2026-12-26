import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="exclusive-footer">
      <div className="footer-overlay"></div>
      <div className="footer-content">
        <div className="footer-section brand-info">
          <Link to="/" className="footer-logo-link">
            <h2 className="footer-logo">Husk & Harbour</h2>
          </Link>
          <p className="brand-story">
            Redefining premium retail. We curate the world&apos;s most exquisite timepieces,
            leathers, and scents for the modern connoisseur. Experience elegance in every detail.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <div className="divider"></div>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Collection</h3>
          <ul>
            <li><Link to="/shop?category=Timepieces">Luxury Timepieces</Link></li>
            <li><Link to="/shop?category=Leather">Fine Leather</Link></li>
            <li><Link to="/shop?category=Scents">Signature Scents</Link></li>
            <li><Link to="/shop">New Arrivals</Link></li>
            <li><Link to="/journal">The Journal</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><Link to="/shipping-returns">Shipping &amp; Returns</Link></li>
            <li><Link to="/track-shipment">Track Your Order</Link></li>
            <li><Link to="/care-guide">Care &amp; Sizing Guide</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-section newsletter">
          <h3>Inner Circle</h3>
          <p>Join for exclusive previews and member-only events.</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              required
            />
            <button type="submit">{subscribed ? 'Joined' : 'Join'}</button>
            {subscribed && (
              <span className="newsletter-status">Welcome to the Inner Circle.</span>
            )}
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Husk & Harbour. All Rights Reserved.</p>
        <div className="footer-bottom-links">
          <Link to="/termsofservice">Terms &amp; Conditions</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/cookie-policy">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
