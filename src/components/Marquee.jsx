import React from 'react';

const Marquee = ({
  items,
  variant = '',
  reverse = false,
  separator = '✦',
  ariaLabel,
  onItemClick
}) => {
  const repeatedItems = [...items, ...items];

  return (
    <section
      className={`marquee-band ${variant}`.trim()}
      aria-label={ariaLabel}
    >
      <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`.trim()}>
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="marquee-group" aria-hidden={dupIndex === 1}>
            {repeatedItems.map((item, idx) => {
              const label = typeof item === 'string' ? item : item.label;
              if (onItemClick && typeof item !== 'string') {
                return (
                  <button
                    key={`${dupIndex}-${idx}`}
                    type="button"
                    tabIndex={dupIndex === 1 ? -1 : 0}
                    className="marquee-category-link"
                    onClick={() => onItemClick(item)}
                  >
                    <span>{label}</span>
                    <span className="marquee-separator" aria-hidden="true">{separator}</span>
                  </button>
                );
              }

              return (
                <span key={`${dupIndex}-${idx}`} className="marquee-item">
                  <span>{label}</span>
                  <span className="marquee-separator" aria-hidden="true">{separator}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
