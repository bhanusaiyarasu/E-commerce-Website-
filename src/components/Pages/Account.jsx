import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import './Account.css';

const formatShortDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  } catch {
    return 'Recent';
  }
};

const Account = ({
  user,
  onLogout,
  orders = [],
  deliveryDetails,
  wishlistIds = [],
  cartItems = []
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="account-page">
        <div className="account-guest-card">
          <div className="account-crest">H&amp;H</div>
          <h1>Inner Circle</h1>
          <p>
            Sign in or register to view your atelier order history, saved delivery location, and curated shortlist.
          </p>
          <div className="account-guest-actions">
            <Link to="/login" className="account-primary-btn">Sign In</Link>
            <Link to="/register" className="account-secondary-btn">Create Account</Link>
          </div>
        </div>
      </div>
    );
  }

  const savedPieces = products.filter((item) => wishlistIds.includes(item.id));
  const bagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="account-page">
      <div className="account-shell">
        <header className="account-banner">
          <div className="account-identity">
            <div className="account-crest">H&amp;H</div>
            <div>
              <span className="account-eyebrow">Inner Circle Profile</span>
              <h1>{user.fullName || 'Atelier Member'}</h1>
              <p>{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            className="account-signout-btn"
            onClick={() => {
              onLogout();
              navigate('/');
            }}
          >
            Sign Out
          </button>
        </header>

        <nav className="account-tabs" aria-label="Account sections">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'orders', label: `Orders (${orders.length})` },
            { id: 'address', label: 'Delivery Registry' },
            { id: 'wishlist', label: `Saved Pieces (${savedPieces.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`account-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'overview' && (
          <section className="account-panel">
            <div className="account-stats-grid">
              <div className="account-stat-card">
                <span>Orders Placed</span>
                <strong>{orders.length}</strong>
              </div>
              <div className="account-stat-card">
                <span>Saved Shortlist</span>
                <strong>{savedPieces.length}</strong>
              </div>
              <div className="account-stat-card">
                <span>Items in Bag</span>
                <strong>{bagCount}</strong>
              </div>
            </div>

            <div className="account-overview-grid">
              <div className="account-box">
                <h2>Latest Order</h2>
                {orders.length === 0 ? (
                  <p className="account-muted">No orders placed yet. Explore the collection to begin.</p>
                ) : (
                  <div className="account-latest-order">
                    <div className="account-order-top">
                      <strong>{orders[0].id}</strong>
                      <span>{formatShortDate(orders[0].placedAt)}</span>
                    </div>
                    <p>
                      {orders[0].items.length} {orders[0].items.length === 1 ? 'piece' : 'pieces'} · Total ${orders[0].total.toFixed(2)}
                    </p>
                    <Link
                      to={`/track-shipment?order=${encodeURIComponent(orders[0].id)}`}
                      className="account-inline-link"
                    >
                      Track Shipment →
                    </Link>
                  </div>
                )}
              </div>

              <div className="account-box">
                <h2>Saved Delivery Location</h2>
                {deliveryDetails?.address ? (
                  <p className="account-address-text">
                    {[
                      deliveryDetails.address.street,
                      deliveryDetails.address.city,
                      deliveryDetails.address.state,
                      deliveryDetails.address.zip,
                      deliveryDetails.address.country
                    ].filter(Boolean).join(', ')}
                  </p>
                ) : (
                  <p className="account-muted">No delivery address saved yet.</p>
                )}
                <Link to="/cart" className="account-inline-link">Manage at Bag / Checkout →</Link>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'orders' && (
          <section className="account-panel">
            {orders.length === 0 ? (
              <div className="account-box">
                <h2>No Orders Found</h2>
                <p className="account-muted">Your completed orders and tracking milestones will appear here.</p>
                <Link to="/shop" className="account-primary-btn">Explore Shop</Link>
              </div>
            ) : (
              <div className="account-orders-list">
                {orders.map((order) => (
                  <article key={order.id} className="account-order-card">
                    <div className="account-order-header">
                      <div>
                        <span className="account-eyebrow">{formatShortDate(order.placedAt)}</span>
                        <h3>{order.id}</h3>
                      </div>
                      <span className="account-order-badge">Atelier Preparation</span>
                    </div>
                    <div className="account-order-items">
                      {order.items.map((item) => (
                        <div key={item.cartItemId || item.id} className="account-order-item">
                          <img src={item.image} alt={item.name} />
                          <div>
                            <Link to={`/product/${item.id}`}>{item.name}</Link>
                            <span>
                              {item.variant ? `${item.variant} · ` : ''}Qty {item.quantity}
                            </span>
                          </div>
                          <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="account-order-footer">
                      <span>Total Paid: <strong>${order.total.toFixed(2)}</strong></span>
                      <Link
                        to={`/track-shipment?order=${encodeURIComponent(order.id)}`}
                        className="account-inline-link"
                      >
                        View Shipment Timeline →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'address' && (
          <section className="account-panel">
            <div className="account-box">
              <h2>Saved Delivery Registry</h2>
              {deliveryDetails?.address ? (
                <div className="account-address-details">
                  <p><strong>Street:</strong> {deliveryDetails.address.street}</p>
                  <p><strong>City:</strong> {deliveryDetails.address.city}</p>
                  <p><strong>State:</strong> {deliveryDetails.address.state}</p>
                  <p><strong>Postal Code:</strong> {deliveryDetails.address.zip}</p>
                  <p><strong>Country:</strong> {deliveryDetails.address.country}</p>
                </div>
              ) : (
                <p className="account-muted">You have not saved a delivery destination yet.</p>
              )}
              <Link to={bagCount > 0 ? '/address' : '/shop'} className="account-primary-btn">
                {bagCount > 0 ? 'Update Delivery Location' : 'Browse Collection'}
              </Link>
            </div>
          </section>
        )}

        {activeTab === 'wishlist' && (
          <section className="account-panel">
            <div className="account-box">
              <div className="account-wishlist-top">
                <h2>Saved Shortlist</h2>
                <Link to="/wishlist" className="account-inline-link">Open Full Shortlist →</Link>
              </div>
              {savedPieces.length === 0 ? (
                <p className="account-muted">No pieces saved yet.</p>
              ) : (
                <div className="account-mini-wishlist">
                  {savedPieces.map((item) => (
                    <Link key={item.id} to={`/product/${item.id}`} className="account-mini-card">
                      <img src={item.image} alt={item.name} />
                      <strong>{item.name}</strong>
                      <span>${item.price}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Account;
