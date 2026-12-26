export const policyTabs = [
  { key: 'terms', label: 'Terms & Conditions', path: '/termsofservice' },
  { key: 'shipping', label: 'Shipping & Returns', path: '/shipping-returns' },
  { key: 'privacy', label: 'Privacy Policy', path: '/privacy-policy' },
  { key: 'cookies', label: 'Cookie Policy', path: '/cookie-policy' }
];

export const policies = {
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Refining the Standards of Living',
    lastUpdated: 'April 2026',
    highlights: [
      { label: 'Atelier Guarantee', value: 'Authenticated Materials' },
      { label: 'Return Window', value: '14 Days Unworn' },
      { label: 'Global Transit', value: 'Complimentary Shipping' }
    ],
    sections: [
      {
        heading: '1. Agreement to Terms',
        paragraphs: [
          'By accessing, browsing, or placing an order with Husk & Harbour, you agree to be bound by these Terms & Conditions and all applicable policies referenced herein, including our Privacy Policy, Shipping & Returns Policy, and Cookie Policy.',
          'If you do not agree with any provision of these terms, please refrain from using our digital storefront or placing an order.'
        ]
      },
      {
        heading: '2. Eligibility & Account Stewardship',
        paragraphs: [
          'To register an account or complete a purchase, you must be at least 18 years of age (or the age of majority in your jurisdiction) and provide accurate, current contact and delivery information.',
          'You are responsible for maintaining the confidentiality of your account credentials and for all activity conducted under your profile.'
        ]
      },
      {
        heading: '3. Luxury Standards & Natural Material Variations',
        paragraphs: [
          'We curate pieces crafted from organic hides, stone-inspired finishes, brushed alloys, and botanical wax blends. Subtle variations in grain, tone, or patina are inherent signatures of natural provenance rather than manufacturing defects.',
          'While we make every effort to display accurate imagery and specifications, screen calibrations vary. We reserve the right to update product details, adjust pricing, or discontinue limited-edition items without prior notice.'
        ]
      },
      {
        heading: '4. Pricing, Taxes & Payment Authorization',
        paragraphs: [
          'All listed prices are displayed in US Dollars (USD) unless stated otherwise. Applicable taxes—calculated at checkout—and any regional customs duties are disclosed or governed by destination regulations.',
          'Orders are authorized at submission through supported card, private banking, or mobile payment channels. We reserve the right to decline or cancel orders exhibiting irregular verification details.'
        ]
      },
      {
        heading: '5. Order Acceptance, Modifications & Cancellations',
        paragraphs: [
          'Your order confirmation constitutes receipt of your request and initiates atelier preparation. Final acceptance occurs upon dispatch confirmation.',
          'Should you wish to modify a delivery address or cancel an order prior to dispatch, please reach our concierge promptly via concierge@huskharbour.com. Once an order departs the atelier, standard return procedures apply.'
        ]
      },
      {
        id: 'shipping',
        heading: '6. Global Shipping & Delivery',
        paragraphs: [
          'Husk & Harbour provides complimentary global shipping across curated collections. Delivery timelines provided at checkout and on our Shipment Status page are good-faith estimates and may vary due to carrier schedules or customs clearance.',
          'Risk of loss transfers upon confirmed signature delivery to the destination address supplied at checkout.'
        ]
      },
      {
        id: 'returns',
        heading: '7. Returns, Exchanges & Refunds',
        paragraphs: [
          'Unworn, unused items accompanied by original packaging, dust bags, seals, and proof of purchase may be returned or exchanged within 14 days of delivery. Please consult our Shipping & Returns Policy for full eligibility criteria.'
        ]
      },
      {
        heading: '8. Intellectual Property',
        paragraphs: [
          'All trademarks, the Husk & Harbour crest, photography, editorial copy, product designs, and site code are the exclusive intellectual property of Husk & Harbour and may not be reproduced, distributed, or exploited commercially without prior written permission.'
        ]
      },
      {
        heading: '9. Prohibited Conduct',
        paragraphs: [
          'You agree not to misuse this storefront through automated scraping, unauthorized access attempts, interference with checkout infrastructure, or submission of fraudulent payment or contact data.'
        ]
      },
      {
        heading: '10. Disclaimers & Limitation of Liability',
        paragraphs: [
          'Except as required by mandatory consumer protection law, products and digital services are provided on an "as is" and "as available" basis. Husk & Harbour shall not be liable for indirect, incidental, or consequential damages arising from site unavailability or improper product care.'
        ]
      },
      {
        heading: '11. Governing Law & Contact',
        paragraphs: [
          'These Terms & Conditions are governed by applicable international commerce and consumer standards where Husk & Harbour operates. Inquiries regarding these terms may be directed to concierge@huskharbour.com or through our Contact page.'
        ]
      }
    ]
  },

  shipping: {
    title: 'Shipping & Returns',
    subtitle: 'White-Glove Dispatch & Effortless Exchanges',
    lastUpdated: 'April 2026',
    highlights: [
      { label: 'Atelier Prep', value: '1–2 Business Days' },
      { label: 'UK & Europe', value: '2–4 Business Days' },
      { label: 'North America', value: '3–5 Business Days' },
      { label: 'Return Window', value: '14 Days Unworn' }
    ],
    sections: [
      {
        heading: '1. Atelier Preparation & Inspection',
        paragraphs: [
          'Every Husk & Harbour order undergoes careful hand-inspection, protective wrapping, and quality verification before leaving our atelier. Orders placed Monday through Friday are typically prepared within 1–2 business days.'
        ]
      },
      {
        heading: '2. Complimentary Global Shipping',
        paragraphs: [
          'We are pleased to offer complimentary insured shipping on every collection order—no minimum spend required. Estimated transit times following dispatch are:',
        ],
        list: [
          'United Kingdom & European Union: 2–4 business days via priority courier.',
          'United States & Canada: 3–5 business days via insured air express.',
          'Asia-Pacific & Rest of World: 5–8 business days depending on regional customs clearance.'
        ]
      },
      {
        heading: '3. Signature Delivery & Live Tracking',
        paragraphs: [
          'To protect high-value pieces in transit, shipments require a signature upon arrival. Once your order enters atelier preparation, you can review milestone updates anytime through the Track Your Order page using your order identifier.'
        ]
      },
      {
        heading: '4. Customs, Duties & Import Taxes',
        paragraphs: [
          'International shipments may be subject to local import duties, VAT, or customs inspection fees levied by the destination country. Unless explicitly included at checkout, these charges remain the responsibility of the recipient.'
        ]
      },
      {
        id: 'returns',
        heading: '5. 14-Day Return & Exchange Eligibility',
        paragraphs: [
          'If a selection does not feel right in your space or wardrobe, you may request a return or exchange within 14 calendar days of delivery, provided the following conditions are met:'
        ],
        list: [
          'Items must be completely unworn, unwashed, and free of marks, scents, or alterations.',
          'Original presentation boxes, protective pouches, authenticity cards, and unbroken seals must be intact.',
          'For hygiene and craft preservation, lit or unsealed candles, grooming kits, and bespoke monogrammed items are final sale unless faulty.'
        ]
      },
      {
        heading: '6. Damaged or Incorrect Arrivals',
        paragraphs: [
          'In the rare event that your parcel arrives damaged or differs from your confirmation, please notify concierge@huskharbour.com within 48 hours of delivery with your order identifier and clear photographs so we can arrange an immediate priority replacement.'
        ]
      },
      {
        heading: '7. Refund Processing Timeline',
        paragraphs: [
          'Once your returned parcel is received and inspected by our atelier team, approved refunds are issued back to your original payment method within 5–7 business days. Bank posting times may vary by financial institution.'
        ]
      }
    ]
  },

  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Discretion & Stewardship of Your Personal Data',
    lastUpdated: 'April 2026',
    highlights: [
      { label: 'Data Sales', value: 'Never Sold' },
      { label: 'Use Scope', value: 'Fulfillment & Support' },
      { label: 'Rights Contact', value: 'concierge@huskharbour.com' }
    ],
    sections: [
      {
        heading: '1. Commitment to Discretion',
        paragraphs: [
          'At Husk & Harbour, privacy is treated with the same care as our craftsmanship. This Privacy Policy explains how we collect, use, store, and safeguard personal information when you visit our storefront, create an account, or place an order.'
        ]
      },
      {
        heading: '2. Information We Collect',
        paragraphs: [
          'We collect only the information required to deliver an intentional shopping and concierge experience:'
        ],
        list: [
          'Account & Identity Details: Name and email address provided during registration, sign-in, or newsletter subscription.',
          'Delivery & Location Data: Street address, city, state, postal code, country, and optional map coordinates selected during delivery setup.',
          'Order Records: Curated items, quantities, order totals, and shipment reference identifiers.',
          'Concierge Correspondence: Details shared when submitting questions or care requests via our Contact page.'
        ]
      },
      {
        heading: '3. How We Use Your Information',
        paragraphs: [
          'Your personal data is used strictly to:'
        ],
        list: [
          'Process, prepare, insure, and deliver your orders to your chosen destination.',
          'Provide shipment status updates and respond to bespoke concierge inquiries.',
          'Maintain your shopping bag and checkout preferences between page visits.',
          'Send Inner Circle previews and seasonal announcements only when you explicitly subscribe.'
        ]
      },
      {
        heading: '4. Payment & Third-Party Partners',
        paragraphs: [
          'Husk & Harbour never sells or rents personal data to advertisers. Information is shared only with trusted operational services when required for fulfillment—such as global courier partners, payment networks, and OpenStreetMap Nominatim when you click or drag the delivery map to look up an address.'
        ]
      },
      {
        heading: '5. Data Retention & Security',
        paragraphs: [
          'We retain transaction and concierge records only as long as necessary to fulfill orders, honor return windows, resolve disputes, and comply with legal or accounting obligations. Sensitive card credentials entered at checkout are never stored in plain browser storage.'
        ]
      },
      {
        heading: '6. Your Privacy Rights',
        paragraphs: [
          'Depending on your region, you have the right to request access to, correction of, portability of, or deletion of your personal information, as well as the right to withdraw consent for marketing communications at any time by writing to concierge@huskharbour.com.'
        ]
      },
      {
        heading: '7. Children’s Privacy',
        paragraphs: [
          'Our storefront is intended for adults and is not directed toward individuals under the age of 16. We do not knowingly collect personal information from minors.'
        ]
      },
      {
        heading: '8. Contact Our Privacy Concierge',
        paragraphs: [
          'If you have questions regarding this Privacy Policy or wish to exercise any data rights, please contact concierge@huskharbour.com.'
        ]
      }
    ]
  },

  cookies: {
    title: 'Cookie & Storage Policy',
    subtitle: 'Transparency Around Essential Browser Storage',
    lastUpdated: 'April 2026',
    highlights: [
      { label: 'Essential Storage', value: '4 Active Keys' },
      { label: 'Ad Tracking', value: 'None Used' },
      { label: 'User Control', value: 'Clear Anytime' }
    ],
    sections: [
      {
        heading: '1. How Husk & Harbour Uses Browser Storage',
        paragraphs: [
          'Rather than intrusive third-party advertising trackers, Husk & Harbour relies primarily on essential browser local storage and minimal functional cookies to ensure your bag, delivery address, and shipment tracking remain intact as you browse.'
        ]
      },
      {
        heading: '2. Essential Storage Used on This Storefront',
        paragraphs: [
          'Below is a complete overview of the local storage entries used directly by the application:'
        ],
        storageEntries: [
          {
            key: 'hh_cart',
            purpose: 'Shopping Bag',
            detail: 'Preserves your selected products and item quantities across refreshes.'
          },
          {
            key: 'hh_delivery',
            purpose: 'Delivery Address',
            detail: 'Remembers your confirmed street address and map coordinates between Address and Checkout.'
          },
          {
            key: 'hh_last_order',
            purpose: 'Shipment Tracking',
            detail: 'Retains your most recent order identifier, items, and destination for the Track Shipment page.'
          },
          {
            key: 'hh_user',
            purpose: 'Account Session',
            detail: 'Keeps your signed-in name and email active until you choose to Sign Out.'
          }
        ]
      },
      {
        heading: '3. Third-Party Map & Font Resources',
        paragraphs: [
          'Certain visual and logistical features request resources from external providers, which may process standard technical request metadata (such as IP address or browser headers):'
        ],
        list: [
          'Google Fonts: Loads Cormorant Garamond and Inter typography.',
          'CARTO & OpenStreetMap / Nominatim: Serves interactive map tiles and reverse-geocoding lookups on the Delivery Address page.'
        ]
      },
      {
        heading: '4. Managing or Clearing Storage',
        paragraphs: [
          'You may clear cookies and site storage at any time via your browser privacy settings. Please note that clearing local storage will reset your shopping bag, saved delivery address, and local shipment history.'
        ]
      },
      {
        heading: '5. Updates & Inquiries',
        paragraphs: [
          'We may refine this policy as new storefront capabilities are introduced. Questions may be directed to concierge@huskharbour.com.'
        ]
      }
    ]
  }
};
