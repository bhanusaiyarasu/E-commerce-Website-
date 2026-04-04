import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const products = [
  { id: 1, name: "Minimalist Watch", price: 120, category: "Timepieces", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" },
  { id: 2, name: "Premium Leather Bag", price: 250, category: "Leather", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80" },
  { id: 3, name: "Scented Candle", price: 45, category: "Scents", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&q=80" },
  { id: 4, name: "Wireless Headphones", price: 180, category: "Tech", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
  { id: 5, name: "Leather Wallet", price: 80, category: "Leather", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80" },
  { id: 6, name: "Designer Sunglasses", price: 150, category: "Accessories", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80" },
  { id: 7, name: "Artisan Leather Belt", price: 70, category: "Leather", image: "https://i.etsystatic.com/8035982/r/il/58827e/4226751495/il_570xN.4226751495_8wg7.jpg" },
  { id: 8, name: "Handcrafted Shoes", price: 200, category: "Apparel", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80" },
  { id: 9, name: "Winter Leather Gloves", price: 60, category: "Leather", image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=500&q=80" },
  { id: 10, name: "Classic Leather Jacket", price: 300, category: "Apparel", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80" },
  { id: 11, name: "Oxford Leather Boots", price: 220, category: "Apparel", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&q=80" },
  { id: 12, name: "Pure Silk Scarf", price: 85, category: "Accessories", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80" },
  { id: 13, name: "Ceramic Coffee Mug", price: 25, category: "Home", image: "https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=500&q=80" },
  { id: 14, name: "Matte Black Fountain Pen", price: 45, category: "Accessories", image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500&q=80" },
  { id: 15, name: "Leather Bound Journal", price: 55, category: "Accessories", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&q=80" },
  { id: 16, name: "Felt Desk Mat", price: 35, category: "Home", image: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=500&q=80" },
  { id: 17, name: "Bluetooth Speaker", price: 110, category: "Tech", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80" },
  { id: 18, name: "Charcoal Wool Coat", price: 275, category: "Apparel", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80" },
  { id: 19, name: "Suede Chelsea Boots", price: 190, category: "Apparel", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=500&q=80" },
  { id: 20, name: "Slim Card Holder", price: 40, category: "Leather", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80" },
  { id: 21, name: "Tech Travel Organizer", price: 75, category: "Tech", image: "https://images.unsplash.com/photo-1521405924368-64c5b84bec60?w=500&q=80" },
  { id: 22, name: "Premium Umbrella", price: 60, category: "Accessories", image: "https://images.unsplash.com/photo-1501925873391-c3cd73416c5b?w=500&q=80" },
  { id: 23, name: "Luxury Grooming Kit", price: 125, category: "Accessories", image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=500&q=80" },
  { id: 24, name: "Pink Bubble Candle ", price: 205, category: "Scents", image: "https://plus.unsplash.com/premium_photo-1681412205205-5422a084e717?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 25, name: "Luxury Dail Watch", price: 195, category: "Timepieces", image: "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
];


const categories = ["All", "Apparel", "Leather", "Timepieces", "Scents", "Tech", "Accessories", "Home"];

const Shop = ({ addToCart, cartItems, updateQuantity }) => {      
  const [activeCategory, setActiveCategory] = useState("All");
  const [priceLimit, setPriceLimit] = useState(500);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  
  useEffect(() => {
    if (location.state && location.state.category) {
      setActiveCategory(location.state.category);
    }
    if (location.state && location.state.search) {
      setSearchQuery(location.state.search);
      // Clear the state so it doesn't persist on re-renders
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const getItemInCart = (id) => cartItems.find((item) => item.id === id);

  const filteredProducts = products.filter(product => 
    (activeCategory === "All" || product.category === activeCategory) &&
    product.price <= priceLimit &&
    (searchQuery === '' || product.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );


  return (
    <div className='shop-container'>
      <header className='shop-header'>
        <h1 className='shop-heading'>The Collection</h1>
        <p className='shop-subheading'>Raw Nature. Refined Living.</p>
      </header>

      <div className="shop-layout">
        <aside className="filter-sidebar">
          <div className="filter-group">
            <h3>Category</h3>
            <ul>
              {categories.map(cat => (
                <li     
                  key={cat} 
                  className={activeCategory === cat ? 'active' : ''}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-group">
            <h3>Price Range</h3>
            <div className="price-slider-container">
              <input 
                type="range" 
                min="0" 
                max="500" 
                step="5"
                value={priceLimit} 
                onChange={(e) => setPriceLimit(Number(e.target.value))}
                className="price-slider"
              />
              <div className="price-labels">
                <span>$0</span>
                <span>Up to ${priceLimit}</span>
              </div>
            </div>
          </div>

          <div className="filter-footer">
            <button className="reset-btn" onClick={() => { setActiveCategory("All"); setPriceLimit(500); }}>
              Reset Filters
            </button>
          </div>
        </aside>

        <main className="shop-main">
          <div className="results-count">
            Showing {filteredProducts.length} of {products.length} items
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const itemInCart = getItemInCart(product.id);
              return (
                <div key={product.id} className="product-card">
                  <div className="product-img-container">
                    <img src={product.image} alt={product.name} />
                    <div className="product-category-tag">{product.category}</div>
                  </div>
                  <h3>{product.name}</h3>
                  <p className="product-price">${product.price}</p>
                  {itemInCart ? (
                    <div className="product-quantity-selector">
                      <button onClick={() => updateQuantity(product.id, -1)} aria-label="Decrease quantity">—</button>
                      <span>{itemInCart.quantity}</span>
                      <button onClick={() => updateQuantity(product.id, 1)} aria-label="Increase quantity">+</button>
                    </div>
                  ) : (
                    <button className="add-btn" onClick={() => addToCart(product)}>Add to Bag</button>
                  )}
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Shop
