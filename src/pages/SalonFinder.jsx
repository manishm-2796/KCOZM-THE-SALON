import React, { useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const salons = [
    {
        name: 'KCOZM the SALON - Nagpur (Dharampeth)',
        address: 'Dharampeth Main Road, Dharampeth, Nagpur, Maharashtra 440010',
        phone: '+91 98885 14006',
        hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        directionsUrl: 'https://www.google.com/maps/place/Koz\'m+The+Salon+%7C+Top+Beauty+%26+Unisex+Salon+in+Nagpur+for+Hair+Styling+%26+Bridal+Makeup/@21.095689,79.074558,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd4bfda47243947:0x5bd1519dde23b31!8m2!3d21.095689!4d79.0771329!16s%2Fg%2F11t2zzygk8',
        mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.4231652390918!2d79.0771329!3d21.095689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bfda47243947%3A0x5bd1519dde23b31!2sKoz\'m%20The%20Salon%20%7C%20Top%20Beauty%20%26%20Unisex%20Salon+in+Nagpur+for+Hair+Styling+%26+Bridal+Makeup!5e0!3m2!1sen!2sin!4v1774077373944!5m2!1sen!2sin',
    },
    {
        name: 'KCOZM the SALON - Nagpur (Somalwada)',
        address: '196, Jaidurga Housing Society 2, Somalwada Road, near UCO Bank, Manish Nagar, Nagpur, Maharashtra 440015',
        phone: '+91 120 2233 4455',
        hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
        image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        directionsUrl: 'https://www.google.com/maps/place/Koz\'m+The+Salon+%7C+Top+Beauty+%26+Unisex+Salon+in+Nagpur+for+Hair+Styling+%26+Bridal+Makeup/@21.095689,79.074558,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd4bfda47243947:0x5bd1519dde23b31!8m2!3d21.095689!4d79.0771329!16s%2Fg%2F11t2zzygk8',
        mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.4231657260675!2d79.07455797525843!3d21.09568898057045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bfda47243947%3A0x5bd1519dde23b31!2sKoz\'m%20The%20Salon%20%7C%20Top%20Beauty%20%26%20Unisex%20Salon%20in%20Nagpur%20for%20Hair%20Styling%20%26%20Bridal%20Makeup!5e0!3m2!1sen!2sin!4v1774077818224!5m2!1sen!2sin',
    },
];

const SalonFinder = () => {
    useScrollReveal();

    useEffect(() => {
        // Scroll reveal for salon cards
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <main className="salon-finder-page">
            {/* Hero Section */}
            <section className="salon-finder-hero">
                <div className="container">
                    <h1>LOCATE OUR SALONS</h1>
                    <p>
                        Experience luxury at your nearest{' '}
                        <span className="kcozm-highlight">KCOZM</span> destination.
                    </p>
                </div>
            </section>

            {/* Salon Locations */}
            <section className="salon-locations">
                <div className="container">
                    <div className="salon-grid">
                        {salons.map((salon, index) => (
                            <div className="salon-card reveal" key={index}>
                                <div className="salon-card-image">
                                    <img src={salon.image} alt={salon.name} />
                                </div>
                                <div className="salon-card-content">
                                    <h2>
                                        <span className="kcozm-highlight">KCOZM</span> the SALON -{' '}
                                        {salon.name.split(' - ')[1]}
                                    </h2>
                                    <div className="salon-details">
                                        <p>
                                            <i className="fa-solid fa-location-dot"></i>{' '}
                                            {salon.address}
                                        </p>
                                        <p>
                                            <i className="fa-solid fa-phone"></i> +91 9156212906
                                        </p>
                                        <p>
                                            <i className="fa-solid fa-clock"></i> {salon.hours}
                                        </p>
                                    </div>
                                    <a
                                        href={salon.directionsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-directions"
                                    >
                                        GET DIRECTIONS
                                    </a>
                                    <div className="map-container">
                                        <iframe
                                            src={salon.mapEmbed}
                                            allowFullScreen=""
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            title={`Map - ${salon.name}`}
                                        ></iframe>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default SalonFinder;
