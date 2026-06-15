import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const FranchisePage = () => {
    useScrollReveal();

    return (
        <main className="franchise-page">
            {/* Hero Section */}
            <section className="page-hero reveal" style={{
                position: 'relative',
                height: '450px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#000'
            }}>
                <div className="hero-bg" style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%',
                    backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.6,
                    transform: 'scale(1.1)',
                    animation: 'slowZoom 20s infinite alternate ease-in-out'
                }}></div>
                <div className="container text-center" style={{ position: 'relative', zIndex: 2 }}>
                    <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '5px', marginBottom: '15px' }}>PARTNER WITH EXCELLENCE</p>
                    <h1 style={{ color: '#fff', fontSize: '4rem', fontFamily: 'var(--font-serif)', margin: 0 }}>FRANCHISE <span style={{ color: 'var(--gold-color)' }}>LEGACY</span></h1>
                </div>
            </section>

            {/* Intro section */}
            <section className="franchise-intro reveal" style={{ padding: '100px 0', background: '#fff' }}>
                <div className="container text-center">
                    <h2 className="section-title" style={{ fontSize: '3rem', marginBottom: '30px' }}>JOIN INDIA'S MOST TRUSTED <span style={{ color: 'var(--gold-color)' }}>LUXURY BRAND</span></h2>
                    <div className="divider" style={{ width: '80px', height: '2px', background: 'var(--gold-color)', margin: '0 auto 40px' }}></div>
                    <p style={{ maxWidth: '900px', margin: '0 auto', fontSize: '1.2rem', color: '#555', lineHeight: 1.8 }}>
                        KCOZM is redefining the beauty landscape with over 15 premium locations across India. We offer a sophisticated business model that combines high-tier artistry with operational excellence. Partner with us to bring the art of perfection to your city.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="franchise-stats reveal" style={{ background: '#0a0a0a', padding: '80px 0', borderTop: '1px solid #222', borderBottom: '1px solid #222' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', textAlign: 'center' }}>
                        <div>
                            <h3 style={{ color: 'var(--gold-color)', fontSize: '3rem', fontFamily: 'var(--font-serif)', margin: '0 0 10px 0' }}>15+</h3>
                            <p style={{ color: '#fff', letterSpacing: '2px', fontSize: '0.9rem' }}>LUXURY LOCATIONS</p>
                        </div>
                        <div>
                            <h3 style={{ color: 'var(--gold-color)', fontSize: '3rem', fontFamily: 'var(--font-serif)', margin: '0 0 10px 0' }}>22+</h3>
                            <p style={{ color: '#fff', letterSpacing: '2px', fontSize: '0.9rem' }}>YEARS OF LEGACY</p>
                        </div>
                        <div>
                            <h3 style={{ color: 'var(--gold-color)', fontSize: '3rem', fontFamily: 'var(--font-serif)', margin: '0 0 10px 0' }}>500+</h3>
                            <p style={{ color: '#fff', letterSpacing: '2px', fontSize: '0.9rem' }}>EXPERT STYLISTS</p>
                        </div>
                        <div>
                            <h3 style={{ color: 'var(--gold-color)', fontSize: '3rem', fontFamily: 'var(--font-serif)', margin: '0 0 10px 0' }}>1M+</h3>
                            <p style={{ color: '#fff', letterSpacing: '2px', fontSize: '0.9rem' }}>HAPPY CLIENTS</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Business Models */}
            <section className="franchise-models reveal" style={{ padding: '100px 0', background: '#fdfbf7' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '60px' }}>
                        <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '3px' }}>SELECT YOUR MODEL</p>
                        <h2 className="section-title">PARTNERSHIP TYPES</h2>
                    </div>

                    <div className="franchise-models-grid">
                        {/* Model 1 */}
                        <div className="model-card reveal-left" style={{ background: '#fff', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', position: 'relative' }}>
                            <div style={{ height: '350px', overflow: 'hidden' }}>
                                <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80" alt="Full Salon" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '40px' }}>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '15px' }}>SIGNATURE <span style={{ color: 'var(--gold-color)' }}>SALON</span></h3>
                                <p style={{ color: '#666', marginBottom: '25px', lineHeight: 1.6 }}>The ultimate luxury expression. A full-scale premium salon experience catering to elite clientele with a comprehensive service catalog.</p>
                                <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '10px', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', color: '#999', margin: '0 0 5px' }}>INVESTMENT</p>
                                        <p style={{ fontWeight: 700, color: '#333' }}>70 Lacs +</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', color: '#999', margin: '0 0 5px' }}>AREA REQ.</p>
                                        <p style={{ fontWeight: 700, color: '#333' }}>1200 - 2000 Sq Ft.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Model 2 */}
                        <div className="model-card reveal-right" style={{ background: '#fff', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', position: 'relative' }}>
                            <div style={{ height: '350px', overflow: 'hidden' }}>
                                <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80" alt="Boutique Studio" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '40px' }}>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '15px' }}>BOUTIQUE <span style={{ color: 'var(--gold-color)' }}>STUDIO</span></h3>
                                <p style={{ color: '#666', marginBottom: '25px', lineHeight: 1.6 }}>A refined, mid-size model focusing on core luxury services and boutique styling, ideal for high-traffic premium neighborhoods.</p>
                                <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '10px', display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', color: '#999', margin: '0 0 5px' }}>INVESTMENT</p>
                                        <p style={{ fontWeight: 700, color: '#333' }}>45 Lacs +</p>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.75rem', color: '#999', margin: '0 0 5px' }}>AREA REQ.</p>
                                        <p style={{ fontWeight: 700, color: '#333' }}>900 - 1200 Sq Ft.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partnership & Investment Enquiry — Side by Side */}
            <section className="enquiry-forms reveal" style={{ padding: '80px 0', background: '#0a0a0a' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '50px' }}>
                        <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '3px' }}>TAKE THE FIRST STEP</p>
                        <h2 style={{ color: '#fff', fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>SUBMIT YOUR <span style={{ color: 'var(--gold-color)' }}>ENQUIRY</span></h2>
                    </div>

                    <div className="franchise-enquiry-grid">

                        {/* Card 1: Partnership */}
                        <div style={{ background: '#111', border: '1px solid #222', borderRadius: '16px', padding: '40px' }}>
                            <div style={{ marginBottom: '30px', textAlign: 'center' }}>
                                <p style={{ color: 'var(--gold-color)', letterSpacing: '3px', fontSize: '0.75rem', marginBottom: '8px' }}></p>
                                <h3 style={{ color: '#fff', fontSize: '1.8rem', fontFamily: 'var(--font-serif)', margin: 0 }}>PARTNERSHIP & INVESTMENT <span style={{ color: 'var(--gold-color)' }}>ENQUIRY</span></h3>
                                <p style={{ color: '#888', marginTop: '10px', fontSize: '0.85rem', lineHeight: 1.6 }}>Partner with India's premier luxury salon chain. Submit your investment proposal and our strategic expansion team will review and connect with you to explore a mutually rewarding partnership.</p>
                            </div>
                            <form className="luxury-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Full Name</label>
                                        <input type="text" placeholder="YOUR NAME" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Email</label>
                                        <input type="email" placeholder="YOUR EMAIL" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Phone</label>
                                        <input type="tel" placeholder="+91 00000 00000" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Target City</label>
                                        <input type="text" placeholder="CITY" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                </div>
                                <div className="form-group" style={{ marginBottom: '15px' }}>
                                    <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Investment Capacity</label>
                                    <select style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
                                        <option value="">— Select Range —</option>
                                        <option>45 – 60 Lacs</option>
                                        <option>60 – 80 Lacs</option>
                                        <option>80 Lacs – 1 Cr</option>
                                        <option>More than 1 Cr</option>
                                    </select>
                                </div>
                                <div className="form-group" style={{ marginBottom: '15px' }}>
                                    <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Business Background</label>
                                    <select style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
                                        <option value="">— Select Experience —</option>
                                        <option>First-time Entrepreneur</option>
                                        <option>Existing Salon Owner</option>
                                        <option>Business Investor</option>
                                        <option>Real Estate / Property Owner</option>
                                        <option>Other Business Background</option>
                                    </select>
                                </div>
                                <div className="form-group" style={{ marginBottom: '20px' }}>
                                    <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Message</label>
                                    <textarea placeholder="Tell us about your interest in partnering with KCOZM..." rows={3} style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem', resize: 'vertical', fontFamily: 'inherit' }} />
                                </div>
                                <button type="submit" className="offer-btn" style={{ width: '100%', padding: '14px', fontSize: '0.9rem' }}>SUBMIT PARTNERSHIP ENQUIRY</button>
                            </form>
                        </div>

                        {/* Card 2: Investment */}
                        <div style={{ background: '#111', border: '1px solid #2a2a2a', borderRadius: '16px', padding: '40px' }}>
                            <div style={{ marginBottom: '30px', textAlign: 'center' }}>
                                <p style={{ color: 'var(--gold-color)', letterSpacing: '3px', fontSize: '0.75rem', marginBottom: '8px' }}></p>
                                <h3 style={{ color: '#fff', fontSize: '1.8rem', fontFamily: 'var(--font-serif)', margin: 0 }}>CHANNEL / FRANCHISE <span style={{ color: 'var(--gold-color)' }}>ENQUIRY</span></h3>
                                <p style={{ color: '#888', marginTop: '10px', fontSize: '0.85rem', lineHeight: 1.6 }}>Ready to lead a KCOZM franchise? Provide your location and property details, and our franchise consultancy team will guide you through the ideal model for your market and help you start your success story.</p>
                            </div>
                            <form className="luxury-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Full Name</label>
                                        <input type="text" placeholder="YOUR NAME" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Email</label>
                                        <input type="email" placeholder="YOUR EMAIL" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Phone</label>
                                        <input type="tel" placeholder="+91 00000 00000" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                    <div className="form-group">
                                        <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>City of Interest</label>
                                        <input type="text" placeholder="CITY" style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', fontSize: '0.85rem' }} />
                                    </div>
                                </div>
                                <div className="form-group" style={{ marginBottom: '15px' }}>
                                    <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Franchise Model Interest</label>
                                    <select style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
                                        <option value="">— Select Model —</option>
                                        <option>Signature Salon (1200–2000 Sq Ft)</option>
                                        <option>Boutique Studio (900–1200 Sq Ft)</option>
                                        <option>Not Sure – Need Guidance</option>
                                    </select>
                                </div>
                                <div className="form-group" style={{ marginBottom: '15px' }}>
                                    <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Current Property / Space Status</label>
                                    <select style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
                                        <option value="">— Select Status —</option>
                                        <option>I Own a Property</option>
                                        <option>I Will Rent a Space</option>
                                        <option>Still Looking for Space</option>
                                    </select>
                                </div>
                                <div className="form-group" style={{ marginBottom: '20px' }}>
                                    <label style={{ color: 'var(--gold-color)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>How Did You Hear About Us?</label>
                                    <select style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
                                        <option value="">— Select Source —</option>
                                        <option>Social Media</option>
                                        <option>Word of Mouth</option>
                                        <option>Salon Visit</option>
                                        <option>Online Search</option>
                                        <option>News / Media</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <button type="submit" className="offer-btn" style={{ width: '100%', padding: '14px', fontSize: '0.9rem' }}>SUBMIT FRANCHISE ENQUIRY</button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>


        </main>
    );
};

export default FranchisePage;

