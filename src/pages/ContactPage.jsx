import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const ContactPage = () => {
    useScrollReveal();

    return (
        <main className="contact-page">
            {/* Hero Section */}
            <section className="page-hero reveal">
                <div className="contact-hero-overlay"></div>
                <div className="container contact-hero-content">
                    <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>GUEST RELATIONS</p>
                    <h1 className="page-title">GET IN <span className="kcozm-highlight">TOUCH</span></h1>
                    <p className="hero-desc">Experience personalized concierge assistance for your beauty journey. We are here to assist with every luxury detail.</p>
                </div>
            </section>

            {/* Split Contact Section */}
            <section className="contact-split-section">
                <div className="container">
                    <div className="contact-grid">

                        {/* Form Side */}
                        <div className="reveal-left contact-form-container">
                            <div className="contact-form-header">
                                <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>DIRECT CONSULTATION</p>
                                <h2 className="section-title" style={{ color: '#fff' }}>ENQUIRE <span className="kcozm-highlight">NOW</span></h2>
                            </div>

                            <form className="luxury-form">
                                <div className="contact-form-row">
                                    <input type="text" placeholder="FULL NAME" className="contact-input" />
                                    <input type="email" placeholder="EMAIL" className="contact-input" />
                                </div>
                                <div className="contact-form-row">
                                    <input type="tel" placeholder="PHONE" className="contact-input" />
                                    <select className="contact-input">
                                        <option>Query Type</option>
                                        <option>Home Salon Services</option>
                                        <option>In-Salon Treatment</option>
                                        <option>Business Collaboration</option>
                                    </select>
                                </div>
                                <textarea rows="4" placeholder="YOUR MESSAGE" className="contact-input contact-textarea"></textarea>
                                <button type="submit" className="contact-submit-btn">TRANSMIT MESSAGE</button>
                            </form>
                        </div>

                        {/* Info Side */}
                        <div className="reveal-right contact-info-column">
                            {/* Card 1 */}
                            <div className="contact-info-card">
                                <div className="info-card-header">
                                    <i className="fa-solid fa-crown"></i>
                                    <h3>GUEST CONCIERGE</h3>
                                </div>
                                <p className="info-card-desc">For bookings, feedback, and session enquiries across our luxury centers.</p>
                                <p className="info-card-detail">+91 9156212906</p>
                                <p className="info-card-email">info@kcozmsalon.com</p>
                            </div>

                            {/* Card 2 */}
                            <div className="contact-info-card">
                                <div className="info-card-header">
                                    <i className="fa-solid fa-scissors"></i>
                                    <h3>CAREER PATHS</h3>
                                </div>
                                <p className="info-card-desc">Join our team of master stylists and advanced skin clinic experts.</p>
                                <p className="info-card-detail">careers@kcozm.in</p>
                            </div>

                            {/* Card 3 */}
                            <div className="contact-info-card">
                                <div className="info-card-header">
                                    <i className="fa-solid fa-briefcase"></i>
                                    <h3>BUSINESS & PR</h3>
                                </div>
                                <p className="info-card-desc">For brand collaborations and corporate partnership enquiries.</p>
                                <p className="info-card-detail">business@kcozm.in</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map */}
            <section className="reveal contact-map-section">
                <iframe
                    src="https://maps.google.com/maps?q=KCOZM%20Salon,%20Dharampeth%20Main%20Road,%20Nagpur&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    title="Salon Location Map"
                    allowFullScreen="" loading="lazy"></iframe>
            </section>

            {/* FAQ */}
            <section className="reveal faq-section">
                <div className="container">
                    <div className="text-center mb-50">
                        <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>HAVE QUESTIONS?</p>
                        <h2 className="section-title">COMMON ENQUIRIES</h2>
                    </div>

                    <div className="faq-accordion">
                        {[
                            { q: "Do I need to book in advance?", a: "While we accommodate walk-ins, we highly recommend booking in advance to ensure your preferred time and stylist." },
                            { q: "What brands do you use?", a: "We exclusively use premium brands like L'Oreal Professionnel, Schwarzkopf, and Kerastase for all treatments." },
                            { q: "Do you offer bridal packages?", a: "Yes, our Bridal Couture provides dedicated wedding styling and multi-session prep journeys." }
                        ].map((faq, i) => (
                            <details key={i} className="faq-item">
                                <summary>
                                    {faq.q}
                                    <i className="fa-solid fa-chevron-down"></i>
                                </summary>
                                <p className="faq-answer">{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ContactPage;
