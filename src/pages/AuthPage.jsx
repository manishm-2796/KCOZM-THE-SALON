import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';

const AuthPage = () => {
    useScrollReveal();
    const [isLogin, setIsLogin] = useState(true);

    return (
        <main className="auth-page">
            <section style={{ height: '40vh', backgroundImage: 'url("https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1920&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="container" style={{ color: '#fff' }}>
                        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', marginBottom: '15px' }}>MY <span style={{ color: 'var(--gold-color)' }}>ACCOUNT</span></h1>
                        <p style={{ letterSpacing: '4px', opacity: 0.8 }}>ACCESS YOUR EXCLUSIVE BEAUTY PROFILE.</p>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0', background: '#0a0a0a' }}>
                <div className="container">
                    <div className="reveal" style={{ maxWidth: '450px', margin: '0 auto', background: '#111', border: '1px solid #222', borderRadius: '15px', padding: '50px' }}>
                        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                            <h2 style={{ fontFamily: 'var(--font-serif)', color: '#fff', fontSize: '2rem', marginBottom: '10px' }}>{isLogin ? 'SIGN IN' : 'SIGN UP'}</h2>
                            <p style={{ color: '#888', fontSize: '0.85rem' }}>Experience the transformation journey with KCOZM.</p>
                        </div>

                        <form className="luxury-form">
                            {!isLogin && (
                                <div style={{ marginBottom: '25px' }}>
                                    <label style={{ color: '#aaa', fontSize: '0.75rem', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>FULL NAME</label>
                                    <input type="text" placeholder="YOUR NAME" style={{ width: '100%', padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} />
                                </div>
                            )}
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ color: '#aaa', fontSize: '0.75rem', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>EMAIL ADDRESS</label>
                                <input type="email" placeholder="YOUR EMAIL" style={{ width: '100%', padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} />
                            </div>
                            <div style={{ marginBottom: '25px' }}>
                                <label style={{ color: '#aaa', fontSize: '0.75rem', letterSpacing: '2px', display: 'block', marginBottom: '10px' }}>PASSWORD</label>
                                <input type="password" placeholder="YOUR PASSWORD" style={{ width: '100%', padding: '15px', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} />
                            </div>
                            
                            {isLogin && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                                    <label style={{ color: '#888', fontSize: '0.8rem' }}><input type="checkbox" /> Remember Me</label>
                                    <Link to="/forgot-password" style={{ color: 'var(--gold-color)', fontSize: '0.8rem', textDecoration: 'none' }}>Forgot Password?</Link>
                                </div>
                            )}

                            <button type="submit" className="offer-btn" style={{ width: '100%', padding: '18px', fontSize: '0.9rem' }}>{isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}</button>

                            <div style={{ textAlign: 'center', marginTop: '30px', color: '#888', fontSize: '0.85rem' }}>
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                                <span onClick={() => setIsLogin(!isLogin)} style={{ color: 'var(--gold-color)', fontWeight: 600, cursor: 'pointer' }}>{isLogin ? 'CREATE ACCOUNT' : 'SIGN IN'}</span>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default AuthPage;
