// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useInquiry } from '../../context/InquiryContext';

import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// const Hero = () => {
//     const { openInquiry } = useInquiry();
//     const [currentSlide, setCurrentSlide] = useState(0);

//     const slides = [
//         {
//             bg: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//             preTitle: "WELCOME TO KCOZM",
//             title: <>Experience <br /><span className="highlight">Redefined</span></>,
//             subtitle: "Experience the real luxury. Luxury is beyond interiors. Our stylist team should have the real luxury.",
//             btns: [
//                 <Link to="/services" className="btn btn-primary" key="1">Discover Services</Link>,
//                 <button onClick={() => openInquiry('Booking')} className="btn btn-outline" key="2">Book Now</button>
//             ]
//         },
//         {
//             bg: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//             preTitle: "BRIDAL ELEGANCE",
//             title: <>Bridal <br /><span className="highlight">Elegance</span></>,
//             subtitle: "Bespoke bridal packages for the most beautiful version of you.",
//             btns: [
//                 <Link to="/services#makeup" className="btn btn-primary" key="1">View Packages</Link>
//             ]
//         },
//         {
//             bg: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//             preTitle: "ADVANCED CARE",
//             title: <>Advanced <br /><span className="highlight">Skin Care</span></>,
//             subtitle: "State-of-the-art skin and aesthetics treatments for a youthful glow.",
//             btns: [
//                 <Link to="/services#skin" className="btn btn-primary" key="1">Learn More</Link>
//             ]
//         },
//         {
//             bg: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//             preTitle: "HAIR COUTURE",
//             title: <>Designer <br /><span className="highlight">Hair Studio</span></>,
//             subtitle: "Precision cutting and bespoke coloring by our senior stylists.",
//             btns: [
//                 <Link to="/services#hair" className="btn btn-primary" key="1">Book Stylist</Link>
//             ]
//         },
//         {
//             bg: "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
//             preTitle: "ZEN AESTHETICS",
//             title: <>Inner Peace <br /><span className="highlight">Outer Glow</span></>,
//             subtitle: "A sanctuary for your soul. Experience tranquil beauty treatments.",
//             btns: [
//                 <Link to="/services" className="btn btn-primary" key="1">Visit Sanctuary</Link>
//             ]
//         }
//     ];

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrentSlide((prev) => (prev + 1) % slides.length);
//         }, 5000);
//         return () => clearInterval(interval);
//     }, [slides.length]);

//     const handlePreTitle = (preTitle) => {
//         if (preTitle.includes('KCOZM')) {
//             return <>WELCOME TO <span className="kcozm-highlight">KCOZM</span></>;
//         }
//         return preTitle;
//     };

//     return (
//         <section id="home" className="hero">
//             <div className="hero-slider">
//                 {slides.map((slide, index) => (
//                     <div key={index} className={`slide ${index === currentSlide ? 'active' : ''}`}>
//                         <div className="slide-bg" style={{ backgroundImage: `url('${slide.bg}')` }}></div>
//                         <div className="hero-overlay"></div>
//                         <div className="hero-content">
//                             <p className="hero-pre-title">{handlePreTitle(slide.preTitle)}</p>
//                             <h1 className="hero-title">{slide.title}</h1>
//                             <p className="hero-subtitle">{slide.subtitle}</p>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* Slider Navigation Dots */}
//             <div className="slider-dots">
//                 {slides.map((_, index) => (
//                     <span 
//                         key={index} 
//                         className={`dot ${index === currentSlide ? 'active' : ''}`}
//                         onClick={() => setCurrentSlide(index)}
//                     ></span>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default Hero;


const Hero = () => {
    const { openInquiry } = useInquiry();

    const [slides,setSlides] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get('https://kcozmsalon.com/kcozm/index.php/Kcozm_Api/list_home_banners')
            .then((response) => {
                setSlides(response.data);
                setLoading(false);

            })
            .catch((error) => {
                console.error('Error fetching slides:', error);
                setLoading(false);
            });


    },
[]);

// Auto slide change
useEffect(() => {
    if(slides.length === 0)
        return;

    const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    },5000);

    return() => clearInterval(interval);

},[slides]);

const handlePreTitle = (preTitle) => {
    if(preTitle?.includes('KCOZM')){
        return(
            <>
                Welcome To <span className="kcozm-highlight">KCOZM</span>
            </>
        );
        return preTitle;
    };
    if(loading){
        return(
            <section className="hero">
                <h2> Loading...</h2>
            </section>
        );
    }
    return(
        <section id="home" className="hero">
            <div className="hero-slider">
                {slides.map((slide,index) => (
                    <div key={slide.id || index}
                        className={`slide ${
                            index === currentSlide ? 'active' : ''
                        }`}
            >
            <div className="slide-bg"
                 style={{
                    backgroundImage: `url('${slide.image_url}')`,
                 }}>
            </div>
            <div className="hero-overlay"></div>

            <div className="hero-content">
                <p className="hero-pre-title">
                    {handlePreTitle(slide.pre_title)}
                </p>

            <h1 className="hero-title">
                {slide.title}
            </h1>

            <p className="hero-subtitle">
                {slide.subtitle}
            </p>

        <div className="hero-buttons">
            <Link to={slide.button_link}
                className="btn btn-primary"
                >
                    {slide.button_text}
            </Link>
            <button onClick={() =>
                openInquiry('Booking')
            }
            className="btn btn-outline">
                Book Now

            </button>
            
                
            </div>
        </div>
        </div>

                ))}

    </div>

    {/* Navigation dots */}
    <div className="slider-dots">
        {slides.map((_,index) => (
            <span key={index}
            className={`dot ${
                index === currentSlide ? 'active' : ''
            }`}
            onClick={() => setCurrentSlide(index)}>

            </span>
        ))}
    </div>
        </section>
    );
};
};
export default Hero;