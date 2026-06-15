import React from 'react';

const AwardsGrid = () => {
    const awards = [
        {
            title: "Best Premium Salon",
            organization: "Asia Beauty Awards 2023",
            icon: "fa-trophy",
            img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"
        },
        {
            title: "Luxury Salon of the Year",
            organization: "Indian Salon Awards 2024",
            icon: "fa-crown",
            img: "https://images.unsplash.com/photo-1563291074-2bf8677ac0e5?auto=format&fit=crop&w=600&q=80"
        },
        {
            title: "Excellence in Styling",
            organization: "Global Style Summit 2022",
            icon: "fa-medal",
            img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600&q=80"
        },
        {
            title: "Innovative Aesthetics",
            organization: "Dermatology & Beauty 2023",
            icon: "fa-award",
            img: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80"
        }
    ];

    return (
        <section className="awards-section section-container reveal" style={{ backgroundColor: '#fff', color: '#111', padding: '50px 0' }}>
            <div className="container">
                <div className="text-center mb-50" style={{ marginBottom: '60px' }}>
                    <p className="pre-heading" style={{ color: '#c5a059' }}>RECOGNITION OF EXCELLENCE</p>
                    <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: '#111' }}>OUR AWARDS</h2>
                    <div className="divider" style={{ width: '80px', height: '2px', backgroundColor: '#c5a059', margin: '20px auto' }}></div>
                </div>
                <div className="awards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                    {awards.map((award, index) => (
                        <div key={index} className="award-card" style={{ 
                            background: '#ffffff', 
                            border: '1px solid rgba(197, 160, 89, 0.2)', 
                            textAlign: 'center', 
                            transition: 'all 0.4s ease', 
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)', 
                            overflow: 'hidden', 
                            borderRadius: '4px' 
                        }}>
                            <img src={award.img} alt={award.title} style={{ width: '100%', height: '200px', objectFit: 'cover', borderBottom: '2px solid #c5a059', display: 'block' }} />
                            <div style={{ padding: '30px 20px' }}>
                                <i className={`fa-solid ${award.icon}`} style={{ color: '#c5a059', fontSize: '2rem', marginBottom: '15px' }}></i>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#111', marginBottom: '10px' }}>{award.title}</h3>
                                <p style={{ color: '#666', fontSize: '0.85rem', letterSpacing: '1px', textTransform: 'uppercase' }}>{award.organization}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AwardsGrid;
