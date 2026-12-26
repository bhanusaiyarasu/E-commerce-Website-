import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = ({ cartItems, updateQuantity, removeItem }) => {
    const navigate = useNavigate();
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 0; // Complimentary
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    if (cartItems.length === 0) {
        return (
            <div className="cart-container empty-cart">
                <h2>Your Bag is Empty</h2>
                <p>The finest organic luxury is just a click away.</p>
                <Link to="/shop" className="continue-shopping">Explore Collection</Link>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <header className="cart-header">
                <h1>Your Shopping Bag</h1>
                <p>{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your collection</p>
            </header>

            <div className="cart-grid">
                <main className="cart-items">
                    {cartItems.map(item => {
                        const itemKey = item.cartItemId || item.id;
                        return (
                            <article key={itemKey} className="cart-item">
                                <Link to={`/product/${item.id}`}>
                                    <img src={item.image} alt={item.name} className="cart-item-img" />
                                </Link>

                                <div className="cart-item-info">
                                    <h3>
                                        <Link to={`/product/${item.id}`} className="cart-item-link">
                                            {item.name}
                                        </Link>
                                    </h3>
                                    <p>
                                        Ref. 00{item.id}
                                        {item.variant ? ` · ${item.variant}` : ''}
                                    </p>
                                </div>

                                <div className="cart-item-price">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>

                                <div className="quantity-control">
                                    <button type="button" onClick={() => updateQuantity(itemKey, -1)} aria-label="Decrease quantity">—</button>
                                    <span>{item.quantity}</span>
                                    <button type="button" onClick={() => updateQuantity(itemKey, 1)} aria-label="Increase quantity">+</button>
                                </div>

                                <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() => removeItem(itemKey)}
                                    aria-label="Remove item"
                                >
                                    ✕
                                </button>
                            </article>
                        );
                    })}
                </main>

                <aside className="cart-summary">
                    <h2>Order Summary</h2>

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>

                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Complimentary</span>
                    </div>

                    <div className="summary-row">
                        <span>Estimated Tax</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>

                    <div className="summary-row total">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>

                    <p className="shipping-promo">You are eligible for complimentary global shipping.</p>

                    <button type="button" className="checkout-btn" onClick={() => navigate('/address')}>Proceed to Checkout</button>
                </aside>
            </div>
        </div>
    );
};

export default Cart;
