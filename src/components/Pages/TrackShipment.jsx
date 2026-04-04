import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TrackShipment.css';

const TrackShipment = ({ cartItems }) => {
    const navigate = useNavigate();
    
    // Boutique tracking status
    const trackingSteps = [
        { status: 'Curated', date: 'Oct 12, 10:30 AM', icon: '📝', completed: true },
        { status: 'Atelier Preparation', date: 'Oct 12, 02:45 PM', icon: '📦', completed: true },
        { status: 'Departed Atelier', date: 'Oct 13, 08:20 AM', icon: '🚚', completed: true, active: true },
        { status: 'Local Distribution', date: 'Expected Today', icon: '🏠', completed: false },
        { status: 'Arrival', date: '-', icon: '✨', completed: false }
    ];

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    return (
        <div className="track-container animate-fade">
            <header className="track-header">
                <span className="track-category">Logistical Journey</span>
                <h1>Shipment Status</h1>
                <div className="order-badge">Identifier #HH-7729-2024</div>
            </header>

            <main className="track-content">
                <section className="status-timeline-section">
                    <div className="timeline-card">
                        <h2 className="status-announcement">Your collection is in transit</h2>
                        <p className="delivery-estimate">Estimated Arrival: <strong>Today, before 8:00 PM</strong></p>
                        
                        <div className="status-timeline">
                            {trackingSteps.map((step, index) => (
                                <div key={index} className={`timeline-step ${step.completed ? 'completed' : ''} ${step.active ? 'active' : ''}`}>
                                    <div className="step-marker">
                                        <span className="step-icon">{step.icon}</span>
                                        {index < trackingSteps.length - 1 && <div className="step-line"></div>}
                                    </div>
                                    <div className="step-info">
                                        <h3>{step.status}</h3>
                                        <p>{step.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="location-summary">
                        <h3>Current Deployment</h3>
                        <p className="location-text">Distribution Center - London Hub North</p>
                        <p className="last-update">Registry updated 12 minutes ago</p>
                    </div>
                </section>

                <aside className="order-review-section">
                    <div className="review-card">
                        <div className="crest-mini">H&H</div>
                        <h3>Shipment Summary</h3>
                        <div className="ship-items-mini">
                            {cartItems.map(item => (
                                <div key={item.id} className="mini-item">
                                    <span className="item-name">{item.name}</span>
                                    <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="total-display">
                            <span>Total Investment</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="address-display">
                            <h4>Destination Registry</h4>
                            <p>Luxury Lane, London, UK</p>
                        </div>
                        <button className="help-btn" onClick={() => navigate('/contact')}>Request Assistance</button>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default TrackShipment;
