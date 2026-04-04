import React from 'react'
import { useNavigate } from 'react-router-dom'

const products = [
  { id: 1, name: "Minimalist Watch", price: 120, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60" },
  { id: 2, name: "Premium Leather Bag", price: 250, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop&q=60" },
  { id: 3, name: "Scented Candle", price: 45, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&auto=format&fit=crop&q=60" },
  { id: 4, name: "Wireless Headphones", price: 180, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60" }
];
  
const collections = [
  { id: 1, name: "Luxury Timepieces", description: "Timeless elegance", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&auto=format&fit=crop&q=60" },
  { id: 2, name: "Fine Leather", description: "Craftsmanship at its best", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop&q=60" },
  { id: 3, name: "Signature Scents", description: "Find your path", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&auto=format&fit=crop&q=60" }
];

const Home = ({ addToCart, cartItems, updateQuantity }) => {
  const navigate = useNavigate();

  const getItemInCart = (id) => cartItems.find((item) => item.id === id);

  return (
    <main>
    <div className="page-home">
        <h1>Husk & Harbour</h1>
        <p>Raw Nature. Refined Living.</p>
      <div className="btn">
        <button className="shopbtn" onClick={() => navigate('/shop')}>Shop Now</button>
        <button className="contactbtn" onClick={() => navigate('/contact')}>Contact</button>
      </div>
    </div>
    
    <section className="featured-collections">
      <div className="section-header">
        <h2>Curated Collections</h2>
        <p>Explore our handpicked selections of premium items.</p>
      </div>
      <div className="collections-grid">
        {collections.map((collection) => (
          <div key={collection.id} className="collection-card">
            <div className="collection-img-wrapper">
              <img src={collection.image} alt={collection.name} />
              <div className="collection-overlay">
                <h3>{collection.name}</h3>
                <p>{collection.description}</p>
                <button className="view-link">Explore</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    <section className="featured-products">
      <h2>Featured Products</h2>
      <div className="product-grid">
        {products.map((product) => {
          const itemInCart = getItemInCart(product.id);
          return (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              {itemInCart ? (
                <div className="product-quantity-selector">
                  <button onClick={() => updateQuantity(product.id, -1)} aria-label="Decrease quantity">—</button>
                  <span>{itemInCart.quantity}</span>
                  <button onClick={() => updateQuantity(product.id, 1)} aria-label="Increase quantity">+</button>
                </div>
              ) : (
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              )}
            </div>
          );
        })}
      </div>
    </section>
    </main>
  )
}

export default Home
