import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './CareGuide.css';

const careTopics = {
  leather: {
    label: 'Fine Leather',
    subtitle: 'Full-Grain Vegetable-Tanned Hides & Suede',
    steps: [
      { title: 'Brush & Dust Weekly', detail: 'Gently lift surface dust with a dry horsehair brush or soft cotton cloth before moisture settles into creases.' },
      { title: 'Condition Seasonally', detail: 'Apply a pea-sized touch of neutral beeswax balm every 4–6 months to replenish natural oils and prevent dry cracking.' },
      { title: 'Allow Natural Drying', detail: 'If caught in coastal rain, blot gently and air-dry at room temperature away from direct radiators or hairdryers.' },
      { title: 'Store Breathably', detail: 'Rest bags stuffed lightly with acid-free tissue inside their cotton dust bag, never sealed inside plastic.' }
    ]
  },
  timepieces: {
    label: 'Timepieces',
    subtitle: 'Brushed 316L Steel & Sapphire Crystal',
    steps: [
      { title: 'Microfiber Polish', detail: 'Wipe the sapphire crystal and brushed steel caseback daily to clear salt air and skin oils.' },
      { title: 'Respect Water Ratings', detail: 'Our 5 ATM rating withstands rain and hand-washing; remove leather-strapped pieces before swimming or saunas.' },
      { title: 'Crown Integrity', detail: 'Always ensure the crown sits flush against the case after setting the time before exposing to moisture.' },
      { title: 'Avoid Magnetic Fields', detail: 'Rest watches away from heavy laptop speaker magnets or inductive charging pads overnight.' }
    ]
  },
  scents: {
    label: 'Botanical Scents',
    subtitle: 'Small-Batch Soy & Coconut Wax Vessels',
    steps: [
      { title: 'Trim Before Every Light', detail: 'Clip the braided cotton wick to 5mm prior to lighting for a calm flame with zero soot.' },
      { title: 'Honor The First Burn', detail: 'Let the initial burn run 2–3 hours until the wax pool reaches the vessel wall to prevent tunneling.' },
      { title: 'Draft-Free Placement', detail: 'Burn away from open windows or vents so the aromatic oils disperse evenly across the room.' },
      { title: 'Repurpose The Vessel', detail: 'Once 10mm of wax remains, gently warm and clean the mineral glass jar for studio stationery.' }
    ]
  },
  apparel: {
    label: 'Wool & Footwear',
    subtitle: 'Virgin Wool Overcoats & Welted Boots',
    steps: [
      { title: 'Cedar Shapes Everything', detail: 'Insert aromatic cedar shoe trees after wear and hang heavy wool coats on wide contoured wooden hangers.' },
      { title: 'Rest Between Wears', detail: 'Allow leather soles and suedes 24 hours between outings so natural perspiration evaporates cleanly.' },
      { title: 'Steam, Never Press', detail: 'Relax travel creases in virgin wool using vertical warm steam rather than direct iron contact.' },
      { title: 'Specialist Care Only', detail: 'Treat aniline leather jackets and wool coats with specialist dry cleaning once per season.' }
    ]
  }
};

const CareGuide = () => {
  const [activeTopic, setActiveTopic] = useState('leather');
  const current = careTopics[activeTopic];

  return (
    <div className="care-page">
      <header className="care-header">
        <span className="care-eyebrow">Longevity &amp; Proportion</span>
        <h1>Material Care &amp; Sizing</h1>
        <p>Preserving the character of organic materials and selecting your exact atelier fit.</p>
      </header>

      <section className="care-rituals-section">
        <div className="care-tabs" role="tablist" aria-label="Material care categories">
          {Object.entries(careTopics).map(([key, topic]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeTopic === key}
              className={`care-tab ${activeTopic === key ? 'active' : ''}`}
              onClick={() => setActiveTopic(key)}
            >
              {topic.label}
            </button>
          ))}
        </div>

        <div className="care-panel">
          <div className="care-panel-head">
            <h2>{current.label}</h2>
            <p>{current.subtitle}</p>
          </div>
          <div className="care-steps-grid">
            {current.steps.map((step, idx) => (
              <div key={step.title} className="care-step-card">
                <span>0{idx + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="care-sizing-section">
        <div className="care-sizing-header">
          <h2>Atelier Sizing Reference</h2>
          <p>Quick proportion charts across timepieces, outerwear, and welted footwear.</p>
        </div>

        <div className="care-tables-grid">
          <div className="care-table-card">
            <h3>Outerwear Fit (Chest / Shoulder)</h3>
            <table>
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Chest (in)</th>
                  <th>Chest (cm)</th>
                  <th>Fit Note</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>S</td><td>36–38&quot;</td><td>91–97</td><td>Trim tailored</td></tr>
                <tr><td>M</td><td>39–41&quot;</td><td>99–104</td><td>Classic layer</td></tr>
                <tr><td>L</td><td>42–44&quot;</td><td>107–112</td><td>Relaxed drape</td></tr>
                <tr><td>XL</td><td>45–47&quot;</td><td>114–119</td><td>Generous cut</td></tr>
              </tbody>
            </table>
          </div>

          <div className="care-table-card">
            <h3>Footwear Conversion</h3>
            <table>
              <thead>
                <tr>
                  <th>UK</th>
                  <th>US</th>
                  <th>EU</th>
                  <th>Foot Length</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>7</td><td>8</td><td>41</td><td>26.0 cm</td></tr>
                <tr><td>8</td><td>9</td><td>42</td><td>26.8 cm</td></tr>
                <tr><td>9</td><td>10</td><td>43</td><td>27.7 cm</td></tr>
                <tr><td>10</td><td>11</td><td>44</td><td>28.5 cm</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="care-watch-strip">
          <div>
            <strong>38mm Case Diameter</strong>
            <span>Suited to wrists 15–17.5 cm · Dress &amp; understated studio wear</span>
          </div>
          <div>
            <strong>40mm Case Diameter</strong>
            <span>Suited to wrists 17.5–20 cm · Contemporary everyday presence</span>
          </div>
          <Link to="/shop" className="care-shop-btn">Browse Collection</Link>
        </div>
      </section>
    </div>
  );
};

export default CareGuide;
