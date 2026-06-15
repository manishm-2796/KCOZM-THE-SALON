import React from 'react';
import { Link } from 'react-router-dom';

const AboutHero = () => {
    return (
        <section className="page-hero" 
            style={{ 
                position: 'relative', 
                overflow: 'hidden', 
                height: '400px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
            }}>
            <style>
                {`
                .page-hero::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-image: url('/about_hero_vibe.png');
                    background-size: cover;
                    background-position: center;
                    z-index: 0;
                    animation: slowZoom 30s infinite alternate cubic-bezier(0.4, 0, 0.2, 1);
                }
                .hero-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 1;
                    background: rgba(0, 0, 0, 0.5);
                }
                @keyframes slowZoom {
                    0% { transform: scale(1); }
                    100% { transform: scale(1.1); }
                }
                `}
            </style>
            <div className="hero-overlay"></div>
            <div className="container page-hero-content text-center reveal" style={{ position: 'relative', zIndex: 2, color: '#fff' }}>
                <h1 className="page-title" style={{ fontFamily: 'var(--font-serif)', letterSpacing: '8px', fontSize: '3.5rem', marginBottom: '15px' }}>ABOUT US</h1>
                <div className="breadcrumb" style={{ letterSpacing: '2px', textTransform: 'uppercase', font餚e: '0.8rem', opacity: 0.8 }}>
                    <Link to="/" style={{ color: '#fff' }}>Home</Link> <span style={{ margin: '0 10px' }}>/</span> <span className="current" style={{ color: 'var(--gold-color)' }}>About Us</span>
                </div>
            </div>
        </section>
    );
};

export default AboutHero;
