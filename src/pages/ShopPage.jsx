import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { productData } from '../data/productData';

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'hair', label: 'Hair Care' },
    { key: 'skin', label: 'Skin Care' },
];

const BRAND_FILTERS = [
    { key: 'all', label: 'All Brands' },
    { key: 'Milkshake', label: 'milk_shake' },
    { key: 'O3+', label: 'O3+' },
    { key: 'Floractive', label: 'Floractive' },
];

const badgeColors = {
    BESTSELLER: { bg: '#c9a84c', color: '#fff' },
    SALE: { bg: '#e74c3c', color: '#fff' },
    NEW: { bg: '#27ae60', color: '#fff' },
    PREMIUM: { bg: '#8e44ad', color: '#fff' },
    COMBO: { bg: '#2980b9', color: '#fff' },
};

const ShopPage = () => {
    const [filter, setFilter] = useState('all');
    const [brandFilter, setBrand] = useState('all');
    const [addedId, setAddedId] = useState(null);
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    useScrollReveal();

    const filtered = productData.filter(p => {
        const catOk = filter === 'all' || p.category === filter;
        const brandOk = brandFilter === 'all' || p.brand === brandFilter;
        return catOk && brandOk;
    });

    const handleAdd = (product) => {
        addToCart(product);
        setAddedId(product.id);
        setTimeout(() => setAddedId(null), 2000);
    };

    return (
        <main className="shop-page">

            {/* ── Hero ── */}
            <section className="page-hero reveal">
                <div className="page-hero-overlay" style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=1920&q=80")',
                    backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.35,
                    position: 'absolute', inset: 0,
                }} />
                <div className="page-hero-content text-center">
                    <p className="pre-heading" style={{ color: 'var(--gold-color)' }}>
                        CURATED EXCELLENCE
                    </p>
                    <h1 className="page-title">
                        LUXURY <span className="kcozm-highlight">PRODUCTS</span>
                    </h1>
                    <p style={{ color: '#ccc', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
                        Premium hair & skin care from milk_shake® &amp; O3+ — used by our salon professionals.
                    </p>
                </div>
            </section>

            {/* ── Catalog ── */}
            <section className="shop-catalog">
                <div className="container">

                    {/* Header + Filters */}
                    <div className="reveal shop-filters-container">
                        <div className="text-center" style={{ marginBottom: '40px' }}>
                            <p className="pre-heading">OUR COLLECTION</p>
                            <h2 className="section-title">
                                SHOP PREMIUM PRODUCTS
                            </h2>
                            <p style={{ color: '#aaa', marginTop: '10px' }}>
                                100% genuine professional products used in-salon.
                            </p>
                        </div>

                        {/* Category Tabs */}
                        <div className="shop-tabs">
                            {FILTERS.map(f => (
                                <button
                                    key={f.key}
                                    onClick={() => setFilter(f.key)}
                                    className={`shop-tab-btn ${filter === f.key ? 'active' : ''}`}
                                    style={{
                                        border: filter === f.key ? '2px solid var(--gold-color)' : '2px solid rgba(255,255,255,0.12)',
                                        background: filter === f.key ? 'var(--gold-color)' : 'transparent',
                                        color: filter === f.key ? '#000' : '#aaa',
                                    }}
                                >{f.label}</button>
                            ))}
                        </div>

                        {/* Brand Tabs */}
                        <div className="shop-tabs">
                            {BRAND_FILTERS.map(b => (
                                <button
                                    key={b.key}
                                    onClick={() => setBrand(b.key)}
                                    className={`shop-tab-btn ${brandFilter === b.key ? 'active' : ''}`}
                                    style={{
                                        border: brandFilter === b.key ? '1.5px solid #c9a84c' : '1.5px solid rgba(255,255,255,0.08)',
                                        background: brandFilter === b.key ? 'rgba(201,168,76,0.15)' : 'transparent',
                                        color: brandFilter === b.key ? '#c9a84c' : '#666',
                                        padding: '7px 20px', borderRadius: '20px',
                                    }}
                                >{b.label}</button>
                            ))}
                        </div>
                    </div>

                    {/* Product Count */}
                    <p className="product-count-text" style={{ color: '#555', fontSize: '0.85rem', marginBottom: '30px' }}>
                        Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}
                    </p>

                    {/* Product Grid */}
                    <div className="shop-product-grid">
                        {filtered.map(product => (
                            <div key={product.id} className="product-card reveal" style={{ position: 'relative' }}>

                                {/* Badge */}
                                {product.badge && (
                                    <span style={{
                                        position: 'absolute', top: '14px', left: '14px', zIndex: 5,
                                        padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem',
                                        fontWeight: 700, letterSpacing: '0.5px',
                                        background: badgeColors[product.badge]?.bg || '#c9a84c',
                                        color: badgeColors[product.badge]?.color || '#fff',
                                    }}>{product.badge}</span>
                                )}

                                {/* Wishlist Heart */}
                                <button
                                    onClick={() => toggleWishlist(product)}
                                    style={{
                                        position: 'absolute', top: '14px', right: '14px', zIndex: 6,
                                        background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(5px)',
                                        border: 'none', borderRadius: '50%', width: '35px', height: '35px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        cursor: 'pointer', transition: 'all 0.3s',
                                        color: isInWishlist(product.id) ? '#e74c3c' : '#fff'
                                    }}
                                >
                                    <i className={isInWishlist(product.id) ? "fa-solid fa-heart" : "fa-regular fa-heart"} style={{ fontSize: '1.1rem' }}></i>
                                </button>

                                {/* Brand Tag */}
                                <span style={{
                                    position: 'absolute', top: '55px', right: '14px', zIndex: 5,
                                    padding: '3px 10px', borderRadius: '20px', fontSize: '0.65rem',
                                    fontWeight: 600, background: 'rgba(0,0,0,0.7)',
                                    color: '#c9a84c', border: '1px solid rgba(201,168,76,0.3)',
                                }}>{product.brand}</span>

                                {/* Image */}
                                <div style={{ position: 'relative', overflow: 'hidden', background: '#111' }}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="product-card-img"
                                        onError={e => {
                                            e.target.onerror = null;
                                            e.target.src = 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=400&q=80';
                                        }}
                                    />
                                    <div className="product-card-overlay">
                                        <button
                                            className="add-to-cart-btn"
                                            onClick={() => handleAdd(product)}
                                            style={{
                                                background: addedId === product.id ? '#fff' : 'var(--gold-color)',
                                                color: '#000',
                                            }}
                                        >
                                            {addedId === product.id ? '✓ ADDED' : 'ADD TO CART'}
                                        </button>
                                        {/* {product.link && (
                                            <a
                                                href={product.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                    marginTop: '10px', display: 'block',
                                                    color: '#fff', fontSize: '0.75rem',
                                                    textDecoration: 'underline', opacity: 0.8,
                                                }}
                                            >View on brand site ↗</a>
                                        )} */}
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="product-info-box">
                                    <span className="product-card-cat">{product.label}</span>
                                    <h3 className="product-card-title">{product.name}</h3>
                                    <p className="product-card-price">₹ {product.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '80px 0', color: '#555' }}>
                            <i className="fa-solid fa-box-open" style={{ fontSize: '3rem', marginBottom: '20px', display: 'block' }} />
                            <p>No products found for this filter.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* ── Brand Partners ── */}
            <section className="brand-partners-section">
                <div className="container">
                    <p className="pre-heading" style={{ textAlign: 'center', marginBottom: '10px' }}>
                        TRUSTED BRANDS
                    </p>
                    <h2 className="section-title" style={{ textAlign: 'center', color: '#fff', marginBottom: '50px' }}>
                        Our Brand Partners
                    </h2>
                    
                    <div className="brand-slider-container">
                        <div className="brand-slider-track">
                            {[1, 2, 3].map((groupIndex) => (
                                <div key={groupIndex} className="brand-slide-group">
                                    {/* O3+ */}
                                    <div className="brand-logo-wrapper">
                                        <div className="brand-logo-img o3-logo">
                                            O3+
                                        </div>
                                    </div>

                                    {/* Milk Shake */}
                                    <div className="brand-logo-wrapper">
                                        <div className="brand-logo-img milk-shake-logo">
                                            <span style={{ fontWeight: '300' }}>milk</span><span style={{ fontWeight: '700' }}>_shake</span>
                                        </div>
                                    </div>

                                    {/* Wahl */}
                                    <div className="brand-logo-wrapper">
                                        <img src="/brands/wahl-logo.webp"
                                            alt="Wahl"
                                            className="brand-logo-img" />
                                    </div>

                                    {/* Saveth */}
                                    <div className="brand-logo-wrapper">
                                        <div className="brand-logo-img saveth-logo">
                                            SAVÉTH
                                        </div>
                                    </div>

                                    {/* Loreal */}
                                    <div className="brand-logo-wrapper">
                                        <img src="/brands/Loreal_edited.webp"
                                            alt="Loreal"
                                            className="brand-logo-img" />
                                    </div>
                                    
                                    {/* Dermalogica */}
                                    <div className="brand-logo-wrapper">
                                        <img src="/brands/Dermalogica-logo_edited.webp"
                                            alt="Dermalogica"
                                            className="brand-logo-img" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Quality Badges ── */}
            <section className="quality-badges-section">
                <div className="container">
                    <div className="quality-badges-grid">
                        <div className="reveal">
                            <i className="fa-solid fa-shield-halved" />
                            <h4>Genuine Quality</h4>
                            <p>Sourced directly from certified brand distributors.</p>
                        </div>
                        <div className="reveal">
                            <i className="fa-solid fa-truck-fast" />
                            <h4>Elite Delivery</h4>
                            <p>Complimentary shipping for premium salon members.</p>
                        </div>
                        <div className="reveal">
                            <i className="fa-solid fa-user-tie" />
                            <h4>Expert Advice</h4>
                            <p>Consult our master stylists for personalised picks.</p>
                        </div>
                        <div className="reveal">
                            <i className="fa-solid fa-flask" />
                            <h4>Derma-Approved</h4>
                            <p>O3+ products are dermatologist-tested and approved.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ShopPage;
