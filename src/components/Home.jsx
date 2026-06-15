import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import Hero from './home/Hero';
import About from './home/About';
import Philosophy from './home/Philosophy';
import Services from './home/Services';
import WhyGrowing from './home/WhyGrowing';
import FranchiseSection from './home/FranchiseSection';
import ProductsSlider from './home/ProductsSlider';
import ExclusiveOffer from './home/ExclusiveOffer';
import BookingForm from './home/BookingForm';
import InstagramFeed from './home/InstagramFeed';
import ClientVideos from './home/ClientVideos';
import Testimonials from './home/Testimonials';
import ExperienceBadges from './home/ExperienceBadges';
import BrandMarquee from './home/BrandMarquee';

const Home = () => {
    // Initialize scroll reveal animations for this page
    useScrollReveal();

    return (
        <main>
            <Hero />
            <About />
            <Philosophy />
            <Services />
            <WhyGrowing />
            <FranchiseSection />
            <ProductsSlider />
            <ExclusiveOffer />
            <BookingForm />
            <InstagramFeed />
            <ClientVideos />
            <Testimonials />
            <ExperienceBadges />
            <BrandMarquee />
        </main>
    );
};

export default Home;
