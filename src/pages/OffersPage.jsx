import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { useInquiry } from '../context/InquiryContext';

const offersList = [
    {
        id: 1,
        title: "FIRST VISIT MAGIC",
        subtitle: "20% OFF ALL SERVICES",
        desc: "An exclusive invitation for our new guests to experience the KCOZM master touch across all signature hair and skin services.",
        image: "/offer_first_visit.png"
    },
    {
        id: 2,
        title: "THE ROYALE BRIDE",
        subtitle: "COMPLIMENTARY TRIALS",
        desc: "Book your luxury bridal package and receive complimentary hair and makeup trials to perfect your wedding day look.",
        image: "/offer_bridal_trial.png"
    },
    {
        id: 3,
        title: "SKINCARE WEEK",
        subtitle: "BUY 2 GET 1 FREE",
        desc: "Indulge in our advanced dermaceutical facials. Purchase any two premium skin treatments and receive the third one on us.",
        image: "/offer_skincare_b2g1.png"
    },
    {
        id: 4,
        title: "GENTS EXECUTIVE",
        subtitle: "COMPLIMENTARY DETOX",
        desc: "Book a master haircut and beard sculpting session to receive a complimentary urban charcoal detox facial.",
        image: "/offer_gents_grooming.png"
    }
];

const OffersPage = () => {
    useScrollReveal();
    const { openInquiry } = useInquiry();

    return (
        <main className="offers-page">
            {/* Hero Section */}
            <section className="reveal" style={{ 
                position: 'relative', 
                height: '400px', 
                background: '#0a0a0a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%',
                    backgroundImage: 'url("/about_hero_vibe.png")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0.4
                }}></div>
                <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                    <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '5px' }}>EXCLUSIVE INVITATIONS</p>
                    <h1 style={{ color: '#fff', fontSize: '3.5rem', fontFamily: 'var(--font-serif)', margin: '15px 0' }}>LIMITED TIME <span style={{ color: 'var(--gold-color)' }}>OFFERS</span></h1>
                </div>
            </section>

            {/* Offers Grid */}
            <section style={{ padding: '100px 0', background: '#fdfbf7' }}>
                <div className="container">
                    <div className="offers-invitation-grid">
                        {offersList.map(offer => (
                            <div key={offer.id} className="offer-invitation-card reveal">
                                <div className="offer-card-image">
                                    <img src={offer.image} alt={offer.title} />
                                </div>
                                <div className="offer-card-body">
                                    <div style={{ position: 'absolute', top: '15px', right: '15px', border: '1px solid var(--gold-color)', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <i className="fa-solid fa-crown" style={{ color: 'var(--gold-color)', fontSize: '0.8rem' }}></i>
                                    </div>
                                    <p style={{ color: 'var(--gold-color)', letterSpacing: '3px', fontSize: '0.7rem', margin: '0 0 5px 0' }}>{offer.subtitle}</p>
                                    <h3 style={{ color: '#fff', fontSize: '1.6rem', fontFamily: 'var(--font-serif)', margin: '0 0 15px 0' }}>{offer.title}</h3>
                                    <p style={{ color: '#888', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '25px' }}>{offer.desc}</p>
                                    <button 
                                        className="offer-btn" 
                                        onClick={() => openInquiry(`Offer: ${offer.title}`)}
                                        style={{ alignSelf: 'flex-start', padding: '12px 30px', fontSize: '0.8rem' }}
                                    >
                                        CLAIM OFFER
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section style={{ padding: '80px 0', background: '#0a0a0a', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ color: '#fff', fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '20px' }}>NEVER MISS AN <span style={{ color: 'var(--gold-color)' }}>EXPERIENCE</span></h2>
                    <p style={{ color: '#888', maxWidth: '600px', margin: '0 auto 40px' }}>Join our inner circle to receive priority access to limited-time collections and masterclass events.</p>
                    <div style={{ display: 'flex', maxWidth: '500px', margin: '0 auto', gap: '10px' }}>
                        <input type="email" placeholder="YOUR EMAIL ADDRESS" style={{ flex: 1, padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '8px' }} />
                        <button className="btn-top" style={{ padding: '0 40px' }}>JOIN</button>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default OffersPage;
