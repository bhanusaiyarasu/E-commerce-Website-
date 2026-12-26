import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { products } from '../data/products';
import './CompareBar.css';

const CompareBar = ({ compareIds, onRemoveCompare, onClearCompare }) => {
  const location = useLocation();

  if (compareIds.length === 0 || location.pathname === '/compare') {
    return null;
  }

  const comparedItems = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (comparedItems.length === 0) return null;

  return (
    <div className="compare-bar-wrap" role="region" aria-label="Product comparison tray">
      <div className="compare-bar">
        <div className="compare-bar-items">
          <span className="compare-bar-label">Compare ({comparedItems.length}/3)</span>
          {comparedItems.map((item) => (
            <div key={item.id} className="compare-bar-chip">
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
              <button
                type="button"
                onClick={() => onRemoveCompare(item.id)}
                aria-label={`Remove ${item.name} from comparison`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="compare-bar-actions">
          <button type="button" className="compare-clear-btn" onClick={onClearCompare}>
            Clear
          </button>
          <Link to="/compare" className="compare-go-btn">
            Compare Pieces
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompareBar;
