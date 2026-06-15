import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';

const PaymentPage = () => {
    useScrollReveal();
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [activeTab, setActiveTab] = useState('cards');

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('KCOZM_cart')) || [];
        if (savedCart.length === 0) navigate('/cart');
        setCart(savedCart);
    }, [navigate]);

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const gst = Math.round(subtotal * 0.18);
    const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 150;
    const total = subtotal + gst + shipping;

    const handlePayment = (e) => {
        e.preventDefault();
        alert('PAYMENT SUCCESSFUL! THANK YOU FOR CHOOSING KCOZM.');
        localStorage.removeItem('KCOZM_cart');
        navigate('/');
    };

    return (
        <main className="payment-page">
            <section style={{ height: '30vh', background: '#0a0a0a', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(rgba(0,0,0,0.5), #0a0a0a)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="container" style={{ color: '#fff' }}>
                        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', marginBottom: '10px' }}>SECURE <span style={{ color: 'var(--gold-color)' }}>CHECKOUT</span></h1>
                        <p style={{ letterSpacing: '4px', opacity: 0.8 }}>COMPLETING YOUR LUXURY BEAUTY JOURNEY.</p>
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: '#fdfbf7' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '50px' }}>
                        {/* Form Side */}
                        <div className="reveal" style={{ background: '#fff', padding: '50px', borderRadius: '15px', border: '1px solid #eee', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', borderBottom: '1px solid #eee', paddingBottom: '20px', marginBottom: '30px' }}>Payment Details</h3>
                            
                            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', borderBottom: '1px solid #f0f0f0', paddingBottom: '15px' }}>
                                <button onClick={() => setActiveTab('cards')} style={{ padding: '10px 25px', cursor: 'pointer', border: 'none', background: activeTab === 'cards' ? '#f9f9f9' : 'none', color: activeTab === 'cards' ? '#111' : '#aaa', fontWeight: 600, borderBottom: activeTab === 'cards' ? '2px solid var(--gold-color)' : 'none' }}><i className="fa-regular fa-credit-card" style={{ marginRight: '10px' }}></i> CARD</button>
                                <button onClick={() => setActiveTab('upi')} style={{ padding: '10px 25px', cursor: 'pointer', border: 'none', background: activeTab === 'upi' ? '#f9f9f9' : 'none', color: activeTab === 'upi' ? '#111' : '#aaa', fontWeight: 600, borderBottom: activeTab === 'upi' ? '2px solid var(--gold-color)' : 'none' }}><i className="fa-solid fa-mobile-screen" style={{ marginRight: '10px' }}></i> UPI</button>
                                <button onClick={() => setActiveTab('qr')} style={{ padding: '10px 25px', cursor: 'pointer', border: 'none', background: activeTab === 'qr' ? '#f9f9f9' : 'none', color: activeTab === 'qr' ? '#111' : '#aaa', fontWeight: 600, borderBottom: activeTab === 'qr' ? '2px solid var(--gold-color)' : 'none' }}><i className="fa-solid fa-qrcode" style={{ marginRight: '10px' }}></i> QR SCAN</button>
                            </div>

                            {activeTab === 'cards' && (
                                <form onSubmit={handlePayment}>
                                    <div style={{ display: 'flex', gap: '15px', marginBottom: '25px' }}>
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" style={{ height: '25px', opacity: 0.6 }} />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" style={{ height: '25px', opacity: 0.6 }} />
                                    </div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '10px', letterSpacing: '1px' }}>CARDHOLDER NAME</label>
                                        <input type="text" placeholder="GUEST USER" required style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                                    </div>
                                    <div style={{ marginBottom: '20px' }}>
                                        <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '10px', letterSpacing: '1px' }}>CARD NUMBER</label>
                                        <input type="text" placeholder="XXXX XXXX XXXX XXXX" required style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '10px', letterSpacing: '1px' }}>EXPIRATION</label>
                                            <input type="text" placeholder="MM/YY" required style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '10px', letterSpacing: '1px' }}>CVC</label>
                                            <input type="password" placeholder="***" required style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                                        </div>
                                    </div>
                                    <button type="submit" className="offer-btn" style={{ width: '100%', padding: '20px', fontSize: '1rem' }}>PAY ₹ {total.toLocaleString()}</button>
                                </form>
                            )}

                            {activeTab === 'upi' && (
                                <form onSubmit={handlePayment}>
                                    <div style={{ display: 'flex', gap: '15px', marginBottom: '30px' }}>
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1280px-UPI-Logo-vector.svg.png" style={{ height: '25px', opacity: 0.8 }} />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/1024px-Google_Pay_Logo.svg.png" style={{ height: '25px', opacity: 0.8 }} />
                                    </div>
                                    <div style={{ marginBottom: '30px' }}>
                                        <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '10px', letterSpacing: '1px' }}>UPI ID</label>
                                        <input type="text" placeholder="example@upi, example@oksbi" required style={{ width: '100%', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }} />
                                        <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '10px' }}>Wait for the notification on your phone after clicking Pay Now.</p>
                                    </div>
                                    <button type="submit" className="offer-btn" style={{ width: '100%', padding: '20px', fontSize: '1rem' }}>PAY ₹ {total.toLocaleString()}</button>
                                </form>
                            )}

                            {activeTab === 'qr' && (
                                <div style={{ textAlign: 'center', background: '#f9f9f9', padding: '40px', borderRadius: '15px', border: '1px dashed #ccc' }}>
                                    <h4 style={{ marginBottom: '20px' }}>SCAN TO PAY</h4>
                                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=kcozm@upi&pn=KCOZM%20Salon&am=${total}`} alt="QR Code" style={{ width: '250px', background: '#fff', padding: '15px', borderRadius: '8px', marginBottom: '20px' }} />
                                    <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '30px' }}>Scan using any UPI app (GPay, PhonePe, Paytm, etc.).</p>
                                    <button onClick={handlePayment} className="offer-btn" style={{ width: '100%', padding: '15px' }}>I HAVE COMPLETED PAYMENT</button>
                                </div>
                            )}
                        </div>

                        {/* Summary Side */}
                        <div className="reveal" style={{ background: '#fff', border: '1px solid rgba(197, 160, 89, 0.2)', padding: '40px', borderRadius: '15px', height: 'fit-content', position: 'sticky', top: '120px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '25px', color: '#111' }}>Order Finalization</h3>
                            {cart.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#666', marginBottom: '10px' }}>
                                    <span style={{ maxWidth: '70%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.quantity}x {item.name}</span>
                                    <span>₹ {(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                            <div style={{ borderTop: '1px dashed #eee', margin: '20px 0', paddingTop: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#666' }}>
                                    <span>Subtotal</span>
                                    <span>₹ {subtotal.toLocaleString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#666' }}>
                                    <span>GST (18%)</span>
                                    <span>₹ {gst.toLocaleString()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#666' }}>
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? <span style={{ color: '#27ae60' }}>FREE</span> : `₹ ${shipping}`}</span>
                                </div>
                            </div>
                            <div style={{ borderTop: '1px solid #111', margin: '20px 0', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: 700 }}>
                                <span>Total Due</span>
                                <span>₹ {total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PaymentPage;
