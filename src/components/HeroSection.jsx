import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, User } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from './MagneticButton';
import './HeroSection.css';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const bgRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  return (
    <section className="hero-section" ref={sectionRef}>
      <div className="hero-video-bg" ref={bgRef}>
        {/* Placeholder for cinematic newsroom video */}
        <div className="video-placeholder"></div>
        <div className="hero-overlay"></div>
        <div className="spotlight"></div>
      </div>

      <div className="hero-content">
        <motion.h1 
          className="hero-headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Voice of Rajasthan. <br />
          <span className="yellow-accent">Truth Without Fear.</span>
        </motion.h1>
        
        <motion.p 
          className="hero-subheading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Founder & Editor-in-Chief of The Khatak | Investigative Journalist | Public Voice | Digital Media Entrepreneur
        </motion.p>

        <motion.div 
          className="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <MagneticButton href="#latest" className="btn btn-primary">
            <Play size={20} className="icon" />
            Watch Latest Report
          </MagneticButton>
          <MagneticButton href="#investigations" className="btn btn-secondary glass-panel">
            Explore Stories
            <ArrowRight size={20} className="icon-right" />
          </MagneticButton>
          <MagneticButton href="#about" className="btn btn-tertiary">
            <User size={20} className="icon" />
            About Ashok Shera
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
