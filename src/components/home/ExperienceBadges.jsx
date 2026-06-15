import React from 'react';

const ExperienceBadges = () => {
    return (
        <section className="experience-badges"
            style={{ backgroundColor: 'var(--darker-bg)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', padding: '50px 0' }}>
            <div className="container">
                <div className="badges-grid"
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', textAlign: 'center' }}>
                    <div className="badge-item transition-all" style={{ padding: '20px', transition: 'transform 0.3s ease' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <i className="fa-solid fa-crown"
                            style={{ color: '#e0b968', fontSize: '2.2rem', marginBottom: '20px', filter: 'drop-shadow(0 2px 5px rgba(224,185,104,0.3))' }}></i>
                        <h4 style={{ color: '#000', fontSize: '0.9rem', letterSpacing: '3px', fontWeight: 500 }}>AWARD WINNING
                        </h4>
                    </div>
                    <div className="badge-item transition-all" style={{ padding: '20px', transition: 'transform 0.3s ease' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <i className="fa-solid fa-shield-heart"
                            style={{ color: '#e0b968', fontSize: '2.2rem', marginBottom: '20px', filter: 'drop-shadow(0 2px 5px rgba(224,185,104,0.3))' }}></i>
                        <h4 style={{ color: '#000', fontSize: '0.9rem', letterSpacing: '3px', fontWeight: 500 }}>SAFETY FIRST</h4>
                    </div>
                    <div className="badge-item transition-all" style={{ padding: '20px', transition: 'transform 0.3s ease' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <i className="fa-solid fa-gem"
                            style={{ color: '#e0b968', fontSize: '2.2rem', marginBottom: '20px', filter: 'drop-shadow(0 2px 5px rgba(224,185,104,0.3))' }}></i>
                        <h4 style={{ color: '#000', fontSize: '0.9rem', letterSpacing: '3px', fontWeight: 500 }}>LUXURY PRODUCTS
                        </h4>
                    </div>
                    <div className="badge-item transition-all" style={{ padding: '20px', transition: 'transform 0.3s ease' }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                        <i className="fa-solid fa-award"
                            style={{ color: '#e0b968', fontSize: '2.2rem', marginBottom: '20px', filter: 'drop-shadow(0 2px 5px rgba(224,185,104,0.3))' }}></i>
                        <h4 style={{ color: '#000', fontSize: '0.9rem', letterSpacing: '3px', fontWeight: 500 }}>MASTER STYLISTS
                        </h4>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceBadges;
