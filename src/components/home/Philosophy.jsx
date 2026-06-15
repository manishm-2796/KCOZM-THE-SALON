import React from 'react';

const Philosophy = () => {
    return (
        <section className="philosophy section-container" style={{ backgroundColor: 'var(--dark-bg)', paddingBottom: 0 }}>
            <div className="container">
                <div className="philosophy-grid">
                    <div className="philosophy-image reveal-left" style={{ position: 'relative' }}>
                        <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Philosophy"
                            className="philosophy-premium-img"
                            style={{ width: '100%', borderRadius: '4px' }} />
                        <div className="est-year philosophy-badge">
                            EST. 2002</div>
                    </div>
                    <div className="philosophy-content reveal-right">
                        <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>OUR PHILOSOPHY</p>
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '30px' }}>THE ART OF <br /><span
                            style={{ color: 'var(--gold-color)', fontStyle: 'italic' }}>PERFECTION</span></h2>
                        <p style={{ color: '#555', marginBottom: '25px', fontSize: '1.1rem', lineHeight: 1.8 }}>At <span
                            className="kcozm-highlight">KCOZM</span>, we don't
                            just provide services; we curate experiences. Our philosophy is rooted in the belief that beauty
                            is an art form, and every client is a unique canvas.</p>
                        <div className="philosophy-items philosophy-items-grid">
                            <div className="p-item card-format-pillar"
                                style={{ background: '#fdfbf7', padding: '35px 25px', border: '1px solid rgba(197, 160, 89, 0.2)', transition: 'all 0.4s ease' }}>
                                <div
                                    style={{ width: '60px', height: '60px', background: 'var(--gold-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', marginBottom: '20px' }}>
                                    <i className="fa-solid fa-gem" style={{ color: '#000', fontSize: '1.4rem' }}></i>
                                </div>
                                <h4
                                    style={{ color: 'var(--text-dark)', marginBottom: '15px', fontSize: '1.2rem', letterSpacing: '2px', fontWeight: 700 }}>
                                    EXCELLENCE</h4>
                                <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.7 }}>Unwavering commitment to
                                    the highest standards of master-craftsmanship in every snip, stroke, and treatment.
                                </p>
                            </div>
                            <div className="p-item card-format-pillar"
                                style={{ background: '#fdfbf7', padding: '35px 25px', border: '1px solid rgba(197, 160, 89, 0.2)', transition: 'all 0.4s ease' }}>
                                <div
                                    style={{ width: '60px', height: '60px', background: 'var(--gold-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', marginBottom: '20px' }}>
                                    <i className="fa-solid fa-leaf" style={{ color: '#000', fontSize: '1.4rem' }}></i>
                                </div>
                                <h4
                                    style={{ color: 'var(--text-dark)', marginBottom: '15px', fontSize: '1.2rem', letterSpacing: '2px', fontWeight: 700 }}>
                                    PURE LUXURY</h4>
                                <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.7 }}>Using only the world's
                                    most exclusive, organic beauty products to ensure your transformation is as healthy
                                    as it is stunning.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Philosophy;
