import React, { useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { categories, products } from '../../data/products'
import Marquee from '../Marquee'
import ProductCard from '../ProductCard'

const shopTickerItems = [
  'Complimentary Worldwide Delivery',
  '14-Day Unworn Return Guarantee',
  'Curated Small-Batch Releases',
  'Authenticated Materials',
  'Dedicated Private Concierge'
];

const Shop = ({
  addToCart,
  cartItems,
  updateQuantity,
  onOpenCart,
  wishlistIds = [],
  onToggleWishlist,
  compareIds = [],
  onToggleCompare
}) => {
  const [priceLimit, setPriceLimit] = useState(500);
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  const activeCategory = searchParams.get('category') || location.state?.category || 'All';
  const searchQuery = searchParams.get('q') || location.state?.search || '';

  const handleCategoryChange = (cat) => {
    const nextParams = new URLSearchParams(searchParams);
    if (cat === 'All') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', cat);
    }
    setSearchParams(nextParams);
  };

  const clearSearch = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('q');
    setSearchParams(nextParams);
  };

  const handleResetFilters = () => {
    setPriceLimit(500);
    setSearchParams({});
  };

  const getItemInCart = (id) => {
    const matches = cartItems.filter((item) => item.id === id);
    if (matches.length === 0) return null;
    const totalQty = matches.reduce((sum, item) => sum + item.quantity, 0);
    return { ...matches[0], quantity: totalQty };
  };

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

      <Marquee
        items={shopTickerItems}
        variant="marquee-subtle"
        ariaLabel="Storefront assurances"
      />

      <div className="shop-layout">
        <aside className="filter-sidebar">
          <div className="filter-group">
            <h3>Category</h3>
            <ul>
              {categories.map(cat => (
                <li
                  key={cat}
                  className={activeCategory === cat ? 'active' : ''}
                  onClick={() => handleCategoryChange(cat)}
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
            <button type="button" className="reset-btn" onClick={handleResetFilters}>
              Reset Filters
            </button>
          </div>
        </aside>

        <main className="shop-main">
          <div className="results-count">
            <span>Showing {filteredProducts.length} of {products.length} items</span>
            {searchQuery && (
              <span className="search-filter-tag">
                Search: &ldquo;{searchQuery}&rdquo;
                <button type="button" className="clear-search-btn" onClick={clearSearch} aria-label="Clear search">✕</button>
              </span>
            )}
          </div>
          {filteredProducts.length === 0 ? (
            <div className="shop-empty-state">
              <p>No pieces match your current selection.</p>
              <button type="button" className="reset-btn" onClick={handleResetFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cartItem={getItemInCart(product.id)}
                  onAddToCart={addToCart}
                  onUpdateQuantity={updateQuantity}
                  onOpenCart={onOpenCart}
                  isSaved={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  isCompared={compareIds.includes(product.id)}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default Shop
