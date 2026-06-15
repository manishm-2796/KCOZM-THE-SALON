import React from 'react';

const InstagramFeed = () => {
    return (
        <section className="instagram-feed reveal"
            style={{ 
                backgroundColor: '#fdfbf7', // Premium creamy background
                padding: '120px 0', 
                overflow: 'hidden',
                position: 'relative',
                borderTop: '1px solid rgba(197, 160, 89, 0.15)',
                borderBottom: '1px solid rgba(197, 160, 89, 0.15)'
            }}>
            
            {/* Elegant corner accents */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '150px', height: '150px', borderTop: '2px solid rgba(197, 160, 89, 0.3)', borderLeft: '2px solid rgba(197, 160, 89, 0.3)', opacity: 0.6 }}></div>
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '150px', height: '150px', borderBottom: '2px solid rgba(197, 160, 89, 0.3)', borderRight: '2px solid rgba(197, 160, 89, 0.3)', opacity: 0.6 }}></div>

            <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
                
                {/* Background Watermark */}
                <div className="story-bg-text"
                    style={{ 
                        position: 'absolute',
                        top: '40%', 
                        left: '50%', 
                        transform: 'translate(-50%, -50%)', 
                        fontSize: 'clamp(5rem, 12vw, 15rem)', 
                        opacity: 0.04, 
                        width: '100%', 
                        textAlign: 'center', 
                        pointerEvents: 'none',
                        color: 'var(--gold-color)',
                        fontFamily: 'var(--font-serif)',
                        letterSpacing: '15px',
                        whiteSpace: 'nowrap',
                        userSelect: 'none'
                    }}>
                    Aesthetics
                </div>

                {/* Header Section */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '50px' }}>
                    <p className="pre-heading" style={{ 
                        color: 'var(--gold-color)', 
                        letterSpacing: '5px', 
                        fontSize: '0.85rem', 
                        marginBottom: '15px',
                        textTransform: 'uppercase',
                        fontWeight: 600
                    }}>
                        Discover Our Vibe
                    </p>
                    
                    <h2 className="section-title" style={{ 
                        color: '#111', 
                        fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                        fontFamily: 'var(--font-serif)',
                        margin: '5px 0 15px 0',
                        letterSpacing: '3px'
                    }}>
                        OUR INSTAGRAM
                    </h2>
                    
                    <div className="divider"></div>
                </div>

                {/* Premium Widget Wrapper */}
                <div style={{ 
                    marginBottom: '60px', 
                    minHeight: '300px', 
                    position: 'relative',
                    background: '#fff',
                    padding: '25px',
                    borderRadius: '4px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.06)',
                    border: '1px solid rgba(197, 160, 89, 0.15)',
                    maxWidth: '1000px',
                    margin: '0 auto 60px auto'
                }}>
                    {/* Elfsight Instagram Widget */}
                    <div className="elfsight-app-3860bbb1-2c91-4640-9187-c43f9bcf1622" data-elfsight-app-lazy></div>
                </div>

                {/* Action Button */}
                <a href="https://www.instagram.com/kcozmsalon.dharampeth/" target="_blank" rel="noreferrer" className="btn btn-outline"
                    style={{ 
                        padding: '16px 45px', 
                        borderColor: 'var(--gold-color)', 
                        color: '#111', 
                        letterSpacing: '3px', 
                        borderRadius: '0', 
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        transition: 'all 0.4s ease',
                        position: 'relative',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        backgroundColor: 'transparent'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--gold-color)';
                        e.currentTarget.style.color = '#fff';
                        e.currentTarget.style.boxShadow = '0 10px 25px rgba(197, 160, 89, 0.4)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#111';
                        e.currentTarget.style.boxShadow = 'none';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    >
                    <i className="fab fa-instagram" style={{ fontSize: '1.2rem' }}></i>
                    FOLLOW @KCOZM_SALON
                </a>
            </div>
        </section>
    );
};

export default InstagramFeed;
