import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const OrdersPage = () => {
    useScrollReveal();

    const orders = [
        {
            id: "#KCM-92842",
            date: "OCT 12, 2024",
            total: "₹ 8,450",
            status: "DELIVERED",
            items: "Advanced Ceramide Capsules, Gold Infused Serum"
        },
        {
            id: "#KCM-91023",
            date: "SEP 28, 2024",
            total: "₹ 4,200",
            status: "DELIVERED",
            items: "Royal Hair Rejuvenation Kit"
        }
    ];

    return (
        <main className="orders-page">
            <section style={{ height: '30vh', background: '#0a0a0a', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(rgba(0,0,0,0.5), #0a0a0a)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="container" style={{ color: '#fff' }}>
                        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', marginBottom: '10px' }}>MY <span style={{ color: 'var(--gold-color)' }}>ORDERS</span></h1>
                        <p style={{ letterSpacing: '4px', opacity: 0.8 }}>TRACK YOUR LUXURY INVESTMENTS.</p>
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: '#fdfbf7' }}>
                <div className="container">
                    <div className="reveal" style={{ background: '#fff', padding: '40px', borderRadius: '15px', border: '1px solid #eee' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr 1fr 1fr', gap: '20px', paddingBottom: '20px', borderBottom: '2px solid #f9f9f9', marginBottom: '20px', fontWeight: 700, letterSpacing: '1px', fontSize: '0.8rem', color: '#888' }}>
                            <span>ORDER ID</span>
                            <span>DATE</span>
                            <span>ITEMS</span>
                            <span>TOTAL</span>
                            <span>STATUS</span>
                        </div>

                        {orders.map((order, i) => (
                            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 2fr 1fr 1fr', gap: '20px', padding: '25px 0', borderBottom: '1px solid #f9f9f9', alignItems: 'center', fontSize: '0.95rem' }}>
                                <span style={{ fontWeight: 600 }}>{order.id}</span>
                                <span style={{ color: '#888' }}>{order.date}</span>
                                <span style={{ color: '#555' }}>{order.items}</span>
                                <span style={{ fontWeight: 600 }}>{order.total}</span>
                                <span>
                                    <span style={{ background: '#e6f4ea', color: '#1e7e34', padding: '5px 15px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700 }}>{order.status}</span>
                                </span>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '50px', textAlign: 'center' }}>
                        <p style={{ color: '#888', marginBottom: '20px' }}>Looking for something else?</p>
                        <Link to="/shop" className="offer-btn" style={{ padding: '15px 40px', display: 'inline-block', textDecoration: 'none' }}>CONTINUE SHOPPING</Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default OrdersPage;
