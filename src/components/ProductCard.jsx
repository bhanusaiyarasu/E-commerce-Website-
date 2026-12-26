import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({
  product,
  cartItem,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
  isSaved = false,
  onToggleWishlist,
  isCompared = false,
  onToggleCompare,
  showCategoryTag = true
}) => {
  const handleAdd = () => {
    onAddToCart(product, 1, product.variants?.[0]);
    onOpenCart?.();
  };

  return (
    <article className="hh-product-card">
      <div className="hh-card-media">
        <Link to={`/product/${product.id}`} className="hh-card-img-link">
          <img src={product.image} alt={product.name} />
        </Link>
        {showCategoryTag && (
          <span className="hh-card-category">{product.category}</span>
        )}
        <div className="hh-card-overlay-actions">
          {onToggleWishlist && (
            <button
              type="button"
              className={`hh-card-icon-btn ${isSaved ? 'active' : ''}`}
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              title={isSaved ? 'Saved' : 'Save piece'}
            >
              {isSaved ? '♥' : '♡'}
            </button>
          )}
          {onToggleCompare && (
            <button
              type="button"
              className={`hh-card-icon-btn ${isCompared ? 'active' : ''}`}
              onClick={() => onToggleCompare(product.id)}
              aria-label={isCompared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
              title={isCompared ? 'In comparison' : 'Compare piece'}
            >
              ⇄
            </button>
          )}
        </div>
      </div>

      <div className="hh-card-body">
        <Link to={`/product/${product.id}`} className="hh-card-title-link">
          <h3>{product.name}</h3>
        </Link>
        <div className="hh-card-meta">
          <span className="hh-card-price">${product.price}</span>
          {product.rating && (
            <span className="hh-card-rating">★ {product.rating.toFixed(1)}</span>
          )}
        </div>

        {cartItem ? (
          <div className="product-quantity-selector">
            <button
              type="button"
              onClick={() => onUpdateQuantity(cartItem.cartItemId || product.id, -1)}
              aria-label="Decrease quantity"
            >
              —
            </button>
            <span>{cartItem.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(cartItem.cartItemId || product.id, 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        ) : (
          <button type="button" className="add-btn" onClick={handleAdd}>
            Add to Bag
          </button>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
