
import React, { useEffect } from "react";
import "./Termsofservice.css";

const Termsofservice = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="tos-container">
            <header className="tos-header">
                <h1>Terms of Service</h1>
                <p>Refining the Standards of Living</p>
            </header>

            <main className="tos-content">
                <section className="tos-section">
                    <h2>1. Agreement to Terms</h2>
                    <p>
                        By accessing and purchasing from Husk & Harbour, you agree to be bound by 
                        these Terms of Service and all applicable laws and regulations. If you do 
                        not agree with any of these terms, you are prohibited from using or 
                        accessing this site.
                    </p>
                </section>

                <section className="tos-section">
                    <h2>2. Luxury Standards & Product Accuracy</h2>
                    <p>
                        We strive for absolute precision in our product representations. However, 
                        due to the organic nature of our materials and varying screen displays, 
                        minor variations in color and texture may occur. We reserve the right to 
                        limit quantities or discontinue products without notice.
                    </p>
                </section>

                <section className="tos-section">
                    <h2>3. Orders and Payment</h2>
                    <p>
                        All orders are subject to acceptance and availability. Prices are subject 
                        to change. We reserve the right to refuse any order you place with us. 
                        In the event that we make a change to or cancel an order, we will attempt 
                        to notify you via the email provided at the time the order was made.
                    </p>
                </section>

                <section className="tos-section">
                    <h2>4. Shipping & International Delivery</h2>
                    <p>
                        Husk & Harbour offers global shipping aimed at ensuring your items reach 
                        you in pristine condition. Delivery times are estimates only. Any customs, 
                        duties, or taxes incurred are the sole responsibility of the customer.
                    </p>
                </section>

                <section className="tos-section">
                    <h2>5. Intellectual Property</h2>
                    <p>
                        All content included on this site, such as text, graphics, logos, images, 
                        and brand identity, is the property of Husk & Harbour and is protected 
                        by international copyright laws.
                    </p>
                </section>

                <section className="tos-section">
                    <h2>6. Limitation of Liability</h2>
                    <p>
                        Husk & Harbour shall not be liable for any special or consequential 
                        damages that result from the use of, or the inability to use, the 
                        materials on this site or the performance of the products.
                    </p>
                </section>

                <section className="tos-section">
                    <h2>7. Contact Information</h2>
                    <p>
                        Questions about the Terms of Service should be sent to us at 
                        concierge@huskandharbour.com or via our Contact page.
                    </p>
                </section>

                <p className="last-updated">Last Updated: April 2026</p>
            </main>
        </div>
    );
};

export default Termsofservice;

