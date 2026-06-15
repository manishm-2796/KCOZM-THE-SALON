import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistPage = () => {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();
    useScrollReveal();

    return (
        <main className="wishlist-page">
            <section style={{ height: '40vh', backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920")', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="container" style={{ color: '#fff' }}>
                        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', marginBottom: '15px' }}>MY <span style={{ color: 'var(--gold-color)' }}>WISHLIST</span></h1>
                        <p style={{ letterSpacing: '4px', opacity: 0.8 }}>CURATE YOUR FAVORITE LUXURY TRANSFORMATIONS.</p>
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: '#fff' }}>
                <div className="container">
                    {wishlistItems.length > 0 ? (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: '32px',
                        }}>
                            {wishlistItems.map(product => (
                                <div key={product.id} className="product-card reveal" style={{ position: 'relative' }}>
                                    <button 
                                        onClick={() => removeFromWishlist(product.id)}
                                        style={{
                                            position: 'absolute', top: '14px', right: '14px', zIndex: 6,
                                            background: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '50%',
                                            width: '30px', height: '30px', cursor: 'pointer', color: '#e74c3c'
                                        }}
                                    >
                                        <i className="fa-solid fa-xmark"></i>
                                    </button>
                                    <div style={{ position: 'relative', overflow: 'hidden', background: '#f5f5f5' }}>
                                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
                                    </div>
                                    <div style={{ padding: '20px', textAlign: 'center' }}>
                                        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', marginBottom: '10px' }}>{product.name}</h3>
                                        <p style={{ color: 'var(--gold-color)', fontWeight: 700, marginBottom: '15px' }}>₹ {product.price}</p>
                                        <button 
                                            className="btn btn-primary small"
                                            onClick={() => {
                                                addToCart(product);
                                                removeFromWishlist(product.id);
                                            }}
                                            style={{ width: '100%' }}
                                        >
                                            ADD TO CART
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="reveal" style={{ textAlign: 'center', padding: '100px 20px', background: '#fdfbf7', border: '1px solid #eee', borderRadius: '15px' }}>
                            <i className="fa-regular fa-heart" style={{ fontSize: '4rem', color: '#ddd', marginBottom: '20px' }}></i>
                            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '15px' }}>Your wishlist is empty!</h2>
                            <p style={{ color: '#666', marginBottom: '30px', fontSize: '1.1rem' }}>Save your favorite beauty products and services here for later.</p>
                            <Link to="/shop" className="btn btn-primary" style={{ padding: '15px 40px', textDecoration: 'none', display: 'inline-block' }}>EXPLORE PRODUCTS</Link>
                        </div>
                    )}
                </div>
            </section>

            <section style={{ padding: '100px 0', background: '#0a0a0a', color: '#fff', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '30px' }}>PERSONALIZED <span style={{ color: 'var(--gold-color)' }}>BEAUTY</span></h2>
                    <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.8 }}>The wishlist is your dedicated gallery of inspiration. Whether it's a specific product or a future service journey, keep your elegance organized here for your next visit.</p>
                </div>
            </section>
        </main>
    );
};

export default WishlistPage;
