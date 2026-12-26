import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProductById, getRelatedProducts } from '../../data/products';
import ProductCard from '../ProductCard';
import './ProductDetail.css';

const galleryAngles = [
  { id: 'studio', label: 'Studio View', className: 'angle-studio' },
  { id: 'detail', label: 'Macro Detail', className: 'angle-detail' },
  { id: 'atelier', label: 'Atelier Tone', className: 'angle-atelier' }
];

const ProductDetailView = ({
  product,
  addToCart,
  updateQuantity,
  onOpenCart,
  cartItems,
  wishlistIds = [],
  onToggleWishlist,
  compareIds = [],
  onToggleCompare
}) => {
  const navigate = useNavigate();
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeAngle, setActiveAngle] = useState('studio');
  const [pincode, setPincode] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState(null);
  const [customReviews, setCustomReviews] = useState([]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', title: '', comment: '', rating: 5 });

  const relatedProducts = getRelatedProducts(product, 4);
  const isSaved = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const allReviews = [...customReviews, ...(product.reviews || [])];
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const currentBagItem = cartItems.find(
    (item) => item.id === product.id && (item.variant || '') === selectedVariant
  );

  const toggleWishlist = () => {
    onToggleWishlist?.(product.id);
  };

  const handleAddToBag = () => {
    addToCart(product, quantity, selectedVariant);
    onOpenCart?.();
  };

  const handleBuyNow = () => {
    if (!currentBagItem) {
      addToCart(product, quantity, selectedVariant);
    }
    navigate('/address');
  };

  const handleDeliveryCheck = (e) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (cleaned.length < 3) {
      setDeliveryStatus({
        ok: false,
        message: 'Enter a valid postal or ZIP code (at least 3 characters).'
      });
      return;
    }
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 4);
    const formattedDate = targetDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
    setDeliveryStatus({
      ok: true,
      message: `Complimentary Express delivery to ${cleaned} by ${formattedDate} (signature required).`
    });
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!newReview.author.trim() || !newReview.comment.trim()) return;
    setCustomReviews((prev) => [
      {
        author: newReview.author.trim(),
        location: 'Verified Buyer',
        rating: Number(newReview.rating),
        date: 'Just now',
        title: newReview.title.trim() || 'Refined selection',
        comment: newReview.comment.trim()
      },
      ...prev
    ]);
    setNewReview({ author: '', title: '', comment: '', rating: 5 });
    setReviewFormOpen(false);
  };

  return (
    <div className="pd-page">
      {/* Breadcrumb Trail */}
      <nav className="pd-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span>/</span>
        <span className="pd-crumb-current">{product.name}</span>
      </nav>

      {/* Main Flipkart-style Split View */}
      <div className="pd-main-grid">
        {/* Left Sticky Column: Thumbnails + Image + Primary Actions */}
        <div className="pd-gallery-column">
          <div className="pd-gallery-shell">
            <div className="pd-thumb-rail" role="tablist" aria-label="Product views">
              {galleryAngles.map((angle) => (
                <button
                  key={angle.id}
                  type="button"
                  role="tab"
                  aria-selected={activeAngle === angle.id}
                  className={`pd-thumb-btn ${activeAngle === angle.id ? 'active' : ''}`}
                  onClick={() => setActiveAngle(angle.id)}
                >
                  <img src={product.image} alt={`${product.name} - ${angle.label}`} className={angle.className} />
                  <span>{angle.label}</span>
                </button>
              ))}
            </div>

            <div className="pd-stage">
              {product.badge && <span className="pd-stage-badge">{product.badge}</span>}
              <button
                type="button"
                className={`pd-wishlist-btn ${isSaved ? 'saved' : ''}`}
                onClick={toggleWishlist}
                aria-label={isSaved ? 'Remove from saved items' : 'Save item'}
              >
                {isSaved ? '♥ Saved' : '♡ Save'}
              </button>
              <img
                src={product.image}
                alt={product.name}
                className={`pd-stage-img angle-${activeAngle}`}
              />
            </div>
          </div>

          <div className="pd-primary-cta-row">
            <button type="button" className="pd-add-btn" onClick={handleAddToBag}>
              {currentBagItem ? `Add More (${currentBagItem.quantity} in Bag)` : 'Add to Bag'}
            </button>
            <button type="button" className="pd-buy-btn" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="pd-details-column">
          <div className="pd-meta-top">
            <span className="pd-category-label">{product.category}</span>
            <div className="pd-meta-right">
              <button
                type="button"
                className={`pd-compare-inline-btn ${isCompared ? 'active' : ''}`}
                onClick={() => onToggleCompare?.(product.id)}
              >
                {isCompared ? '⇄ In Compare' : '⇄ Compare'}
              </button>
              <span className="pd-sku">REF. {product.sku}</span>
            </div>
          </div>

          <h1 className="pd-title">{product.name}</h1>
          <p className="pd-tagline">{product.tagline}</p>

          <div className="pd-rating-bar">
            <span className="pd-rating-pill">★ {product.rating.toFixed(1)}</span>
            <span className="pd-review-count">
              {product.reviewCount + customReviews.length} Verified Reviews
            </span>
            <span className="pd-stock-pill">● In Stock · Dispatches in 24 hrs</span>
          </div>

          <div className="pd-price-box">
            <div className="pd-price-row">
              <span className="pd-price">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="pd-original-price">${product.originalPrice.toFixed(2)}</span>
                  <span className="pd-discount-tag">{discountPercent}% Atelier Privilege</span>
                </>
              )}
            </div>
            <span className="pd-tax-note">Complimentary insured global shipping included</span>
          </div>

          {/* Variant & Quantity */}
          <div className="pd-selectors-card">
            {product.variants && product.variants.length > 0 && (
              <div className="pd-selector-group">
                <span className="pd-selector-label">
                  Selection: <strong>{selectedVariant}</strong>
                </span>
                <div className="pd-variant-chips">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      className={`pd-variant-chip ${selectedVariant === variant ? 'active' : ''}`}
                      onClick={() => setSelectedVariant(variant)}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pd-selector-group">
              <span className="pd-selector-label">Quantity</span>
              <div className="pd-qty-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  —
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Atelier Privileges (Offers Section) */}
          <section className="pd-offers-box" aria-label="Atelier privileges">
            <h2>Atelier Privileges</h2>
            <ul>
              <li>
                <span className="offer-tag">Transit</span>
                Complimentary insured global courier with live tracking milestones
              </li>
              <li>
                <span className="offer-tag">Presentation</span>
                Delivered in signature Husk &amp; Harbour rigid keepsake packaging
              </li>
              <li>
                <span className="offer-tag">Guarantee</span>
                14-day unworn return &amp; exchange privilege on all curated pieces
              </li>
              <li>
                <span className="offer-tag">Craft</span>
                Includes numbered provenance &amp; material care certificate
              </li>
            </ul>
          </section>

          {/* Delivery Estimator */}
          <section className="pd-delivery-box">
            <h2>Delivery Estimator</h2>
            <form className="pd-pincode-form" onSubmit={handleDeliveryCheck}>
              <input
                type="text"
                placeholder="Enter ZIP or Postal Code (e.g. SW1A 1AA)"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                aria-label="Postal or ZIP code"
              />
              <button type="submit">Check</button>
            </form>
            {deliveryStatus && (
              <p className={`pd-delivery-msg ${deliveryStatus.ok ? 'ok' : 'err'}`}>
                {deliveryStatus.message}
              </p>
            )}
          </section>

          {/* Description & Highlights */}
          <section className="pd-info-block">
            <h2>The Piece</h2>
            <p className="pd-description">{product.description}</p>
            <h3>Highlights</h3>
            <ul className="pd-highlights-list">
              {product.highlights.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </section>

          {/* Specifications Table */}
          <section className="pd-info-block">
            <h2>Specifications</h2>
            <div className="pd-specs-table">
              {product.specs.map((row) => (
                <div key={row.label} className="pd-spec-row">
                  <span className="pd-spec-key">{row.label}</span>
                  <span className="pd-spec-val">{row.value}</span>
                </div>
              ))}
              <div className="pd-spec-row">
                <span className="pd-spec-key">Care Guidance</span>
                <span className="pd-spec-val">{product.care}</span>
              </div>
            </div>
          </section>

          {/* Verified Reviews */}
          <section className="pd-reviews-section">
            <div className="pd-reviews-header">
              <div>
                <h2>Connoisseur Notes</h2>
                <p>
                  Rated <strong>{product.rating.toFixed(1)} / 5</strong> across {product.reviewCount + customReviews.length} verified impressions
                </p>
              </div>
              <button
                type="button"
                className="pd-write-review-btn"
                onClick={() => setReviewFormOpen((prev) => !prev)}
              >
                {reviewFormOpen ? 'Cancel' : 'Write a Note'}
              </button>
            </div>

            {reviewFormOpen && (
              <form className="pd-review-form" onSubmit={handleSubmitReview}>
                <div className="pd-review-form-row">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={newReview.author}
                    onChange={(e) => setNewReview((prev) => ({ ...prev, author: e.target.value }))}
                    required
                  />
                  <select
                    value={newReview.rating}
                    onChange={(e) => setNewReview((prev) => ({ ...prev, rating: e.target.value }))}
                    aria-label="Rating"
                  >
                    <option value={5}>5 Stars — Extraordinary</option>
                    <option value={4}>4 Stars — Refined</option>
                    <option value={3}>3 Stars — Satisfactory</option>
                  </select>
                </div>
                <input
                  type="text"
                  placeholder="Headline (optional)"
                  value={newReview.title}
                  onChange={(e) => setNewReview((prev) => ({ ...prev, title: e.target.value }))}
                />
                <textarea
                  rows="3"
                  placeholder="Share your experience with craftsmanship, fit, or finish..."
                  value={newReview.comment}
                  onChange={(e) => setNewReview((prev) => ({ ...prev, comment: e.target.value }))}
                  required
                />
                <button type="submit" className="pd-submit-review-btn">Publish Note</button>
              </form>
            )}

            <div className="pd-reviews-list">
              {allReviews.map((review, idx) => (
                <article key={idx} className="pd-review-card">
                  <div className="pd-review-top">
                    <span className="pd-review-stars">{'★'.repeat(review.rating)}</span>
                    <strong>{review.title}</strong>
                    <span className="pd-review-date">{review.date}</span>
                  </div>
                  <p>{review.comment}</p>
                  <span className="pd-review-author">
                    {review.author} · {review.location}
                  </span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Related Products Section */}
      <section className="pd-related-section">
        <div className="pd-related-header">
          <div>
            <span className="pd-related-eyebrow">Curated Pairing</span>
            <h2>Related Pieces</h2>
          </div>
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="pd-related-all-link"
          >
            Explore {product.category} →
          </Link>
        </div>

        <div className="pd-related-grid">
          {relatedProducts.map((rel) => {
            const relMatches = cartItems.filter((item) => item.id === rel.id);
            const relCartMatch = relMatches.length > 0
              ? { ...relMatches[0], quantity: relMatches.reduce((sum, item) => sum + item.quantity, 0) }
              : null;
            return (
              <ProductCard
                key={rel.id}
                product={rel}
                cartItem={relCartMatch}
                onAddToCart={addToCart}
                onUpdateQuantity={updateQuantity}
                onOpenCart={onOpenCart}
                isSaved={wishlistIds.includes(rel.id)}
                onToggleWishlist={onToggleWishlist}
                isCompared={compareIds.includes(rel.id)}
                onToggleCompare={onToggleCompare}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
};

const ProductDetail = ({
  addToCart,
  updateQuantity,
  onOpenCart,
  cartItems,
  wishlistIds,
  onToggleWishlist,
  compareIds,
  onToggleCompare
}) => {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="pd-not-found">
        <h1>Piece Not Found</h1>
        <p>The curated piece you requested is unavailable or has been archived.</p>
        <Link to="/shop" className="pd-back-shop-btn">Return to Collections</Link>
      </div>
    );
  }

  return (
    <ProductDetailView
      key={product.id}
      product={product}
      addToCart={addToCart}
      updateQuantity={updateQuantity}
      onOpenCart={onOpenCart}
      cartItems={cartItems}
      wishlistIds={wishlistIds}
      onToggleWishlist={onToggleWishlist}
      compareIds={compareIds}
      onToggleCompare={onToggleCompare}
    />
  );
};

export default ProductDetail;
