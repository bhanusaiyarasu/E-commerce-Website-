import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import rawImg from '../../assets/about_raw.png';
import refinedImg from '../../assets/about_refined.png';
import storyImg from '../../assets/about_story.png';
import './Journal.css';

const journalIssues = [
  {
    issue: 'Issue 01 · Material Study',
    title: 'Patina Over Perfection',
    date: 'Autumn / Winter Dispatch',
    image: rawImg,
    alt: 'Weathered timber and raw coastal stone',
    excerpt:
      'Unlike coated synthetic hides engineered to freeze in time, vegetable-tanned Tuscan leather records every journey. Exposure to sunlight, rain, and daily handling deepens its tone from muted warmth to burnished obsidian-amber.',
    productIds: [2, 5, 10]
  },
  {
    issue: 'Issue 02 · Quiet Sanctuary',
    title: 'Stone, Glass & Coastal Light',
    date: 'Atelier Monograph',
    image: refinedImg,
    alt: 'Glass vessel resting on raw slate by harbour window',
    excerpt:
      'Refined living rarely comes from abundance; it arrives when every surface in a room earns its keep. Pairing unglazed stoneware and cold-poured botanical wax with raw mineral textures anchors a space in quiet stillness.',
    productIds: [3, 13, 16]
  },
  {
    issue: 'Issue 03 · Field Notes',
    title: 'Built For The Crossing',
    date: 'Harbour Lookbook',
    image: storyImg,
    alt: 'Stone sanctuary overlooking a coastal loch',
    excerpt:
      'From brisk pier mornings to late studio hours, our seasonal outerwear and horology pieces are proportioned for movement—balancing brushed steel dials, storm-welted suede, and double-faced wool.',
    productIds: [1, 18, 19]
  }
];

const Journal = ({ onAddToCart, onOpenCart }) => {
  return (
    <div className="journal-page">
      <header className="journal-hero">
        <span className="journal-eyebrow">Editorial Archive</span>
        <h1>The Harbour Journal</h1>
        <p>Notes on natural provenance, enduring craftsmanship, and unhurried ritual.</p>
      </header>

      <div className="journal-entries">
        {journalIssues.map((entry, idx) => {
          const featured = entry.productIds
            .map((id) => products.find((p) => p.id === id))
            .filter(Boolean);

          return (
            <article
              key={entry.issue}
              className={`journal-article ${idx % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="journal-media">
                <img src={entry.image} alt={entry.alt} />
              </div>

              <div className="journal-body">
                <div className="journal-meta">
                  <span>{entry.issue}</span>
                  <span>{entry.date}</span>
                </div>
                <h2>{entry.title}</h2>
                <p>{entry.excerpt}</p>

                <div className="journal-shop-look">
                  <h3>Shop This Issue</h3>
                  <div className="journal-look-list">
                    {featured.map((item) => (
                      <div key={item.id} className="journal-look-item">
                        <Link to={`/product/${item.id}`} className="journal-look-thumb">
                          <img src={item.image} alt={item.name} />
                        </Link>
                        <div className="journal-look-info">
                          <Link to={`/product/${item.id}`}>{item.name}</Link>
                          <span>${item.price}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onAddToCart(item, 1, item.variants?.[0]);
                            onOpenCart?.();
                          }}
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Journal;
