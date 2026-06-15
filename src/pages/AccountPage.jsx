import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const AccountPage = () => {
    useScrollReveal();

    return (
        <main className="account-page">
            <section style={{ height: '40vh', backgroundImage: 'url("https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="container" style={{ color: '#fff' }}>
                        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', marginBottom: '15px' }}>MY <span style={{ color: 'var(--gold-color)' }}>DASHBOARD</span></h1>
                        <p style={{ letterSpacing: '4px', opacity: 0.8 }}>WELCOME TO YOUR EXCLUSIVE KCOZM HUB.</p>
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: '#0a0a0a' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '50px' }}>
                        {/* Sidebar */}
                        <aside className="reveal-left" style={{ background: '#111', border: '1px solid #222', borderRadius: '15px', padding: '30px', height: 'fit-content' }}>
                            <div style={{ textAlign: 'center', paddingBottom: '30px', borderBottom: '1px solid #222', marginBottom: '30px' }}>
                                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--gold-color)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <i className="fa-solid fa-user" style={{ fontSize: '2rem', color: '#000' }}></i>
                                </div>
                                <h3 style={{ color: '#fff', fontFamily: 'var(--font-serif)', margin: '0 0 5px 0' }}>GUEST USER</h3>
                                <p style={{ color: 'var(--gold-color)', fontSize: '0.8rem', fontWeight: 600 }}>ELITE MEMBER</p>
                            </div>
                            <nav>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ padding: '15px 20px', background: 'var(--gold-color)', color: '#000', borderRadius: '8px', cursor: 'pointer', marginBottom: '10px', fontWeight: 600 }}>PROFILE SETTINGS</li>
                                    <li style={{ padding: '15px 20px', color: '#aaa', borderRadius: '8px', cursor: 'pointer', marginBottom: '10px' }}>MY ORDERS</li>
                                    <li style={{ padding: '15px 20px', color: '#aaa', borderRadius: '8px', cursor: 'pointer', marginBottom: '10px' }}>APPOINTMENTS</li>
                                    <li style={{ padding: '15px 20px', color: '#aaa', borderRadius: '8px', cursor: 'pointer', marginBottom: '10px' }}>WISHLIST</li>
                                    <li style={{ padding: '15px 20px', color: '#ff4d4d', borderRadius: '8px', cursor: 'pointer' }}>LOGOUT</li>
                                </ul>
                            </nav>
                        </aside>

                        {/* Content */}
                        <div>
                            <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px', marginBottom: '40px' }}>
                                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '15px', padding: '30px', textAlign: 'center' }}>
                                    <p style={{ color: 'var(--gold-color)', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: 600 }}>TOTAL SPENT</p>
                                    <h4 style={{ fontSize: '2rem', color: '#fff' }}>₹ 18,500</h4>
                                </div>
                                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '15px', padding: '30px', textAlign: 'center' }}>
                                    <p style={{ color: 'var(--gold-color)', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: 600 }}>SERVICES</p>
                                    <h4 style={{ fontSize: '2rem', color: '#fff' }}>04</h4>
                                </div>
                                <div style={{ background: '#111', border: '1px solid #222', borderRadius: '15px', padding: '30px', textAlign: 'center' }}>
                                    <p style={{ color: 'var(--gold-color)', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: 600 }}>WISHLIST</p>
                                    <h4 style={{ fontSize: '2rem', color: '#fff' }}>12</h4>
                                </div>
                            </div>

                            <div className="reveal" style={{ background: '#111', border: '1px solid #222', borderRadius: '15px', padding: '50px' }}>
                                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: '#fff', marginBottom: '30px' }}>PERSONAL <span style={{ color: 'var(--gold-color)' }}>DETAILS</span></h2>
                                <form className="luxury-form">
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
                                        <div className="form-group">
                                            <label style={{ color: '#888', fontSize: '0.75rem', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>FULL NAME</label>
                                            <input type="text" defaultValue="GUEST USER" style={{ width: '100%', padding: '15px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} />
                                        </div>
                                        <div className="form-group">
                                            <label style={{ color: '#888', fontSize: '0.75rem', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>EMAIL</label>
                                            <input type="email" defaultValue="guest@kcozm.in" style={{ width: '100%', padding: '15px', background: '#0a0a0a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} />
                                        </div>
                                    </div>
                                    <button type="submit" className="offer-btn" style={{ padding: '15px 40px' }}>SAVE CHANGES</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AccountPage;
