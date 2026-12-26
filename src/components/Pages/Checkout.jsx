import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Checkout.css';

const banks = ["H&H Private Bank", "Chase Heritage", "American Sterling", "Global Reserve", "Swiss Standard"];

const formatCardNumber = (num) => {
    const digits = (num || '').replace(/\D/g, '').slice(0, 16);
    if (!digits) return '**** **** **** ****';
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
};

const formatExpiryInput = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
        return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
};

const Checkout = ({ cartItems, savedDelivery, onPlaceOrder }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [confirmedOrder, setConfirmedOrder] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('card');

    const [cardData, setCardData] = useState({
        name: '',
        number: '',
        expiry: '',
        cvc: ''
    });
    const [selectedBank, setSelectedBank] = useState('');
    const [upiId, setUpiId] = useState('');

    const address = location.state?.address || savedDelivery?.address || null;
    const coordinates = location.state?.coordinates || savedDelivery?.coordinates || null;

    useEffect(() => {
        if (confirmedOrder) return;
        if (cartItems.length === 0) {
            navigate('/cart', { replace: true });
        } else if (!address) {
            navigate('/address', { replace: true });
        }
    }, [address, cartItems.length, confirmedOrder, navigate]);

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    const handleCardInputChange = (e) => {
        const { name, value } = e.target;
        if (name === 'number') {
            const digits = value.replace(/\D/g, '').slice(0, 16);
            setCardData(prev => ({ ...prev, number: digits }));
            return;
        }
        if (name === 'expiry') {
            setCardData(prev => ({ ...prev, expiry: formatExpiryInput(value) }));
            return;
        }
        if (name === 'cvc') {
            const digits = value.replace(/\D/g, '').slice(0, 4);
            setCardData(prev => ({ ...prev, cvc: digits }));
            return;
        }
        setCardData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        const order = onPlaceOrder?.({ address, coordinates, paymentMethod });
        setConfirmedOrder(order || {
            id: `#HH-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`,
            total
        });
    };

    if (confirmedOrder) {
        return (
            <div className="checkout-container success-overlay animate-fade">
                <div className="success-window">
                    <div className="atelier-crest">H&amp;H</div>
                    <h1 className="success-title">Order Confirmed</h1>
                    <p className="success-subtitle">Your selections have been curated and are awaiting atelier preparation.</p>

                    <div className="success-details">
                        <div className="detail-row">
                            <span>Order Identifier</span>
                            <span>{confirmedOrder.id}</span>
                        </div>
                        <div className="detail-row">
                            <span>Collection Total</span>
                            <span>${confirmedOrder.total.toFixed(2)}</span>
                        </div>
                    </div>

                    <p className="success-message-text">
                        A formal confirmation has been dispatched to your digital address.
                        Our artisans will now begin the careful process of preparing your shipment.
                    </p>

                    <div className="success-actions">
                        <button type="button" className="track-order-btn" onClick={() => navigate('/track-shipment')}>Track Your Shipment</button>
                        <button type="button" className="continue-shopping-btn" onClick={() => navigate('/shop')}>Return to Collections</button>
                    </div>
                </div>
            </div>
        );
    }

    if (!address || cartItems.length === 0) return null;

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
                            <div key={item.cartItemId || item.id} className="checkout-item" style={{ animationDelay: `${index * 0.1}s` }}>
                                <img src={item.image} alt={item.name} />
                                <div className="checkout-item-details">
                                    <h3>{item.name}</h3>
                                    {item.variant && <p>{item.variant}</p>}
                                    <p>Qty: {item.quantity}</p>
                                    <p>${(item.price * item.quantity).toFixed(2)}</p>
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
                                    {formatCardNumber(cardData.number)}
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
                                    type="button"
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
                                            id="card-name"
                                            name="name"
                                            placeholder=" "
                                            value={cardData.name}
                                            onChange={handleCardInputChange}
                                            required
                                        />
                                        <label htmlFor="card-name">Cardholder Name</label>
                                    </div>
                                    <div className="input-group">
                                        <input
                                            type="text"
                                            id="card-number"
                                            name="number"
                                            inputMode="numeric"
                                            placeholder=" "
                                            value={cardData.number ? formatCardNumber(cardData.number) : ''}
                                            onChange={handleCardInputChange}
                                            pattern="(\d{4}\s?){3}\d{4}"
                                            title="Enter a 16-digit card number"
                                            required
                                        />
                                        <label htmlFor="card-number">Card Number</label>
                                    </div>
                                    <div className="form-row">
                                        <div className="input-group">
                                            <input
                                                type="text"
                                                id="card-expiry"
                                                name="expiry"
                                                inputMode="numeric"
                                                placeholder=" "
                                                value={cardData.expiry}
                                                onChange={handleCardInputChange}
                                                pattern="(0[1-9]|1[0-2])\/\d{2}"
                                                title="Use MM/YY format"
                                                required
                                            />
                                            <label htmlFor="card-expiry">Expiry Date (MM/YY)</label>
                                        </div>
                                        <div className="input-group">
                                            <input
                                                type="text"
                                                id="card-cvc"
                                                name="cvc"
                                                inputMode="numeric"
                                                placeholder=" "
                                                value={cardData.cvc}
                                                onChange={handleCardInputChange}
                                                pattern="\d{3,4}"
                                                title="Enter a 3 or 4 digit security code"
                                                required
                                            />
                                            <label htmlFor="card-cvc">CVC</label>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'netbanking' && (
                                <div className="payment-method-fields animate-fade">
                                    <div className="input-group">
                                        <select
                                            className="bank-select"
                                            value={selectedBank}
                                            onChange={(e) => setSelectedBank(e.target.value)}
                                            required
                                        >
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
                                        <input
                                            type="text"
                                            id="mobile-upi"
                                            placeholder=" "
                                            value={upiId}
                                            onChange={(e) => setUpiId(e.target.value)}
                                            required
                                        />
                                        <label htmlFor="mobile-upi">UPI ID or Wallet ID</label>
                                    </div>
                                    <div className="qr-sim-container">
                                        <div className="qr-sim-box" aria-hidden="true"><div className="qr-pattern"></div></div>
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
