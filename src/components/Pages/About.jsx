import React from 'react';
import './About.css';
import Marquee from '../Marquee';
import rawImg from '../../assets/about_raw.png';
import refinedImg from '../../assets/about_refined.png';
import storyImg from '../../assets/about_story.png';

const aboutPrinciples = [
    'Weathered Stone',
    'Organic Linen',
    'Full-Grain Leather',
    'Intentional Form',
    'Quiet Craftsmanship',
    'Built For Generations'
];

const About = () => {
    return (
        <div className="about-container">

            <section className="about-hero">
                <h1>Husk & Harbour</h1>
                <p>Raw Nature. Refined Living.</p>
            </section>

            <section className="about-section">
                <div className="about-img-wrapper">
                    <img src={rawImg} alt="Raw Materials" />
                </div>
                <div className="about-content">
                    <h2>The Confluence</h2>
                    <p>
                        Every great creation begins with a raw essence—the &ldquo;Husk.&rdquo; It is the untamed,
                        unyielding earth in its most authentic form. At Husk & Harbour, we seek out
                        these raw origins, from weathered stone to organic linen, recognizing the
                        unfiltered beauty within.
                    </p>
                    <p>
                        The &ldquo;Harbour&rdquo; is where this nature finds its sanctuary. It is the skilled
                        hand of the craftsman and the precision of modern design that gives these
                        materials a place to rest and shine.
                    </p>
                </div>
            </section>

            <section className="about-section reverse">
                <div className="about-content">
                    <h2>Our Philosophy</h2>
                    <p>
                        We believe that luxury should not be an escape from nature, but a celebration
                        of it. We bridge the gap between the wild and the polished, creating
                        objects that are both primitive in soul and modern in form.
                    </p>
                    <p>
                        In a world of mass-production, Husk & Harbour stands for the intentional,
                        the artisanal, and the eternal.
                    </p>
                </div>
                <div className="about-img-wrapper">
                    <img src={refinedImg} alt="Refined Detail" />
                </div>
            </section>

            <section className="values-grid">
                <div className="value-item">
                    <h3>Authenticity</h3>
                    <p>We honor the true source of our materials, ensuring their natural character is never lost in translation.</p>
                </div>
                <div className="value-item">
                    <h3>Craftsmanship</h3>
                    <p>Every piece in our collection is a testament to human skill, precision, and the value of time.</p>
                </div>
                <div className="value-item">
                    <h3>Longevity</h3>
                    <p>We design for generations, not seasons. Our products are built to age gracefully along with your story.</p>
                </div>
            </section>

            <Marquee
                items={aboutPrinciples}
                variant="about-marquee"
                reverse
                ariaLabel="Material philosophy"
            />

            <section className="story-outro">
                <div className="about-img-wrapper" style={{ height: '400px', marginBottom: '60px' }}>
                    <img src={storyImg} alt="Our Story" />
                </div>
                <blockquote>
                    &ldquo;Nature doesn&apos;t hurry, yet everything is accomplished.&rdquo;
                </blockquote>
            </section>
        </div>
    );
};

export default About;
