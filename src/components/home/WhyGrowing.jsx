import React from 'react';

const WhyGrowing = () => {
    return (
        <section className="why-growing reveal">
            <div className="container">
                <div className="text-center" style={{ marginBottom: '60px' }}>
                    <p className="pre-heading"
                        style={{ color: '#c5a059', letterSpacing: '5px', fontSize: '0.8rem', marginBottom: '20px', fontWeight: 600 }}>
                        THE LUXURY GROWTH</p>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: '#111', marginBottom: '20px' }}>
                        Why <span className="kcozm-highlight">KCOZM</span> is Growing?</h2>
                    <div className="divider" style={{ width: '80px', height: '2px', backgroundColor: '#c5a059', margin: '0 auto 30px' }}>
                    </div>
                    <p
                        style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.1rem', color: '#555', maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
                        In today's competition, staying at the top requires an unwavering commitment to excellence.
                        <strong>This is a very reputed salon</strong> where every detail is crafted for your comfort,
                        ensuring that our <strong>clients are having a very good time here</strong> with every bespoke
                        transformation.
                    </p>
                </div>

                <div className="why-growing-grid">
                    {/* Point 1 */}
                    <div className="growing-card">
                        <div className="growing-icon">
                            <i className="fa-solid fa-award"></i>
                        </div>
                        <h4>Unmatched Expertise</h4>
                        <p>In today's competition, our master stylists define the gold standard by bringing global trends
                            and precision to every appointment.</p>
                    </div>
                    {/* Point 2 */}
                    <div className="growing-card">
                        <div className="growing-icon">
                            <i className="fa-solid fa-gem"></i>
                        </div>
                        <h4>Bespoke Luxury</h4>
                        <p>Experience a sanctuary of beauty where our reputation is built on personalized care and the
                            pursuit of aesthetic perfection.</p>
                    </div>
                    {/* Point 3 */}
                    <div className="growing-card">
                        <div className="growing-icon">
                            <i className="fa-solid fa-chart-line"></i>
                        </div>
                        <h4>Rapid Expansion</h4>
                        <p>As a very reputed salon chain, we are growing faster than ever, bringing world-class beauty
                            experiences to more clients nationwide.</p>
                    </div>
                    {/* Point 4 */}
                    <div className="growing-card">
                        <div className="growing-icon">
                            <i className="fa-solid fa-heart"></i>
                        </div>
                        <h4>Client Centricity</h4>
                        <p>We believe when clients have a very good time here, it reflects in our growth. Your satisfaction
                            is our most valued achievement.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyGrowing;
