import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import './Compare.css';

const Compare = ({
  compareIds = [],
  onAddCompareId,
  onRemoveCompare,
  onClearCompare,
  onAddToCart,
  onOpenCart
}) => {
  const selectedProducts = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const availableOptions = products.filter((p) => !compareIds.includes(p.id));
  const emptySlots = Math.max(0, 3 - selectedProducts.length);

  const handleSelectProduct = (e) => {
    const val = Number(e.target.value);
    if (val) {
      onAddCompareId(val);
    }
  };

  return (
    <div className="compare-page">
      <header className="compare-header">
        <span className="compare-eyebrow">Atelier Evaluation</span>
        <h1>Compare Pieces</h1>
        <p>Inspect materials, pricing, variants, and craftsmanship side by side.</p>
        {selectedProducts.length > 0 && (
          <button type="button" className="compare-reset-all" onClick={onClearCompare}>
            Reset Comparison
          </button>
        )}
      </header>

      <div className="compare-table-scroll">
        <div className="compare-grid">
          <div className="compare-labels-col">
            <div className="compare-head-cell compare-label-head">Specification</div>
            <div className="compare-cell">Category</div>
            <div className="compare-cell">Price</div>
            <div className="compare-cell">Rating</div>
            <div className="compare-cell">Reference</div>
            <div className="compare-cell">Selections</div>
            <div className="compare-cell">Key Specs</div>
            <div className="compare-cell">Care</div>
            <div className="compare-cell">Action</div>
          </div>

          {selectedProducts.map((item) => (
            <div key={item.id} className="compare-item-col">
              <div className="compare-head-cell">
                <button
                  type="button"
                  className="compare-col-remove"
                  onClick={() => onRemoveCompare(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  ✕
                </button>
                <Link to={`/product/${item.id}`} className="compare-col-img">
                  <img src={item.image} alt={item.name} />
                </Link>
                <Link to={`/product/${item.id}`} className="compare-col-title">
                  <h3>{item.name}</h3>
                </Link>
                <p className="compare-col-tagline">{item.tagline}</p>
              </div>

              <div className="compare-cell">{item.category}</div>
              <div className="compare-cell compare-price-val">${item.price.toFixed(2)}</div>
              <div className="compare-cell">★ {item.rating.toFixed(1)} ({item.reviewCount})</div>
              <div className="compare-cell">{item.sku}</div>
              <div className="compare-cell">{item.variants.join(' · ')}</div>
              <div className="compare-cell compare-specs-cell">
                {item.specs.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <strong>{s.label}:</strong> {s.value}
                  </div>
                ))}
              </div>
              <div className="compare-cell">{item.care}</div>
              <div className="compare-cell compare-action-cell">
                <button
                  type="button"
                  className="compare-add-btn"
                  onClick={() => {
                    onAddToCart(item, 1, item.variants?.[0]);
                    onOpenCart?.();
                  }}
                >
                  Add to Bag
                </button>
                <Link to={`/product/${item.id}`} className="compare-view-link">
                  Full Details
                </Link>
              </div>
            </div>
          ))}

          {Array.from({ length: emptySlots }).map((_, idx) => (
            <div key={`empty-${idx}`} className="compare-item-col compare-empty-col">
              <div className="compare-head-cell compare-slot-picker">
                <span className="slot-num">Slot 0{selectedProducts.length + idx + 1}</span>
                <h3>Add a Piece</h3>
                <p>Select any item from the collection to compare side by side.</p>
                <select
                  defaultValue=""
                  onChange={handleSelectProduct}
                  aria-label="Choose product to compare"
                >
                  <option value="" disabled>Choose a piece...</option>
                  {availableOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name} — ${opt.price} ({opt.category})
                    </option>
                  ))}
                </select>
              </div>
              <div className="compare-cell compare-dash">—</div>
              <div className="compare-cell compare-dash">—</div>
              <div className="compare-cell compare-dash">—</div>
              <div className="compare-cell compare-dash">—</div>
              <div className="compare-cell compare-dash">—</div>
              <div className="compare-cell compare-dash">—</div>
              <div className="compare-cell compare-dash">—</div>
              <div className="compare-cell compare-dash">—</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Compare;
