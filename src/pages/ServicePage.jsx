import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { serviceData } from '../data/serviceData';
import { useInquiry } from '../context/InquiryContext';
import useScrollReveal from '../hooks/useScrollReveal';

const ServicePage = () => {
    const { type } = useParams();
    const data = serviceData[type] || serviceData.ladies; // Fallback
    const [currentSlide, setCurrentSlide] = useState(0);
    const { openInquiry } = useInquiry();

    useScrollReveal();

    // Slideshow Logic
    useEffect(() => {
        if (!data.heroSlides || data.heroSlides.length <= 1) return;
        
        const timer = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % data.heroSlides.length);
        }, 5000);
        
        return () => clearInterval(timer);
    }, [data.heroSlides]);

    return (
        <main className="service-page">
            {/* Hero Section */}
            <section className="hero-slideshow" style={{ position: 'relative', height: '80vh', minHeight: '400px', overflow: 'hidden', background: '#000' }}>
                {data.heroSlides.map((slide, index) => (
                    <div 
                        key={slide.id} 
                        className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: index === currentSlide ? 1 : 0,
                            transition: 'opacity 1.5s ease-in-out',
                            zIndex: index === currentSlide ? 1 : 0
                        }}
                    >
                        <div 
                            className="hero-slide-bg" 
                            style={{ 
                                backgroundImage: `url(${slide.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                width: '100%',
                                height: '100%',
                                transform: index === currentSlide ? 'scale(1.1)' : 'scale(1)',
                                transition: 'transform 6s ease-out'
                            }}
                        ></div>
                        <div className="hero-slide-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)' }}></div>
                        <div className="container hero-slide-content" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 2, color: '#fff' }}>
                            <p className="pre-heading reveal" style={{ color: 'var(--gold-color)', letterSpacing: '5px', textTransform: 'uppercase' }}>{slide.pre}</p>
                            <h1 className="page-title reveal" style={{ fontSize: '4.5rem', fontFamily: 'var(--font-serif)', margin: '20px 0' }}>
                                {slide.title} <span style={{ color: 'var(--gold-color)' }}>{slide.highlight}</span>
                            </h1>
                        </div>
                    </div>
                ))}
                
                {data.heroSlides.length > 1 && (
                    <div className="hero-nav-dots" style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '15px', zIndex: 10 }}>
                        {data.heroSlides.map((_, index) => (
                            <div 
                                key={index} 
                                className={`hero-nav-dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => setCurrentSlide(index)}
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    border: '1px solid #fff',
                                    background: index === currentSlide ? '#fff' : 'transparent',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s'
                                }}
                            ></div>
                        ))}
                    </div>
                )}
            </section>

            {/* Menu Section */}
            <section className="salon-menu-section" style={{ padding: '100px 0', background: '#fff' }}>
                <div className="container">
                    <div className="text-center reveal" style={{ marginBottom: '80px' }}>
                        <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '3px' }}>EXPERIENCE LUXURY</p>
                        <h2 className="section-title" style={{ fontSize: '3rem' }}>{data.title} SERVICE MENU</h2>
                        <div className="divider" style={{ width: '80px', height: '2px', background: 'var(--gold-color)', margin: '20px auto' }}></div>
                    </div>

                    <div className="menu-grid service-menu-grid">
                        {data.menuCategories.map((cat, idx) => (
                            <div key={idx} className="menu-category-box reveal" style={{ marginBottom: '40px' }}>
                                <h3 className="menu-category-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '15px', marginBottom: '25px', letterSpacing: '2px' }}>{cat.name}</h3>
                                {cat.items.map((item, i) => (
                                    <div key={i} className="menu-row" style={{ display: 'flex', alignItems: 'baseline', marginBottom: '15px', gap: '10px' }}>
                                        <span className="menu-item-name" style={{ color: '#333', fontWeight: 500 }}>{item.name}</span>
                                        <div className="menu-item-dots" style={{ flex: 1, borderBottom: '1px dotted #ccc', height: '15px' }}></div>
                                        <span className="menu-item-price" style={{ color: 'var(--gold-color)', fontWeight: 700 }}>{item.price}</span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Parallax Banner */}
            <section className="parallax-banner reveal" style={{ height: '450px', position: 'relative', overflow: 'hidden' }}>
                <div 
                    style={{ 
                        backgroundImage: `url(${data.parallax.image})`,
                        backgroundAttachment: 'fixed',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'absolute',
                        top: 0, left: 0, width: '100%', height: '100%'
                    }}
                ></div>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div style={{ color: '#fff', maxWidth: '700px', padding: '0 20px' }}>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', marginBottom: '20px' }}>
                            {data.parallax.title} <span style={{ color: 'var(--gold-color)' }}>{data.parallax.highlight}</span>
                        </h2>
                        <p style={{ letterSpacing: '3px', textTransform: 'uppercase', fontSize: '0.9rem' }}>{data.parallax.sub}</p>
                    </div>
                </div>
            </section>

            {/* Featured Treatment */}
            <section className="featured-treatment-visual reveal" style={{ background: '#000', overflow: 'hidden' }}>
                <div className="featured-treatment-flex">
                    <div className="featured-treatment-text">
                        <p className="pre-heading" style={{ color: 'var(--gold-color)', letterSpacing: '5px' }}>{data.featured.pre}</p>
                        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', color: '#fff', margin: '30px 0' }}>
                            {data.featured.title} <span style={{ color: 'var(--gold-color)' }}>{data.featured.highlight}</span>
                        </h2>
                        <p style={{ color: '#aaa', lineHeight: 1.8, marginBottom: '40px', fontSize: '1.05rem' }}>{data.featured.desc}</p>
                        <ul style={{ listStyle: 'none', padding: 0, color: '#fff', lineHeight: '2.5', marginBottom: '50px' }}>
                            {data.featured.points.map((p, i) => (
                                <li key={i}><i className="fa-solid fa-check" style={{ color: 'var(--gold-color)', marginRight: '15px' }}></i> {p}</li>
                            ))}
                        </ul>
                        <button className="btn-top" onClick={() => openInquiry(`${data.title} - ${data.featured.highlight}`)} style={{ alignSelf: 'flex-start', padding: '15px 40px', border: '1px solid var(--gold-color)', background: 'transparent', color: 'var(--gold-color)' }}>EXPLORE TREATMENT</button>
                    </div>
                    <div 
                        className="featured-treatment-image"
                        style={{ 
                            backgroundImage: `url(${data.featured.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    ></div>
                </div>
            </section>

            <section className="cta-final text-center reveal" style={{ padding: '80px 0', background: '#fdfbf7' }}>
                <div className="container">
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '30px' }}>READY FOR A <span style={{ color: 'var(--gold-color)' }}>TRANSFORMATION?</span></h3>
                    <button className="offer-btn" onClick={() => openInquiry(`${data.title} Service`)} style={{ padding: '20px 60px', transform: 'scale(1.1)' }}>RESERVE YOUR APPOINTMENT</button>
                </div>
            </section>
        </main>
    );
};

export default ServicePage;
