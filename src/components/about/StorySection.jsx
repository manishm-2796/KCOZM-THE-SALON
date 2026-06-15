import React from 'react';

const StorySection = () => {
    return (
        <>
            <section className="story-section section-container reveal" style={{ position: 'relative', padding: '50px 0', backgroundColor: '#fff', overflow: 'hidden' }}>
                <div className="story-bg-text" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontFamily: 'var(--font-serif)', opacity: 0.03, fontSize: '12rem', pointerEvents: 'none' }}>STORY</div>
                <div className="container text-center">
                    <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: '#111' }}>THE <span className="kcozm-highlight">KCOZM</span> STORY</h2>
                    <div className="divider" style={{ width: '80px', height: '2px', backgroundColor: '#c5a059', margin: '20px auto' }}></div>
                    <p className="about-text" style={{ maxWidth: '850px', margin: '0 auto', color: '#444', lineHeight: 2, fontSize: '1.2rem', textAlign: 'center', fontWeight: '300' }}>
                        <span className="kcozm-highlight" style={{ fontWeight: 600, letterSpacing: '2px' }}>KCOZM</span> is not just a salon &mdash; it's a story of struggle, resilience and growth. Built from challenges and driven by vision, it stands today as a symbol of <span style={{ color: '#c5a059', fontWeight: '500' }}>passion, persistence and transformation</span>.
                        <br/><br/>
                        <span className="kcozm-highlight" style={{ fontWeight: 600, letterSpacing: '2px' }}>KCOZM</span> started as a dream quickly turned into a journey of passion & growth with focus on real transformations, genuine connection and consistent quality. It has grown into a space where clients trust the process & love the results.
                        <br/><br/>
                        <span style={{ display: 'block', marginTop: '20px', fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#111', fontStyle: 'italic', fontWeight: 600 }}>
                            "Every haircut, every service & every smile reflects the vision behind the brand."
                        </span>
                    </p>
                </div>
            </section>

            <section className="vision-section section-container reveal" style={{ backgroundColor: '#fdfbf7', padding: '50px 0' }}>
                <div className="container">
                    <div className="vision-content text-center">
                        <p className="pre-heading" style={{ color: '#c5a059' }}>BRAND JOURNEY</p>
                        <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: '#111' }}>OUR VISION</h2>
                        <div className="divider" style={{ width: '80px', height: '2px', backgroundColor: '#c5a059', margin: '20px auto' }}></div>
                        <p className="about-text" style={{ maxWidth: '900px', margin: '0 auto', color: '#444', lineHeight: 1.8, fontSize: '1.1rem' }}>
                            Becoming Asia's Most Awarded Premium Salon Chain wasn't built overnight. It's the result of sheer dedication to providing a consistently opulent experience. Our aim is not just expansion, but maintaining the benchmark of luxury. We envision launching over <strong>100 top-class premium salons</strong> across India by the end of 2027, touching more lives and redefining beauty standards.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default StorySection;
