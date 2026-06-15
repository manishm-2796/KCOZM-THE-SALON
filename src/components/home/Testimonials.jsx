import React from 'react';

const Testimonials = () => {
    return (
        <section className="testimonials-grid-section section-container reveal"
            style={{ backgroundColor: '#050505', padding: '100px 0' }}>
            <div className="container">
                <div className="text-center">
                    <p className="pre-heading" style={{ color: '#c5a059', letterSpacing: '5px', marginBottom: '20px' }}>CLIENT LOVE</p>
                    <h2 className="section-title" style={{ color: '#fff', marginBottom: '20px' }}>TESTIMONIALS</h2>
                    <div className="divider"
                        style={{ backgroundColor: 'rgba(197, 160, 89, 0.4)', width: '80px', margin: '0 auto 40px auto' }}></div>
                </div>
                <div className="testimonials-grid"
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px' }}>

                    {/* Review 1 */}
                    <div className="testimonial-card"
                        style={{ background: '#111', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '40px', borderRadius: '8px', transition: 'transform 0.4s ease, border-color 0.4s ease', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'rgba(197, 160, 89, 0.8)' }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(197, 160, 89, 0.3)' }}>
                        <div className="stars" style={{ color: '#c5a059', marginBottom: '20px', fontSize: '1.2rem' }}>
                            <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i
                                className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i
                                className="fa-solid fa-star"></i>
                        </div>
                        <p className="review-text"
                            style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.2rem', lineHeight: 1.8, color: '#ccc', marginBottom: '30px' }}>
                            "Absolutely phenomenal experience! The keratin treatment changed my life. The staff was
                            incredibly professional and the ambient luxury made me feel like royalty."
                        </p>
                        <div className="client-info" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="Sarah J."
                                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '1px solid rgba(197,160,89,0.5)' }} />
                            <div>
                                <h4 style={{ fontFamily: 'var(--font-main)', fontSize: '1rem', margin: 0, color: '#fff' }}>Sarah J.
                                </h4>
                                <span style={{ fontSize: '0.8rem', color: '#888' }}>Hair Styling Client</span>
                            </div>
                        </div>
                    </div>

                    {/* Review 2 */}
                    <div className="testimonial-card"
                        style={{ background: '#111', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '40px', borderRadius: '8px', transition: 'transform 0.4s ease, border-color 0.4s ease', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'rgba(197, 160, 89, 0.8)' }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(197, 160, 89, 0.3)' }}>
                        <div className="stars" style={{ color: '#c5a059', marginBottom: '20px', fontSize: '1.2rem' }}>
                            <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i
                                className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i
                                className="fa-solid fa-star"></i>
                        </div>
                        <p className="review-text"
                            style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.2rem', lineHeight: 1.8, color: '#ccc', marginBottom: '30px' }}>
                            "Their bridal makeup artists are magicians. I have never felt more beautiful on my wedding day.
                            If you want unparalleled perfection, <span className="kcozm-highlight">KCOZM</span> is the only
                            choice."
                        </p>
                        <div className="client-info" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="Priya M."
                                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '1px solid rgba(197,160,89,0.5)' }} />
                            <div>
                                <h4 style={{ fontFamily: 'var(--font-main)', fontSize: '1rem', margin: 0, color: '#fff' }}>Priya M.
                                </h4>
                                <span style={{ fontSize: '0.8rem', color: '#888' }}>Bridal Client</span>
                            </div>
                        </div>
                    </div>

                    {/* Review 3 */}
                    <div className="testimonial-card"
                        style={{ background: '#111', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '40px', borderRadius: '8px', transition: 'transform 0.4s ease, border-color 0.4s ease', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'rgba(197, 160, 89, 0.8)' }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(197, 160, 89, 0.3)' }}>
                        <div className="stars" style={{ color: '#c5a059', marginBottom: '20px', fontSize: '1.2rem' }}>
                            <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i
                                className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i
                                className="fa-solid fa-star-half-stroke"></i>
                        </div>
                        <p className="review-text"
                            style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: '1.2rem', lineHeight: 1.8, color: '#ccc', marginBottom: '30px' }}>
                            "The aesthetics clinic at <span className="kcozm-highlight">KCOZM</span> is phenomenal. I saw
                            immediate results from my hydrafacial, and
                            their aftercare recommendations were spot on."
                        </p>
                        <div className="client-info" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <img src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                                alt="Elena V."
                                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '1px solid rgba(197,160,89,0.5)' }} />
                            <div>
                                <h4 style={{ fontFamily: 'var(--font-main)', fontSize: '1rem', margin: 0, color: '#fff' }}>Elena V.
                                </h4>
                                <span style={{ fontSize: '0.8rem', color: '#888' }}>Skin Clinic Client</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
