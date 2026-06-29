import React from 'react';
import SEO from '../components/SEO';
import CustomCursor from '../components/CustomCursor';
import LiveNewsTicker from '../components/LiveNewsTicker';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import TheKhatakSection from '../components/TheKhatakSection';
import StatsSection from '../components/StatsSection';
import Testimonials from '../components/Testimonials';
import FeaturedInvestigations from '../components/FeaturedInvestigations';
import LatestVideos from '../components/LatestVideos';
import MediaGallery from '../components/MediaGallery';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="home-container">
      <CustomCursor />
      <SEO 
        title="The Khatak - Ashok Shera | Voice of Rajasthan"
        description="Official digital identity of Ashok Shera, premium investigative journalist. Voice of Rajasthan. Truth Without Fear."
      />
      <LiveNewsTicker />
      <HeroSection />
      <AboutSection />
      <TheKhatakSection />
      <StatsSection />
      <Testimonials />
      <FeaturedInvestigations />
      <LatestVideos />
      <MediaGallery />
      <Footer />
    </div>
  );
};

export default Home;
