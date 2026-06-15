import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
    return (
        <section id="services" className="services reveal" style={{ paddingTop: '100px', backgroundColor: '#fff' }}>
            <div className="container text-center" style={{ marginBottom: '60px' }}>
                <p className="pre-heading" style={{ color: '#c5a059', letterSpacing: '5px', fontSize: '0.8rem', marginBottom: '20px', fontWeight: 600 }}>OUR LUXURY HUB</p>
                <h2 className="section-title"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '3rem', letterSpacing: '4px', color: '#111', marginBottom: '20px' }}>
                    OUR SERVICES</h2>
                <div className="divider" style={{ width: '80px', height: '2px', backgroundColor: '#c5a059', margin: '0 auto' }}></div>
            </div>

            {/* Full-width grid - Exclusively Gents and Ladies as per index.html */}
            <div className="services-full-grid" style={{ display: 'flex', flexWrap: 'wrap', width: '100%', gap: '15px' }}>

                {/* Gents Service Card */}
                <Link to="/services/gents" className="glass-service-card gents-card"
                    style={{ position: 'relative', overflow: 'hidden', flex: 1, minWidth: '50%', height: '80vh', minHeight: '500px', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', background: '#000', textDecoration: 'none' }}>
                    <img src="/service_gents.png" alt="Gents Services"
                        className="service-card-img"
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, transition: 'transform 0.8s ease, opacity 0.4s ease' }} />
                    {/* Delicate inset gold border */}
                    <div className="glass-border-box"
                        style={{ position: 'absolute', top: '15px', right: '15px', bottom: '15px', left: '15px', border: '1px solid rgba(197, 160, 89, 0.4)', zIndex: 2, pointerEvents: 'none', transition: 'border-color 0.4s ease' }}>
                    </div>
                    {/* Content */}
                    <div className="glass-content"
                        style={{ position: 'relative', zIndex: 3, padding: '50px', transition: 'transform 0.4s ease' }}>
                        <h3
                            style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: '#fff', letterSpacing: '3px', margin: '0 0 10px 0', textTransform: 'uppercase', fontWeight: 700, textShadow: '0 4px 15px rgba(0,0,0,0.6)' }}>
                            GENTS <span style={{ color: '#c5a059' }}>SERVICES</span></h3>
                        <p style={{ letterSpacing: '2px', font_size: '0.85rem', color: '#fff', margin: 0 }}>PRECISION, CRAFT & LEGACY</p>
                        <div style={{ marginTop: '15px', width: '50px', height: '2px', background: '#c5a059' }}></div>
                    </div>
                </Link>

                {/* Ladies Service Card */}
                <Link to="/services/ladies" className="glass-service-card ladies-card"
                    style={{ position: 'relative', overflow: 'hidden', flex: 1, minWidth: '50%', height: '80vh', minHeight: '500px', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', background: '#000', textDecoration: 'none' }}>
                    <img src="/service_ladies.png" alt="Ladies Services"
                        className="service-card-img"
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, transition: 'transform 0.8s ease, opacity 0.4s ease' }} />
                    {/* Delicate inset gold border */}
                    <div className="glass-border-box"
                        style={{ position: 'absolute', top: '15px', right: '15px', bottom: '15px', left: '15px', border: '1px solid rgba(197, 160, 89, 0.4)', zIndex: 2, pointerEvents: 'none', transition: 'border-color 0.4s ease' }}>
                    </div>
                    {/* Content */}
                    <div className="glass-content"
                        style={{ position: 'relative', zIndex: 3, padding: '50px', transition: 'transform 0.4s ease' }}>
                        <h3
                            style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: '#fff', letterSpacing: '3px', margin: '0 0 10px 0', textTransform: 'uppercase', fontWeight: 700, textShadow: '0 4px 15px rgba(0,0,0,0.6)' }}>
                            LADIES <span style={{ color: '#c5a059' }}>SERVICES</span></h3>
                        <p style={{ letterSpacing: '2px', font_size: '0.85rem', color: '#fff', margin: 0 }}>ENTERING THE REALM OF ELEGANCE</p>
                        <div style={{ marginTop: '15px', width: '50px', height: '2px', background: '#c5a059' }}></div>
                    </div>
                </Link>

            </div>

            <div className="view-more-container" style={{ textAlign: 'center', marginTop: '60px', paddingBottom: '80px' }}>
                <Link to="/services" className="btn-discover">VIEW MORE</Link>
            </div>
        </section>
    );
};

export default Services;
