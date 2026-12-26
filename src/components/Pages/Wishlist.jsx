import React from 'react';
import { Link } from 'react-router-dom';
import { products, spotlightProducts } from '../../data/products';
import ProductCard from '../ProductCard';
import './Wishlist.css';

const Wishlist = ({
  wishlistIds = [],
  cartItems = [],
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
  onToggleWishlist,
  compareIds = [],
  onToggleCompare
}) => {
  const savedProducts = products.filter((item) => wishlistIds.includes(item.id));

  const getCartMatch = (id) => {
    const matches = cartItems.filter((item) => item.id === id);
    if (matches.length === 0) return null;
    const totalQty = matches.reduce((sum, item) => sum + item.quantity, 0);
    return { ...matches[0], quantity: totalQty };
  };

  const handleMoveAllToBag = () => {
    savedProducts.forEach((product) => {
      onAddToCart(product, 1, product.variants?.[0]);
    });
    onOpenCart?.();
  };

  return (
    <div className="wishlist-page">
      <header className="wishlist-header">
        <span className="wishlist-eyebrow">Private Shortlist</span>
        <h1>Saved Pieces</h1>
        <p>
          {savedProducts.length === 0
            ? 'Curate pieces you wish to revisit or compare.'
            : `${savedProducts.length} ${savedProducts.length === 1 ? 'selection' : 'selections'} saved to your shortlist`}
        </p>
        {savedProducts.length > 0 && (
          <button type="button" className="wishlist-move-all-btn" onClick={handleMoveAllToBag}>
            Add All to Bag
          </button>
        )}
      </header>

      {savedProducts.length === 0 ? (
        <section className="wishlist-empty">
          <div className="wishlist-empty-box">
            <h2>Your Shortlist is Empty</h2>
            <p>
              Tap the heart icon on any piece across the storefront to preserve it here for later consideration.
            </p>
            <Link to="/shop" className="wishlist-explore-btn">Explore Collection</Link>
          </div>

          <div className="wishlist-suggestions">
            <h3>Curated Suggestions</h3>
            <div className="product-grid">
              {spotlightProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cartItem={getCartMatch(product.id)}
                  onAddToCart={onAddToCart}
                  onUpdateQuantity={onUpdateQuantity}
                  onOpenCart={onOpenCart}
                  isSaved={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  isCompared={compareIds.includes(product.id)}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="wishlist-grid-section">
          <div className="product-grid">
            {savedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cartItem={getCartMatch(product.id)}
                onAddToCart={onAddToCart}
                onUpdateQuantity={onUpdateQuantity}
                onOpenCart={onOpenCart}
                isSaved={true}
                onToggleWishlist={onToggleWishlist}
                isCompared={compareIds.includes(product.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Wishlist;
