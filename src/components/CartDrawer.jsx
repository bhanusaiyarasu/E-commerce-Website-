import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose, cartItems, updateQuantity, removeItem }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleGoTo = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="cart-drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="cart-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-drawer-header">
          <div>
            <span className="drawer-eyebrow">Husk &amp; Harbour</span>
            <h2>Your Bag ({totalCount})</h2>
          </div>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close shopping bag"
          >
            ✕
          </button>
        </div>

        <div className="drawer-assurance">
          ✦ Complimentary insured global delivery unlocked
        </div>

        {cartItems.length === 0 ? (
          <div className="drawer-empty">
            <p>Your bag is currently empty.</p>
            <button
              type="button"
              className="drawer-primary-btn"
              onClick={() => handleGoTo('/shop')}
            >
              Explore Collection
            </button>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {cartItems.map((item) => {
                const key = item.cartItemId || `${item.id}`;
                return (
                  <div key={key} className="drawer-item">
                    <Link
                      to={`/product/${item.id}`}
                      className="drawer-item-thumb"
                      onClick={onClose}
                    >
                      <img src={item.image} alt={item.name} />
                    </Link>

                    <div className="drawer-item-body">
                      <Link
                        to={`/product/${item.id}`}
                        className="drawer-item-title"
                        onClick={onClose}
                      >
                        {item.name}
                      </Link>
                      {item.variant && (
                        <span className="drawer-item-variant">{item.variant}</span>
                      )}
                      <div className="drawer-item-controls">
                        <div className="drawer-qty">
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, -1)}
                            aria-label="Decrease quantity"
                          >
                            —
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <span className="drawer-item-price">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="drawer-remove-btn"
                      onClick={() => removeItem(key)}
                      aria-label={`Remove ${item.name}`}
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="drawer-footer">
              <div className="drawer-subtotal-row">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              <p className="drawer-tax-note">
                Complimentary shipping · Taxes calculated at checkout
              </p>
              <div className="drawer-actions">
                <button
                  type="button"
                  className="drawer-secondary-btn"
                  onClick={() => handleGoTo('/cart')}
                >
                  View Full Bag
                </button>
                <button
                  type="button"
                  className="drawer-primary-btn"
                  onClick={() => handleGoTo('/address')}
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
