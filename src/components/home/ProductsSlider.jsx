import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { productData } from '../../data/productData';

// Pick 8 featured products for the home slider (mix of hair & skin)
const featuredProducts = [
    ...productData.filter(p => p.id === 'ms2'),   // Milkshake Argan Shampoo
    ...productData.filter(p => p.id === 'o3_1'),   // O3+ Bridal Facial Kit
    ...productData.filter(p => p.id === 'ms1'),   // Milkshake Argan Deep Treatment
    ...productData.filter(p => p.id === 'o3_4'),   // O3+ D Tan Pack
    ...productData.filter(p => p.id === 'ms4'),   // Milkshake Silver Shine Combo
    ...productData.filter(p => p.id === 'o3_5'),   // O3+ Snail Sheet Mask
    ...productData.filter(p => p.id === 'ms7'),   // Milkshake Cold Brunette Toning Spray
    ...productData.filter(p => p.id === 'o3_10'), // O3+ Diamond Luxury Kit
    ...productData.filter(p => p.id === 'kc1'),   // Floractive Nanoplasty
    ...productData.filter(p => p.id === 'o3_6'),  // O3+ Sunscreen
];

// Duplicate for seamless infinite loop
const slides = [...featuredProducts, ...featuredProducts];

const badgeColors = {
    BESTSELLER: { bg: '#c9a84c', color: '#fff' },
    SALE:       { bg: '#e74c3c', color: '#fff' },
    NEW:        { bg: '#27ae60', color: '#fff' },
    PREMIUM:    { bg: '#8e44ad', color: '#fff' },
    COMBO:      { bg: '#2980b9', color: '#fff' },
};

const ProductsSlider = () => {
    const { addToCart } = useCart();
    const [addedId, setAddedId] = useState(null);

    const handleAdd = (product, e) => {
        e.preventDefault();
        addToCart(product);
        setAddedId(product.id);
        setTimeout(() => setAddedId(null), 2000);
    };

    return (
        <section
            className="home-products section-container reveal"
            style={{ backgroundColor: '#000', overflow: 'hidden', paddingBottom: '80px' }}
        >
            <div className="container relative-z">
                <div className="text-center mb-50">
                    <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>EXCLUSIVE CARE</p>
                    <h2 className="section-title" style={{ color: '#fff' }}>OUR PREMIUM PRODUCTS</h2>
                    <div className="divider" />
                    <p style={{ color: '#888', marginTop: '18px', fontSize: '0.95rem' }}>
                        Professional-grade picks from milk_shake® &amp; O3+ &mdash; trusted by our salon.
                    </p>
                </div>
            </div>

            {/* Auto-scrolling carousel */}
            <div className="product-slider-wrapper" style={{ position: 'relative' }}>
                <div className="product-slider" id="home-product-slider">
                    {slides.map((product, i) => (
                        <div
                            key={`${product.id}-${i}`}
                            className="home-product-card"
                            style={{ position: 'relative', flexShrink: 0 }}
                        >
                            {/* Badge */}
                            {product.badge && (
                                <span style={{
                                    position: 'absolute', top: '10px', left: '10px', zIndex: 5,
                                    padding: '3px 10px', borderRadius: '20px', fontSize: '0.65rem',
                                    fontWeight: 700,
                                    background: badgeColors[product.badge]?.bg || '#c9a84c',
                                    color: badgeColors[product.badge]?.color || '#fff',
                                }}>{product.badge}</span>
                            )}

                            {/* Brand pill */}
                            <span style={{
                                position: 'absolute', top: '10px', right: '10px', zIndex: 5,
                                padding: '2px 8px', borderRadius: '12px', fontSize: '0.6rem',
                                fontWeight: 600, background: 'rgba(0,0,0,0.8)',
                                color: '#c9a84c', border: '1px solid rgba(201,168,76,0.25)',
                            }}>{product.brand}</span>

                            {/* Image */}
                            <div style={{ overflow: 'hidden', background: '#111', position: 'relative' }}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    onError={e => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80';
                                    }}
                                />

                                {/* Quick add overlay */}
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    background: 'rgba(0,0,0,0.55)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    opacity: 0, transition: 'opacity 0.3s',
                                    className: 'product-hover-overlay',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                                    onMouseLeave={e => e.currentTarget.style.opacity = '0'}
                                >
                                    <button
                                        onClick={(e) => handleAdd(product, e)}
                                        style={{
                                            padding: '10px 22px', borderRadius: '30px',
                                            background: addedId === product.id ? '#fff' : 'var(--gold-color)',
                                            color: '#000', fontWeight: 700, fontSize: '0.75rem',
                                            border: 'none', cursor: 'pointer', letterSpacing: '1px',
                                        }}
                                    >
                                        {addedId === product.id ? '✓ ADDED' : '+ ADD TO CART'}
                                    </button>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="hp-info">
                                <span className="hp-cat">{product.label}</span>
                                <h3 className="hp-title">{product.name}</h3>
                                <p className="hp-price">₹ {product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center" style={{ marginTop: '50px' }}>
                <Link
                    to="/products"
                    className="btn btn-outline"
                    style={{ padding: '15px 40px', borderRadius: '30px' }}
                >
                    View All Products
                </Link>
            </div>
        </section>
    );
};

export default ProductsSlider;
