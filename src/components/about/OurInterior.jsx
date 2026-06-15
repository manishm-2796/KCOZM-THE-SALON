import React from 'react';

const OurInterior = () => {
    return (
        <section className="our-interior section-container reveal"
            style={{ backgroundColor: 'var(--dark-bg)', padding: '50px 0', overflow: 'hidden' }}>
            <div className="container text-center">
                <div className="story-bg-text"
                    style={{ 
                        top: '50%', 
                        left: '50%', 
                        transform: 'translate(-50%, -50%)', 
                        fontSize: 'clamp(5rem, 15vw, 12rem)', 
                        opacity: 0.02, 
                        width: '100%', 
                        textAlign: 'center', 
                        pointerEvents: 'none',
                        color: 'var(--gold-color, #c5a059)'
                    }}>
                    Interior</div>

                <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '5px' }}>PREMIUM AMBIENCE</p>
                <h2 className="section-title" style={{ marginBottom: '20px' }}>OUR INTERIOR</h2>
                <div className="divider" style={{ backgroundColor: 'var(--gold-color)', width: '80px', margin: '0 auto 40px auto' }}>
                </div>

                <div className="interior-grid"
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '50px' }}>
                    {[...Array(9)].map((_, index) => (
                        <div 
                            key={index} 
                            style={{ 
                                overflow: 'hidden', 
                                position: 'relative', 
                                aspectRatio: '1/1',
                                borderRadius: '4px'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.querySelector('img').style.transform = 'scale(1.08)';
                                e.currentTarget.querySelector('.interior-overlay').style.opacity = '1';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                                e.currentTarget.querySelector('.interior-overlay').style.opacity = '0';
                            }}
                        >
                            <img
                                src={`/interior photos/int_${index + 1}.jpeg`}
                                alt={`Salon Interior ${index + 1}`}
                                style={{ 
                                    width: '100%', 
                                    height: '100%', 
                                    objectFit: 'cover', 
                                    transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)' 
                                }}
                            />
                            <div className="interior-overlay" style={{
                                position: 'absolute', 
                                top: 0, left: 0, right: 0, bottom: 0, 
                                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
                                opacity: 0, 
                                transition: 'opacity 0.6s ease', 
                                pointerEvents: 'none',
                                display: 'flex', 
                                flexDirection: 'column',
                                alignItems: 'center', 
                                justifyContent: 'flex-end',
                            }}>
                            </div>
                        </div>
                    ))}
                </div>

                <a href="/contact"
                    style={{ padding: '15px 50px', border: '1px solid var(--gold-color)', color: 'var(--gold-color)', letterSpacing: '3px', borderRadius: 0, fontWeight: 500, display: 'inline-block', textDecoration: 'none', backgroundColor: 'transparent', transition: 'none' }}>
                    EXPERIENCE LUXURY
                </a>
            </div>
        </section>
    );
};

export default OurInterior;
