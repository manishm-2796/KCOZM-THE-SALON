import React from 'react';
import { Link } from 'react-router-dom';
import { useInquiry } from '../../context/InquiryContext';

const FranchiseSection = () => {
    const { openInquiry } = useInquiry();

    return (
        <section className="franchise-section section-container reveal" style={{ backgroundColor: '#fcfaf5', padding: '100px 0' }}>
            <div className="container">
                <div className="franchise-wrapper"
                    style={{ display: 'flex', flexWrap: 'wrap', background: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,0.08)', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(197, 160, 89, 0.2)' }}>

                    {/* Content Side */}
                    <div className="franchise-content"
                        style={{ flex: 1, minWidth: '300px', padding: '80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
                        {/* Decorative back element */}
                        <div
                            style={{ position: 'absolute', top: '-50px', left: '-50px', fontSize: '15rem', fontFamily: "'Playfair Display', serif", color: 'rgba(197,160,89,0.03)', zIndex: 0, pointerEvents: 'none', lineHeight: 1 }}>
                            K</div>

                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <p className="pre-heading"
                                style={{ color: '#c5a059', letterSpacing: '5px', fontSize: '0.8rem', marginBottom: '20px', fontWeight: 600 }}>
                                PARTNER WITH EXCELLENCE</p>
                            <h2
                                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '3.5rem', color: '#111', marginBottom: '10px', lineHeight: 1.1 }}>
                                Own a <span className="kcozm-highlight">KCOZM</span></h2>
                            <h2
                                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic', fontSize: '3.5rem', color: '#c5a059', marginBottom: '30px', lineHeight: 1.1 }}>
                                Salon</h2>

                            <p
                                style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.05rem', color: '#555', lineHeight: 1.8, marginBottom: '40px', maxWidth: '90%' }}>
                                Join Nagpur's fastest-growing premium salon network. Partner with a brand that defines luxury,
                                delivers unparalleled ROI, and provides end-to-end operational training. Step into the
                                future of the beauty business.
                            </p>

                            <div style={{ display: 'flex', gap: '40px', marginBottom: '45px', flexWrap: 'wrap' }}>
                                <div>
                                    <h4
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#111', margin: 0 }}>
                                        2+</h4>
                                    <p style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#888', margin: '5px 0 0 0' }}>
                                        LOCATIONS</p>
                                </div>
                                <div style={{ width: '1px', backgroundColor: 'rgba(197,160,89,0.3)' }}></div>
                                <div>
                                    <h4
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#111', margin: 0 }}>
                                        75%</h4>
                                    <p style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#888', margin: '5px 0 0 0' }}>
                                        ANNUAL ROI</p>
                                </div>
                                <div style={{ width: '1px', backgroundColor: 'rgba(197,160,89,0.3)' }}></div>
                                <div>
                                    <h4
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#111', margin: 0 }}>
                                        18-24</h4>
                                    <p style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#888', margin: '5px 0 0 0' }}>
                                        MONTHS PAYBACK</p>
                                </div>
                                <div style={{ width: '1px', backgroundColor: 'rgba(197,160,89,0.3)' }}></div>
                                <div>
                                    <h4
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#111', margin: 0 }}>
                                        Masters</h4>
                                    <p style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#888', margin: '5px 0 0 0' }}>
                                        EXPERT TRAINING</p>
                                </div>
                                <div style={{ width: '1px', backgroundColor: 'rgba(197,160,89,0.3)' }}></div>
                                <div>
                                    <h4
                                        style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.2rem', color: '#111', margin: 0 }}>
                                        Zero</h4>
                                    <p style={{ fontSize: '0.75rem', letterSpacing: '2px', color: '#888', margin: '5px 0 0 0' }}>
                                        % ROYALTY</p>
                                </div>
                            </div>

                            <Link
                                to="/franchise"
                                style={{ display: 'inline-block', padding: '18px 45px', background: '#111', color: '#c5a059', fontFamily: "'Poppins', sans-serif", fontSize: '0.85rem', letterSpacing: '3px', fontWeight: 500, textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.4s ease', border: '1px solid #111', cursor: 'pointer' }}
                                onMouseOver={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#111'; }}
                                onMouseOut={(e) => { e.currentTarget.style.background = '#111'; e.currentTarget.style.color = '#c5a059'; }}
                            >DISCOVER MORE</Link>
                        </div>
                    </div>

                    {/* Image Side */}
                    <div className="franchise-image"
                        style={{ flex: 1, minWidth: '300px', position: 'relative', display: 'flex', flexDirection: 'column', gap: '15px', padding: '15px', background: '#fff' }}>
                        <div style={{ flex: 1.2, overflow: 'hidden', borderRadius: '2px' }}>
                            <img src="/interior photos/int_5.jpeg"
                                alt="KCOZM Premium Salon Storefront"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} />
                        </div>
                        {/* <div style={{ flex: 1, overflow: 'hidden', borderRadius: '2px' }}>
                            <img src="" alt="KCOZM Luxury Interior"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} />
                        </div> */}
                        {/* Exclusive Badge */}
                        <div
                            style={{ position: 'absolute', top: '40px', right: '40px', background: '#c5a059', color: '#fff', padding: '20px', borderRadius: '50%', width: '100px', height: '100px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', boxShadow: '0 10px 30px rgba(197,160,89,0.4)', zIndex: 4, transform: 'rotate(15deg)' }}>
                            <span style={{ fontSize: '0.6rem', letterSpacing: '2px', fontWeight: 700 }}>LIMITED</span>
                            <span style={{ fontSize: '1rem', fontWeight: 900 }}>ONLY</span>
                            <span style={{ fontSize: '0.6rem', letterSpacing: '2px', fontWeight: 700 }}>SLOTS</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FranchiseSection;
