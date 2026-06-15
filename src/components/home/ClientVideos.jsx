import React from 'react';

const ClientVideos = () => {
    return (
        <section className="client-videos section-container reveal"
            style={{ backgroundColor: 'var(--darker-bg)', paddingBottom: '50px' }}>
            <div className="container">
                <div className="text-center mb-60">
                    <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>REAL TRANSFORMATIONS</p>
                    <h2 className="section-title">CLIENT STORIES</h2>
                    <div className="divider"></div>
                </div>

                <div className="video-grid"
                    style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    {/* Video 1: Hair */}
                    <div className="video-card reveal-scale stagger-item" style={{ '--order': 1 }}>
                        <div className="video-thumb">
                            <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Hair Transformation" />
                            <div className="video-overlay-play">
                                <div className="play-btn-circle">
                                    <i className="fa-solid fa-play"></i>
                                </div>
                                <div className="video-info-overlay">
                                    <h4>Emma's Hair Journey</h4>
                                    <p>Bespoke Balayage &amp; Cut</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Video 2: Makeup */}
                    <div className="video-card reveal-scale stagger-item" style={{ '--order': 2 }}>
                        <div className="video-thumb">
                            <img src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Makeup Story" />
                            <div className="video-overlay-play">
                                <div className="play-btn-circle">
                                    <i className="fa-solid fa-play"></i>
                                </div>
                                <div className="video-info-overlay">
                                    <h4>Sophia's Bridal Glow</h4>
                                    <p>Luxury Wedding Makeup</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Video 3: Skin */}
                    <div className="video-card reveal-scale stagger-item" style={{ '--order': 3 }}>
                        <div className="video-thumb">
                            <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Skin Care Story" />
                            <div className="video-overlay-play">
                                <div className="play-btn-circle">
                                    <i className="fa-solid fa-play"></i>
                                </div>
                                <div className="video-info-overlay">
                                    <h4>Olivia's Skin Revival</h4>
                                    <p>Advanced Hydrafacial</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Instagram Follow Button */}
                <div style={{ textAlign: 'center', marginTop: '60px' }}>
                    
                    <a href="https://www.instagram.com/kcozmsalon.dharampeth/" target="_blank" rel="noreferrer"
                        style={{ background: '#fff', color: '#000', padding: '20px 45px', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '4px', borderRadius: 0, display: 'inline-block', border: '1px solid #c5a059', textDecoration: 'none', textTransform: 'uppercase', transition: 'all 0.4s ease', boxShadow: '0 4px 15px rgba(197, 160, 89, 0.1)' }}
                        onMouseOver={(e) => { e.target.style.background = '#c5a059'; e.target.style.color = '#fff'; e.target.style.boxShadow = '0 10px 25px rgba(197, 160, 89, 0.3)'; }}
                        onMouseOut={(e) => { e.target.style.background = '#fff'; e.target.style.color = '#000'; e.target.style.boxShadow = '0 4px 15px rgba(197, 160, 89, 0.1)'; }}>
                        FOLLOW @KCOZM_SALON
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ClientVideos;
