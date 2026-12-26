import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './TrackShipment.css';

const formatOrderDate = (isoString) => {
    try {
        return new Date(isoString).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch {
        return 'Just now';
    }
};

const TrackShipment = ({ orders = [] }) => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const requestedOrderId = searchParams.get('order');
    const lastOrder = requestedOrderId
        ? orders.find((o) => o.id === requestedOrderId) || orders[0] || null
        : orders[0] || null;

    if (!lastOrder) {
        return (
            <div className="track-container animate-fade">
                <header className="track-header">
                    <span className="track-category">Logistical Journey</span>
                    <h1>Shipment Status</h1>
                </header>
                <div className="timeline-card track-empty-card">
                    <h2 className="status-announcement">No active shipment found</h2>
                    <p className="delivery-estimate">
                        Once you complete an order, its atelier preparation and transit milestones will appear here.
                    </p>
                    <button type="button" className="help-btn track-empty-btn" onClick={() => navigate('/shop')}>
                        Explore Collection
                    </button>
                </div>
            </div>
        );
    }

    const trackingSteps = [
        { status: 'Curated', date: formatOrderDate(lastOrder.placedAt), icon: '📝', completed: true },
        { status: 'Atelier Preparation', date: 'In progress', icon: '📦', completed: true, active: true },
        { status: 'Departed Atelier', date: 'Pending dispatch', icon: '🚚', completed: false },
        { status: 'Local Distribution', date: 'Estimated 2–3 days', icon: '🏠', completed: false },
        { status: 'Arrival', date: '-', icon: '✨', completed: false }
    ];

    const formattedAddress = lastOrder.address
        ? [
            lastOrder.address.street,
            lastOrder.address.city,
            lastOrder.address.state,
            lastOrder.address.zip,
            lastOrder.address.country
        ].filter(Boolean).join(', ')
        : 'Destination pending';

    return (
        <div className="track-container animate-fade">
            <header className="track-header">
                <span className="track-category">Logistical Journey</span>
                <h1>Shipment Status</h1>
                <div className="order-badge">Identifier {lastOrder.id}</div>
                {orders.length > 1 && (
                    <div className="track-order-switcher">
                        <label htmlFor="track-order-select">Switch Order:</label>
                        <select
                            id="track-order-select"
                            value={lastOrder.id}
                            onChange={(e) => setSearchParams({ order: e.target.value })}
                        >
                            {orders.map((order) => (
                                <option key={order.id} value={order.id}>
                                    {order.id} — ${order.total.toFixed(2)}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </header>

            <main className="track-content">
                <section className="status-timeline-section">
                    <div className="timeline-card">
                        <h2 className="status-announcement">Your collection is being prepared</h2>
                        <p className="delivery-estimate">Estimated Dispatch: <strong>Within 24 Hours</strong></p>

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
                        <p className="location-text">Husk &amp; Harbour Atelier — Quality Inspection</p>
                        <p className="last-update">Updated {formatOrderDate(lastOrder.placedAt)}</p>
                    </div>
                </section>

                <aside className="order-review-section">
                    <div className="review-card">
                        <div className="crest-mini">H&amp;H</div>
                        <h3>Shipment Summary</h3>
                        <div className="ship-items-mini">
                            {lastOrder.items.map(item => (
                                <div key={item.cartItemId || item.id} className="mini-item">
                                    <span className="item-name">
                                        {item.name}{item.variant ? ` (${item.variant})` : ''} × {item.quantity}
                                    </span>
                                    <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="total-display">
                            <span>Total Investment</span>
                            <span>${lastOrder.total.toFixed(2)}</span>
                        </div>
                        <div className="address-display">
                            <h4>Destination Registry</h4>
                            <p>{formattedAddress}</p>
                        </div>
                        <button type="button" className="help-btn" onClick={() => navigate('/contact')}>Request Assistance</button>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default TrackShipment;
