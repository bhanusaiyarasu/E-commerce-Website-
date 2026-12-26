import React from 'react';
import { Link } from 'react-router-dom';
import { policies, policyTabs } from '../../data/policies';
import './Termsofservice.css';

const PolicyPage = ({ policyKey = 'terms' }) => {
  const policy = policies[policyKey] || policies.terms;

  return (
    <div className="tos-container">
      <header className="tos-header">
        <h1>{policy.title}</h1>
        <p>{policy.subtitle}</p>
        <nav className="policy-nav" aria-label="Legal and policy navigation">
          {policyTabs.map((tab) => (
            <Link
              key={tab.key}
              to={tab.path}
              className={`policy-tab ${tab.key === policyKey ? 'active' : ''}`}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="tos-content">
        {policy.highlights && (
          <div className="policy-highlights">
            {policy.highlights.map((item) => (
              <div key={item.label} className="policy-highlight-item">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        )}

        {policy.sections.map((section) => (
          <section key={section.heading} id={section.id} className="tos-section">
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
            {section.list && (
              <ul>
                {section.list.map((entry, idx) => (
                  <li key={idx}>{entry}</li>
                ))}
              </ul>
            )}
            {section.storageEntries && (
              <div className="policy-storage-grid">
                {section.storageEntries.map((entry) => (
                  <div key={entry.key} className="policy-storage-card">
                    <div className="storage-card-header">
                      <code>{entry.key}</code>
                      <span>{entry.purpose}</span>
                    </div>
                    <p>{entry.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}

        <p className="last-updated">Last Updated: {policy.lastUpdated}</p>
      </main>
    </div>
  );
};

export default PolicyPage;
