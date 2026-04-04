import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = ({ cartItems }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [orderConfirmed, setOrderConfirmed] = useState(false);
    const [address, setAddress] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('card');
    
    // Live Card Data
    const [cardData, setCardData] = useState({
        name: '',
        number: '',
        expiry: '',
        cvc: ''
    });

    const banks = ["H&H Private Bank", "Chase Heritage", "American Sterling", "Global Reserve", "Swiss Standard"];

    useEffect(() => {
        if (location.state && location.state.address) {
            setAddress(location.state.address);
        } else {
            navigate('/address');
        }
    }, [location.state, navigate]);

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCardData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setOrderConfirmed(true);
    };

    const formatCardNumber = (num) => {
        return num ? num.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim() : '**** **** **** ****';
    };

    if (orderConfirmed) {
        return (
            <div className="checkout-container success-overlay animate-fade">
                <div className="success-window">
                    <div className="atelier-crest">H&H</div>
                    <h1 className="success-title">Order Confirmed</h1>
                    <p className="success-subtitle">Your selections have been curated and are awaiting atelier preparation.</p>
                    
                    <div className="success-details">
                        <div className="detail-row">
                            <span>Order Identifier</span>
                            <span>#HH-7729-2024</span>
                        </div>
                        <div className="detail-row">
                            <span>Collection Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <p className="success-message-text">
                        A formal confirmation has been dispatched to your digital address. 
                        Our artisans will now begin the careful process of preparing your shipment.
                    </p>

                    <div className="success-actions">
                        <button className="track-order-btn" onClick={() => navigate('/track-shipment')}>Track Your Shipment</button>
                        <button className="continue-shopping-btn" onClick={() => navigate('/shop')}>Return to Collections</button>
                    </div>
                </div>
            </div>
        );
    }

    if (!address) return null;

    return (
        <div className="checkout-container">
            <header className="checkout-header">
                <h1>Final Review</h1>
                <p>Ensuring your order meets the highest standards</p>
            </header>

            <div className="checkout-grid">
                <section className="checkout-summary">
                    <h2>Your Collection</h2>
                    <div className="checkout-items">
                        {cartItems.map((item, index) => (
                            <div key={item.id} className="checkout-item" style={{ animationDelay: `${index * 0.1}s` }}>
                                <img src={item.image} alt={item.name} />
                                <div className="checkout-item-details">
                                    <h3>{item.name}</h3>
                                    <p>Qty: {item.quantity}</p>
                                    <p>${item.price * item.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="summary-totals">
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>Complimentary</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total Investment</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>
                </section>

                <div className="checkout-details-section">
                    {/* Visual Card Display */}
                    {paymentMethod === 'card' && (
                        <div className="visual-card-container animate-fade">
                            <div className="boutique-card">
                                <div className="card-chip"></div>
                                <div className="card-number">
                                    {formatCardNumber(cardData.number) || '**** **** **** ****'}
                                </div>
                                <div className="card-bottom">
                                    <div className="card-holder-name">
                                        {cardData.name || 'Your Name'}
                                    </div>
                                    <div className="card-expiry">
                                        {cardData.expiry || 'MM/YY'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <section className="payment-section">
                        <div className="payment-tabs">
                            {['card', 'netbanking', 'mobile'].map(m => (
                                <button 
                                    key={m}
                                    className={`payment-tab ${paymentMethod === m ? 'active' : ''}`}
                                    onClick={() => setPaymentMethod(m)}
                                >
                                    {m === 'mobile' ? 'Mobile App' : m.charAt(0).toUpperCase() + m.slice(1).replace('banking', ' Banking')}
                                </button>
                            ))}
                        </div>

                        <form className="payment-form" onSubmit={handlePlaceOrder}>
                            {paymentMethod === 'card' && (
                                <div className="payment-method-fields animate-fade">
                                    <div className="input-group">
                                        <input 
                                            type="text" 
                                            name="name"
                                            placeholder=" "
                                            onChange={handleInputChange}
                                            required 
                                        />
                                        <label>Cardholder Name</label>
                                    </div>
                                    <div className="input-group">
                                        <input 
                                            type="text" 
                                            name="number"
                                            placeholder=" "
                                            maxLength="16"
                                            onChange={handleInputChange}
                                            required 
                                        />
                                        <label>Card Number</label>
                                    </div>
                                    <div className="form-row">
                                        <div className="input-group">
                                            <input 
                                                type="text" 
                                                name="expiry"
                                                placeholder=" "
                                                onChange={handleInputChange}
                                                required 
                                            />
                                            <label>Expiry Date</label>
                                        </div>
                                        <div className="input-group">
                                            <input 
                                                type="text" 
                                                name="cvc"
                                                placeholder=" "
                                                maxLength="3"
                                                onChange={handleInputChange}
                                                required 
                                            />
                                            <label>CVC</label>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'netbanking' && (
                                <div className="payment-method-fields animate-fade">
                                    <div className="input-group">
                                        <select className="bank-select" required>
                                            <option value="">Select a Private Institution...</option>
                                            {banks.map(bank => <option key={bank} value={bank}>{bank}</option>)}
                                        </select>
                                    </div>
                                    <p className="payment-note">Secure redirection to your bank follows.</p>
                                </div>
                            )}

                            {paymentMethod === 'mobile' && (
                                <div className="payment-method-fields animate-fade">
                                    <div className="input-group">
                                        <input type="text" placeholder=" " required />
                                        <label>UPI ID or Wallet ID</label>
                                    </div>
                                    <div className="qr-sim-container">
                                        <div className="qr-sim-box"><div className="qr-pattern"></div></div>
                                        <p>Secure mobile scan available.</p>
                                    </div>
                                </div>
                            )}

                            <button type="submit" className="place-order-btn">
                                Proceed to Signature
                            </button>
                        </form>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
