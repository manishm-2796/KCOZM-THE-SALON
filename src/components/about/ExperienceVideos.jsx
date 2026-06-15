import React, { useState } from 'react';

const ExperienceVideos = () => {
    const [current, setCurrent] = useState(0);
    const videos = [
        {
            id: "dQw4w9WgXcQ", // Placeholder - Update with actual Kcozm IDs if available
            title: "Salon Tour: A Sanctuary of Elegance"
        },
        {
            id: "dQw4w9WgXcQ",
            title: "Mastery: The Art of Transformation"
        },
        {
            id: "dQw4w9WgXcQ",
            title: "Global Trends: Runway to Reality"
        }
    ];

    return (
        <section className="video-section section-container reveal" style={{ backgroundColor: '#050505', color: '#fff', padding: '40px 0' }}>
            <div className="container">
                <div className="text-center mb-50" style={{ marginBottom: '40px' }}>
                    <p className="pre-heading" style={{ color: '#c5a059' }}>STEP INTO LUXURY</p>
                    <h2 className="section-title" style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: '#fff' }}><span className="kcozm-highlight">KCOZM</span> EXPERIENCE</h2>
                    <div className="divider" style={{ width: '80px', height: '2px', backgroundColor: '#c5a059', margin: '20px auto' }}></div>
                </div>
                
                <div className="video-slider" style={{ position: 'relative', overflow: 'hidden', padding: '0 20px', maxWidth: '800px', margin: '0 auto' }}>
                    <div className="video-track" style={{ 
                        display: 'flex', 
                        transition: 'transform 0.5s ease', 
                        transform: `translateX(-${current * 100}%)` 
                    }}>
                        {videos.map((video, index) => (
                            <div key={index} className="video-slide" style={{ minWidth: '100%', padding: '0 10px' }}>
                                <div className="video-item" style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                                    <iframe 
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                                        src={`https://www.youtube.com/embed/${video.id}?controls=1&modestbranding=1&rel=0`} 
                                        allowFullScreen
                                        title={video.title}
                                    ></iframe>
                                </div>
                                <div className="video-caption text-center" style={{ marginTop: '20px', fontSize: '1.2rem', color: '#c5a059', fontFamily: 'var(--font-serif)' }}>
                                    {video.title}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="video-dots" style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '40px' }}>
                    {videos.map((_, index) => (
                        <div 
                            key={index}
                            onClick={() => setCurrent(index)}
                            style={{ 
                                width: '12px', 
                                height: '12px', 
                                borderRadius: '50%', 
                                border: '1px solid #c5a059',
                                backgroundColor: current === index ? '#c5a059' : 'transparent',
                                cursor: 'pointer'
                            }}
                        ></div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperienceVideos;
