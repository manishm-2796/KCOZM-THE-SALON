import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { useCart } from '../context/CartContext';

const CartPage = () => {
    useScrollReveal();
    const { cartItems, updateQuantity, removeFromCart } = useCart();

    const parsePrice = (priceStr) => {
        if (typeof priceStr === 'number') return priceStr;
        return parseFloat(priceStr.replace(/,/g, '')) || 0;
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (parsePrice(item.price) * item.quantity), 0);
    const gst = Math.round(subtotal * 0.18);
    const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 150;
    const total = subtotal + gst + shipping;

    return (
        <main className="cart-page">
            <section style={{ height: '40vh', backgroundImage: 'url("https://images.unsplash.com/photo-1596704017254-9b121068fb31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="container" style={{ color: '#fff' }}>
                        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', marginBottom: '15px' }}>YOUR SHOPPING <span style={{ color: 'var(--gold-color)' }}>BAG</span></h1>
                        <p style={{ letterSpacing: '4px', opacity: 0.8 }}>REFINE YOUR BEAUTY ROUTINE WITH OUR PREMIUM COLLECTION.</p>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0', background: '#fdfbf7' }}>
                <div className="container">
                    {cartItems.length === 0 ? (
                        <div className="reveal" style={{ textAlign: 'center', padding: '100px 20px', background: '#fff', border: '1px solid #eee', borderRadius: '15px' }}>
                            <i className="fa-solid fa-bag-shopping" style={{ fontSize: '4rem', color: '#ddd', marginBottom: '20px' }}></i>
                            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '10px' }}>Your Bag is Empty</h2>
                            <p style={{ color: '#666', marginBottom: '30px' }}>Explore our curated products to start your transformation.</p>
                            <Link to="/shop" className="offer-btn" style={{ padding: '15px 40px', textDecoration: 'none', display: 'inline-block' }}>CONTINUE SHOPPING</Link>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '50px' }}>
                            {/* Items List */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {cartItems.map((item) => (
                                    <div key={item.id} className="reveal" style={{ background: '#fff', border: '1px solid #eee', padding: '25px', borderRadius: '15px', display: 'grid', gridTemplateColumns: '100px 2fr 1fr 1fr auto', alignItems: 'center', gap: '25px' }}>
                                        <div style={{ width: '100px', height: '100px', borderRadius: '8px', overflow: 'hidden' }}>
                                            <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '0.7rem', color: 'var(--gold-color)', letterSpacing: '1px', marginBottom: '5px' }}>LUXURY PRODUCT</p>
                                            <h4 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 600 }}>{item.name}</h4>
                                        </div>
                                        <div style={{ fontWeight: 600 }}>₹ {item.price}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: '#f9f9f9', padding: '8px 15px', borderRadius: '25px' }}>
                                            <button onClick={() => updateQuantity(item.id, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#666' }}><i className="fa-solid fa-minus"></i></button>
                                            <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#666' }}><i className="fa-solid fa-plus"></i></button>
                                        </div>
                                        <div style={{ color: 'var(--gold-color)', fontWeight: 700 }}>₹ {(parsePrice(item.price) * item.quantity).toLocaleString()}</div>
                                        <button onClick={() => removeFromCart(item.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#ccc' }}><i className="fa-solid fa-xmark"></i></button>
                                    </div>
                                ))}
                            </div>

                            {/* Summary Card */}
                            <div className="reveal" style={{ background: '#fff', border: '1px solid rgba(197, 160, 89, 0.2)', padding: '40px', borderRadius: '15px', height: 'fit-content', position: 'sticky', top: '120px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', borderBottom: '1px solid #eee', paddingBottom: '20px', marginBottom: '30px' }}>Order Summary</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: '#666' }}>
                                    <span>Subtotal</span>
                                    <span>₹ {subtotal.toLocaleString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: '#666' }}>
                                    <span>GST (18%)</span>
                                    <span>₹ {gst.toLocaleString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: '#666' }}>
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? <span style={{ color: '#27ae60' }}>FREE</span> : `₹ ${shipping}`}</span>
                                </div>
                                <div style={{ borderTop: '1px solid #eee', margin: '25px 0', paddingTop: '25px', display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 700 }}>
                                    <span>Total</span>
                                    <span>₹ {total.toLocaleString()}</span>
                                </div>
                                <Link to="/payment" className="offer-btn" style={{ width: '100%', display: 'inline-block', textAlign: 'center', textDecoration: 'none', padding: '20px' }}>COMPLETE ORDER</Link>
                                <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.8rem', color: '#888' }}><i className="fa-solid fa-shield-halved" style={{ marginRight: '10px' }}></i> SECURE CHECKOUT GUARANTEED</p>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default CartPage;
