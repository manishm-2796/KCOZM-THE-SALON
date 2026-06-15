import { useInquiry } from '../../context/InquiryContext';

const ExclusiveOffer = () => {
    const { openInquiry } = useInquiry();
    return (
        <section className="exclusive-offer section-container reveal"
            style={{ position: 'relative', backgroundImage: "url('https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', padding: '120px 0' }}>

            {/* Dark Luxury Overlay */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.85)' }}>
            </div>

            <div className="container text-center" style={{ position: 'relative', zIndex: 2 }}>
                <p className="pre-heading"
                    style={{ color: '#c5a059', letterSpacing: '6px', fontSize: '0.85rem', marginBottom: '20px' }}>LIMITED TIME
                    INVITATIONS</p>
                <h2 className="section-title" style={{ color: '#fff', marginBottom: '60px' }}>EXCLUSIVE <span
                    style={{ fontStyle: 'italic', color: '#c5a059', fontFamily: "'Playfair Display', Georgia, serif", textTransform: 'none' }}>Offers</span>
                </h2>

                <div className="offer-cards-grid">
                    {/* Card 1 */}
                    <div className="offer-card">
                        <div>
                            <h3 className="offer-card-title">Bridal Luxury</h3>
                            <div className="offer-card-value">
                                <span className="value-number">20%</span>
                                <span className="value-suffix">OFF</span>
                            </div>
                            <p className="offer-card-text">
                                Reserve our ultimate bridal transformation package covering hair, makeup, and skin prep.
                            </p>
                        </div>
                        <button onClick={() => openInquiry('Bridal Offer')} className="offer-btn">CLAIM OFFER</button>
                    </div>

                    {/* Card 2 */}
                    <div className="offer-card">
                        <div>
                            <h3 className="offer-card-title">Signature Keratin</h3>
                            <div className="offer-card-value">
                                <span className="value-number">15%</span>
                                <span className="value-suffix">OFF</span>
                            </div>
                            <p className="offer-card-text">
                                Rejuvenate your hair with our signature smoothing and deep conditioning spa treatments.
                            </p>
                        </div>
                        <button onClick={() => openInquiry('Keratin Offer')} className="offer-btn">CLAIM OFFER</button>
                    </div>

                    {/* Card 3 */}
                    <div className="offer-card">
                        <div>
                            <h3 className="offer-card-title">Glow Facial</h3>
                            <div className="offer-card-value">
                                <span className="value-prefix">₹</span>
                                <span className="value-number">1000</span>
                                <span className="value-suffix">OFF</span>
                            </div>
                            <p className="offer-card-text">
                                Unlock your natural glow with our advanced skin treatments and luxury hydrafacials.
                            </p>
                        </div>
                        <button onClick={() => openInquiry('Facial Offer')} className="offer-btn">CLAIM OFFER</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExclusiveOffer;
