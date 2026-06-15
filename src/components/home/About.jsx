import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {

    return (
        <section id="about" className="about-new reveal">
            <div className="container">
                <div className="about-new-grid">
                    {/* Image Wrapper with Offset Background */}
                    <div className="about-new-image-wrapper reveal-left">
                        <div className="about-new-image-bg"></div>
                        <img src="/aboutus.jpeg" alt="Kcozm Salon Entrance" className="about-new-img" />
                    </div>

                    {/* Content Area */}
                    <div className="about-new-content reveal-right">
                        <p className="about-new-pre">About Us</p>
                        <h2 className="about-new-title">Explore The Realm <br />Of Beauty</h2>
                        <p className="about-new-text">
                            <span className="kcozm-highlight">KCOZM</span> Salon is one of the most powerful and growing
                            salon chain brand in Nagpur, Maharashtra, that
                            has given the hairstyling industry a new horizon. Emerging as the successful single salon chain in
                            the country.
                        </p>
                        <Link to="/about" className="btn-discover">VIEW MORE</Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
