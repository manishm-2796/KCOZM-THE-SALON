import React from 'react';

const BrandMarquee = () => {
    const brands = [
        // External CDN logos for brands without local files
        { src: 'https://www.milkshakeindia.com/cdn/shop/files/milk_shake-logo.png?v=1659096528', alt: 'milk_shake', text: 'milk_shake' },
        { src: 'https://www.o3plus.com/cdn/shop/files/o3-logo-black.svg?v=1656046600', alt: 'O3+', text: 'O3+', invert: true },
        // Local logos
        { src: '/brands/Loreal_edited.webp', alt: "L'Oréal" },
        { src: '/brands/Swati_logo_edited.webp', alt: 'Swati' },
        { src: '/brands/wahl-logo.webp', alt: 'Wahl' },
        { src: '/brands/american-crew.webp', alt: 'American Crew' },
        { src: '/brands/olaplex-vector-logo_edited.webp', alt: 'Olaplex' },
        { src: '/brands/biotop.webp', alt: 'Biotop' },
        { src: '/brands/dyson.webp', alt: 'Dyson' },
        { src: '/brands/main-brasil-cacau-order-form_edited.webp', alt: 'Brasil Cacau' },
        { src: '/brands/rene_logo_big_edited.webp', alt: 'Rene Furterer' },
        { src: '/brands/Kerastase-Logo.webp', alt: 'Kérastase' },
    ];

    const BrandImg = ({ brand }) => (
        <img
            src={brand.src}
            alt={brand.alt}
            style={brand.invert ? { filter: 'invert(1) brightness(0.6)' } : {}}
            onError={e => {
                e.target.style.display = 'none';
                const span = document.createElement('span');
                span.innerText = brand.text || brand.alt;
                span.style.cssText = 'font-weight:700;font-size:1rem;letter-spacing:1px;color:#555;font-family:serif;';
                e.target.parentNode.appendChild(span);
            }}
        />
    );

    return (
        <section className="brands" style={{ overflow: 'hidden' }}>
            <div className="container section-container text-center">
                <h2 className="section-title">PREMIUM BRANDS WE USE</h2>
                <div className="divider"></div>
                <div className="marquee-wrapper">
                    <div className="brand-track">
                        {[1, 2, 3].map(set => (
                            brands.map((brand, i) => (
                                <div className="brand" key={`set${set}-${i}`}>
                                    <BrandImg brand={brand} />
                                </div>
                            ))
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandMarquee;
