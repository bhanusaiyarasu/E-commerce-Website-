import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { categories, collections, products, spotlightProducts } from '../../data/products'
import Marquee from '../Marquee'
import ProductCard from '../ProductCard'
import storyImg from '../../assets/about_story.png'

const atelierStatements = [
  'Raw Nature · Refined Living',
  'Complimentary Global Shipping',
  'Small-Batch Signature Scents',
  'Full-Grain Artisan Leather',
  'Timeless Horology',
  '14-Day Atelier Returns'
];

const materialCategories = [
  { label: 'Timepieces', category: 'Timepieces' },
  { label: 'Fine Leather', category: 'Leather' },
  { label: 'Signature Scents', category: 'Scents' },
  { label: 'Tailored Apparel', category: 'Apparel' },
  { label: 'Modern Tech', category: 'Tech' },
  { label: 'Refined Accessories', category: 'Accessories' },
  { label: 'Home Objects', category: 'Home' }
];

const atelierPillars = [
  {
    number: '01',
    title: 'Global Transit',
    text: 'Complimentary, insured worldwide dispatch with signature delivery milestones.',
    link: '/shipping-returns',
    cta: 'Shipping Policy'
  },
  {
    number: '02',
    title: 'Atelier Returns',
    text: 'Fourteen days to inspect your selection at home, with effortless exchanges.',
    link: '/shipping-returns#returns',
    cta: 'Return Standards'
  },
  {
    number: '03',
    title: 'Material Provenance',
    text: 'Unfiltered natural leather, weathered stone, and cold-poured botanical blends.',
    link: '/about',
    cta: 'Our Ethos'
  },
  {
    number: '04',
    title: 'Private Concierge',
    text: 'Dedicated assistance for bespoke inquiries, care guidance, and gifting.',
    link: '/contact',
    cta: 'Connect'
  }
];

const Home = ({
  addToCart,
  cartItems,
  updateQuantity,
  onOpenCart,
  wishlistIds = [],
  onToggleWishlist,
  compareIds = [],
  onToggleCompare
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');

  const getItemInCart = (id) => {
    const matches = cartItems.filter((item) => item.id === id);
    if (matches.length === 0) return null;
    const totalQty = matches.reduce((sum, item) => sum + item.quantity, 0);
    return { ...matches[0], quantity: totalQty };
  };

  const openCollection = (category) => {
    navigate(`/shop?category=${encodeURIComponent(category)}`);
  };

  const handleQuickAdd = (product) => {
    addToCart(product, 1, product.variants?.[0]);
    onOpenCart?.();
  };

  const tabProducts = (activeTab === 'All'
    ? products
    : products.filter((item) => item.category === activeTab)
  ).slice(0, 4);

  const [leadSpotlight, ...secondarySpotlights] = spotlightProducts;

  return (
    <main>
      <div className="page-home">
        <h1>Husk & Harbour</h1>
        <p>Raw Nature. Refined Living.</p>
        <div className="btn">
          <button type="button" className="shopbtn" onClick={() => navigate('/shop')}>Shop Now</button>
          <button type="button" className="contactbtn" onClick={() => navigate('/contact')}>Contact</button>
        </div>
      </div>

      {/* Top Atelier Ticker Marquee */}
      <Marquee
        items={atelierStatements}
        ariaLabel="Husk and Harbour highlights"
      />

      <section className="featured-collections">
        <div className="section-header">
          <h2>Curated Collections</h2>
          <p>Explore our handpicked selections of premium items.</p>
        </div>
        <div className="collections-grid">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="collection-card"
              onClick={() => openCollection(collection.category)}
            >
              <div className="collection-img-wrapper">
                <img src={collection.image} alt={collection.name} />
                <div className="collection-overlay">
                  <h3>{collection.name}</h3>
                  <p>{collection.description}</p>
                  <button
                    type="button"
                    className="view-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      openCollection(collection.category);
                    }}
                  >
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spotlight Bento Product Grid */}
      <section className="bento-spotlight">
        <div className="section-header">
          <span className="bento-eyebrow">Signature Icons</span>
          <h2>The Spotlight Edit</h2>
          <p>Architectural essentials curated for daily ritual and enduring form.</p>
        </div>

        <div className="bento-grid">
          {leadSpotlight && (
            <article className="bento-card bento-lead">
              <Link to={`/product/${leadSpotlight.id}`} className="bento-img-link">
                <img src={leadSpotlight.image} alt={leadSpotlight.name} />
                <span className="bento-badge">{leadSpotlight.badge || leadSpotlight.category}</span>
              </Link>
              <div className="bento-overlay-content">
                <span className="bento-cat">{leadSpotlight.category} · ★ {leadSpotlight.rating.toFixed(1)}</span>
                <Link to={`/product/${leadSpotlight.id}`} className="bento-title-link">
                  <h3>{leadSpotlight.name}</h3>
                </Link>
                <p>{leadSpotlight.tagline}</p>
                <div className="bento-footer">
                  <span className="bento-price">${leadSpotlight.price}</span>
                  <div className="bento-actions">
                    <Link to={`/product/${leadSpotlight.id}`} className="bento-detail-btn">View Details</Link>
                    <button type="button" className="bento-quick-btn" onClick={() => handleQuickAdd(leadSpotlight)}>
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          <div className="bento-side-grid">
            {secondarySpotlights.map((item, idx) => (
              <article key={item.id} className={`bento-card bento-sub ${idx === 0 ? 'bento-wide' : ''}`}>
                <Link to={`/product/${item.id}`} className="bento-img-link">
                  <img src={item.image} alt={item.name} />
                  <span className="bento-badge">{item.badge || item.category}</span>
                </Link>
                <div className="bento-sub-body">
                  <div className="bento-sub-top">
                    <span className="bento-sub-cat">{item.category}</span>
                    <span className="bento-sub-rating">★ {item.rating.toFixed(1)}</span>
                  </div>
                  <Link to={`/product/${item.id}`} className="bento-sub-title">
                    <h3>{item.name}</h3>
                  </Link>
                  <p>{item.tagline}</p>
                  <div className="bento-sub-footer">
                    <span className="bento-sub-price">${item.price}</span>
                    <div className="bento-sub-actions">
                      <Link to={`/product/${item.id}`} className="bento-text-link">Details</Link>
                      <button type="button" className="bento-sub-add" onClick={() => handleQuickAdd(item)}>
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Craft & Provenance Section */}
      <section className="editorial-showcase">
        <div className="editorial-grid">
          <div className="editorial-media">
            <img src={storyImg} alt="Husk and Harbour coastal stone atelier" />
          </div>
          <div className="editorial-copy">
            <span className="editorial-eyebrow">The Husk &amp; Harbour Ethos</span>
            <h2>From Untamed Origin to Quiet Sanctuary</h2>
            <p>
              Every piece begins with raw material character—supple full-grain hides, brushed alloy,
              and coastal botanical notes—finished with deliberate restraint so it ages gracefully
              alongside your daily rituals.
            </p>
            <div className="editorial-specs">
              <div className="editorial-spec">
                <span>01</span>
                <strong>Natural Provenance</strong>
              </div>
              <div className="editorial-spec">
                <span>02</span>
                <strong>Hand-Finished Detail</strong>
              </div>
              <div className="editorial-spec">
                <span>03</span>
                <strong>Built for Longevity</strong>
              </div>
            </div>
            <Link to="/about" className="editorial-cta">Discover Our Story</Link>
          </div>
        </div>
      </section>

      {/* Interactive Category-Tabbed Product Showcase */}
      <section className="featured-products">
        <div className="section-header showcase-header">
          <h2>Browse By Craft</h2>
          <p>Select a category to preview signature pieces or view full details.</p>
        </div>

        <div className="showcase-tabs" role="tablist" aria-label="Product categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeTab === cat}
              className={`showcase-tab ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {tabProducts.map((product) => (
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

        <div className="showcase-more-wrap">
          <Link
            to={activeTab === 'All' ? '/shop' : `/shop?category=${encodeURIComponent(activeTab)}`}
            className="showcase-more-link"
          >
            Explore Full {activeTab === 'All' ? 'Collection' : activeTab} →
          </Link>
        </div>
      </section>

      {/* Interactive Category Marquee */}
      <Marquee
        items={materialCategories}
        variant="marquee-light"
        reverse
        separator="◆"
        ariaLabel="Browse categories"
        onItemClick={(entry) => openCollection(entry.category)}
      />

      {/* Harbour Promise & Concierge Pillars */}
      <section className="atelier-pillars">
        <div className="section-header">
          <h2>The Harbour Standard</h2>
          <p>Intentional service at every stage of ownership.</p>
        </div>
        <div className="pillars-grid">
          {atelierPillars.map((pillar) => (
            <article key={pillar.number} className="pillar-card">
              <span className="pillar-number">{pillar.number}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
              <Link to={pillar.link} className="pillar-link">{pillar.cta}</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home
