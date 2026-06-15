import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';

const ServicesLandingPage = () => {
    useScrollReveal();
    const [activeSlide, setActiveSlide] = useState(0);

    const slides = [
        {
            image: '/service_hair_banner.png',
            pre: 'MASTER STYLISTS',
            title: 'HAIR ARTISTRY',
            sub: 'Cutting-edge techniques for the modern silhouette.'
        },
        {
            image: '/service_makeup_banner.png',
            pre: 'BRIDAL EXCELLENCE',
            title: 'TIMELESS ELEGANCE',
            sub: 'Bespoke bridal makeovers for your most precious moments.'
        },
        {
            image: '/service_skin_banner.png',
            pre: 'AESTHETICS & CARE',
            title: 'RADIANT RENAISSANCE',
            sub: 'Rejuvenating skin treatments for a luminous transformation.'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide(prev => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const serviceCategories = [
        { id: 'ladies', title: 'LADIES', highlight: 'SERVICES', sub: 'ENTERING THE REALM OF ELEGANCE', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80' },
        { id: 'gents', title: 'GENTS', highlight: 'SERVICES', sub: 'PRECISION, CRAFT & LEGACY', img: '/service_gents.png' },
        { id: 'pmu', title: 'PMU', highlight: 'ARTISTRY', sub: 'PERMANENT MAKEUP PERFECTION', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80' },
        { id: 'bridal', title: 'BRIDAL', highlight: 'COUTURE', sub: 'RADIANT ELEGANCE FOR YOUR SPECIAL DAY', img: '/bridal_card.png' },
        { id: 'groom', title: 'GROOM', highlight: 'REFINEMENT', sub: 'IMPECCABLE GROOMING & STYLE', img: '/groom_card.png' },
        { id: 'kids', title: 'LITTLE', highlight: 'ROYALS', sub: 'SAFE, TEAR-FREE STYLING', img: '/kids_card.png' }
    ];

    return (
        <main className="services-landing">
            {/* Hero Slider */}
            <section className="services-hero-slider">
                {slides.map((slide, i) => (
                    <div key={i} style={{
                        position: 'absolute',
                        top: 0, left: 0, width: '100%', height: '100%',
                        opacity: activeSlide === i ? 1 : 0,
                        transition: 'opacity 1s ease-in-out',
                        zIndex: activeSlide === i ? 1 : 0
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: 0, left: 0, width: '100%', height: '100%',
                            backgroundImage: `url(${slide.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            transform: activeSlide === i ? 'scale(1.1)' : 'scale(1)',
                            transition: 'transform 6s ease-out'
                        }}></div>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)' }}></div>
                        <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', color: '#fff', zIndex: 2 }}>
                            <p className="reveal-left" style={{ color: 'var(--gold-color)', letterSpacing: '8px', fontWeight: 600 }}>{slide.pre}</p>
                            <h1 className="reveal-left services-hero-title">{slide.title.split(' ')[0]} <span style={{ color: 'var(--gold-color)' }}>{slide.title.split(' ')[1]}</span></h1>
                            <p className="reveal-left" style={{ fontSize: '1.2rem', maxWidth: '600px', opacity: 0.9 }}>{slide.sub}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Gateway Section */}
            <section style={{ padding: '100px 0', background: '#0a0a0a' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '80px' }}>
                        <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '3px' }}>DEFINE YOUR JOURNEY</p>
                        <h2 className="section-title" style={{ color: '#fff' }}>EXPLORE OUR EXPERIENCES</h2>
                    </div>

                    <div className="services-gateway-grid">
                        {serviceCategories.map((cat, i) => (
                            <Link key={i} to={`/services/${cat.id}`} className="gateway-card reveal" style={{ 
                                height: '500px', 
                                position: 'relative', 
                                borderRadius: '15px', 
                                overflow: 'hidden',
                                textDecoration: 'none'
                             }}>
                                <div className="card-bg" style={{ 
                                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                    backgroundImage: `url(${cat.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
                                    transition: 'transform 0.8s'
                                }}></div>
                                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' }}></div>
                                <div style={{ position: 'absolute', bottom: '40px', left: '40px', right: '40px' }}>
                                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: '#fff', margin: 0 }}>{cat.title} <span style={{ color: 'var(--gold-color)' }}>{cat.highlight}</span></h3>
                                    <p style={{ color: '#aaa', fontSize: '0.8rem', letterSpacing: '2px', marginTop: '10px' }}>{cat.sub}</p>
                                    <div style={{ width: '40px', height: '2px', background: 'var(--gold-color)', marginTop: '20px' }}></div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Expertise Section */}
            <section style={{ padding: '100px 0', background: '#fff' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '80px' }}>
                        <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '3px' }}>BEYOND BEAUTY</p>
                        <h2 className="section-title">CORE EXPERTISE</h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
                        {[
                            { icon: 'fa-scissors', title: 'HAIR COUTURE', desc: 'From precision cuts to avant-garde styling, we define hair as an art form.' },
                            { icon: 'fa-wand-magic-sparkles', title: 'GLAMOUR ARTISTRY', desc: 'Exceptional makeovers that highlight your unique features for every moment.' },
                            { icon: 'fa-microscope', title: 'FDA AESTHETICS', desc: 'Clinical excellence meeting luxury wellness with FDA-approved skin treatments.' },
                            { icon: 'fa-face-smile-beam', title: 'PMU PRECISION', desc: 'Wake up with perfection every day with our permanent eyebrow and lip artistry.' }
                        ].map((item, i) => (
                            <div key={i} className="reveal" style={{ padding: '40px', border: '1px solid #eee', borderRadius: '15px' }}>
                                <i className={`fa-solid ${item.icon}`} style={{ fontSize: '2.5rem', color: 'var(--gold-color)', marginBottom: '20px' }}></i>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: '#666', lineHeight: 1.6 }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Parallax Banner */}
            <section className="services-parallax-banner">
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="container" style={{ color: '#fff' }}>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', marginBottom: '20px' }}>THE KCOZM <span style={{ color: 'var(--gold-color)' }}>PROMISE</span></h2>
                        <p style={{ letterSpacing: '4px', maxWidth: '800px', margin: '0 auto', opacity: 0.8 }}>WHEERE EVERY SERVICE IS A MASTERPIECE. ASIA'S MOST AWARDED PREMIUM SALON CHAIN.</p>
                        <Link to="/booking" className="offer-btn" style={{ marginTop: '30px', display: 'inline-block' }}>BOOK THE EXPERIENCE</Link>
                    </div>
                </div>
            </section>

            {/* Final Form */}
            <section style={{ padding: '100px 0', background: '#0a0a0a' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto', background: '#111', border: '1px solid #222', borderRadius: '20px', padding: '60px' }}>
                        <div className="text-center" style={{ marginBottom: '50px' }}>
                            <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '3px' }}>PERSONALIZED ASSISTANCE</p>
                            <h2 style={{ color: '#fff', fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>CONSULTATION <span style={{ color: 'var(--gold-color)' }}>REQUEST</span></h2>
                        </div>
                        <form className="luxury-form">
                            <div className="form-row">
                                <input type="text" placeholder="GUEST NAME" style={{ width: '100%', padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '8px' }} />
                                <input type="tel" placeholder="CONTACT NUMBER" style={{ width: '100%', padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '8px' }} />
                            </div>
                            <div className="form-row">
                                <select style={{ width: '100%', padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#888', borderRadius: '8px' }}>
                                    <option>Interest: Hair Couture</option>
                                    <option>Interest: Skin Clinic</option>
                                    <option>Interest: Bridal Bespoke</option>
                                </select>
                                <input type="text" placeholder="CITY" style={{ width: '100%', padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '8px' }} />
                            </div>
                            <button type="submit" className="offer-btn" style={{ width: '100%', padding: '20px' }}>REQUEST CONSULTATION</button>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ServicesLandingPage;
