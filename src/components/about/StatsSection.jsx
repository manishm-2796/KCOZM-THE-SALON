import React from 'react';

const StatsSection = () => {
    return (
        <section className="stats-section reveal" style={{ backgroundColor: '#000', padding: '40px 0', color: '#fff' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', textAlign: 'center' }}>
                <div className="stat-item">
                    <div className="stat-number" style={{ fontSize: '3.5rem', fontWeight: 700, color: '#c5a059', marginBottom: '10px' }}>23+</div>
                    <div className="stat-label" style={{ fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.8 }}>Years of Experience</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number" style={{ fontSize: '3.5rem', fontWeight: 700, color: '#c5a059', marginBottom: '10px' }}>15L+</div>
                    <div className="stat-label" style={{ fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.8 }}>Satisfied Clients</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number" style={{ fontSize: '3.5rem', fontWeight: 700, color: '#c5a059', marginBottom: '10px' }}>40+</div>
                    <div className="stat-label" style={{ fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.8 }}>Running Salons</div>
                </div>
                <div className="stat-item">
                    <div className="stat-number" style={{ fontSize: '3.5rem', fontWeight: 700, color: '#c5a059', marginBottom: '10px' }}>2000+</div>
                    <div className="stat-label" style={{ fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.8 }}>Trained Staff</div>
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
