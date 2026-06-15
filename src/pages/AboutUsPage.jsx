import React, { useEffect, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import AboutHero from '../components/about/AboutHero';
import Founders from '../components/about/Founders';
import StatsSection from '../components/about/StatsSection';
import StorySection from '../components/about/StorySection';
import AwardsGrid from '../components/about/AwardsGrid';
import ExperienceVideos from '../components/about/ExperienceVideos';
import OurInterior from '../components/about/OurInterior';

const AboutUsPage = () => {
    // Initialize scroll reveal animations for this page
    useScrollReveal();
    const [isFranchiseHovered, setIsFranchiseHovered] = useState(false);

    useEffect(() => {
        // Scroll to top on page mount
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="about-us-page">
            <AboutHero />
            <Founders />
            <StorySection />
            <StatsSection />
            <AwardsGrid />
            <OurInterior />
            <ExperienceVideos />
            
            {/* CTA Section */}
            <section className="cta-section text-center" style={{ padding: '40px 20px', backgroundColor: '#000', color: '#fff', marginTop: '30px' }}>
                <div className="container">
                    <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '30px', letterSpacing: '2px' }}>BE PART OF OUR SUCCESS</h2>
                    <p style={{ marginBottom: '40px', opacity: 0.8 }}>Explore franchise opportunities with Asia's most awarded premium salon chain.</p>
                    <a href="/franchise" className="btn btn-outline" 
                        onMouseEnter={() => setIsFranchiseHovered(true)}
                        onMouseLeave={() => setIsFranchiseHovered(false)}
                        style={{ 
                        borderRadius: '30px', 
                        borderWidth: '2px', 
                        padding: '15px 40px', 
                        borderColor: '#c5a059', 
                        color: isFranchiseHovered ? '#111' : '#c5a059' 
                    }}>KNOW ABOUT FRANCHISE</a>
                </div>
            </section>
        </main>
    );
};

export default AboutUsPage;
