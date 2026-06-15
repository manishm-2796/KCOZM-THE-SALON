import React from 'react';

const Founders = () => {
    return (
        <section className="founders-section reveal">
            <div className="container">
                <div className="text-center mb-50">
                    <p className="pre-heading">THE MASTERS BEHIND <span className="kcozm-highlight">KCOZM</span></p>
                    <h2 className="section-title">MEET OUR FOUNDERS</h2>
                    <div className="divider"></div>
                </div>

                {/* Founder 1 */}
                <div className="founder-card reveal-left">
                    <div className="founder-image">
                        <img src="/founder_creative_ad.png" alt="Founder 1" />
                    </div>
                    <div className="founder-info">
                        <h3 className="founder-name">The Visionary</h3>
                        <div className="founder-signature">Kommal Nandanwar Bokade</div>
                        <h4 className="founder-title">Cosmetologist, Educator, Creative Head & Founder of KCOZM</h4>
                        <p className="founder-desc">
                            <span className="quote-mark">"</span>She is not just a founder, but a trendsetter in the beauty industry. With a sharp eye for detail and a deep understanding of evolving styles, she created a salon that goes beyond services - it creates experiences. Her vision is simple: redefine beauty industry standards and empower every client who walks in. She believes every person deserves to look & feel their best - without compromise.<span className="quote-mark">"</span>
                        </p>
                    </div>
                </div>

                {/* Founder 2 */}
                <div className="founder-card founder-reverse reveal-right">
                    <div className="founder-info">
                        <h3 className="founder-name">The Strategist</h3>
                        <div className="founder-signature">Akshay Nandanwar</div>
                        <h4 className="founder-title">Co-Founder & Growth Director</h4>
                        <p className="founder-desc">
                            <span className="quote-mark">"</span>More than a supporter, he is a visionary who believes in building something lasting. His passion for growth, eye for opportunity and commitment to excellence have been instrumental in shaping the salon's journey. He stands as a constant source of strength, direction, and inspiration behind the brand's success.<span className="quote-mark">"</span>
                        </p>
                    </div>
                    <div className="founder-image">
                        <img src="/founder_vis_md.png" alt="Founder 2" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Founders;
