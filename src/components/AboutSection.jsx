import React from 'react';
import { motion } from 'framer-motion';
import './AboutSection.css';

const AboutSection = () => {
  const timelineData = [
    { year: "2017", title: "Started digital journalism", desc: "Began the journey of bringing ground truth to digital platforms." },
    { year: "Growing Years", title: "Building Trust", desc: "Relentless ground reporting and uncovering local realities." },
    { year: "Launch", title: "The Khatak", desc: "Founded The Khatak to amplify the voice of Rajasthan." },
    { year: "Milestone", title: "Millions of Followers", desc: "A massive digital family built on truth and integrity." },
    { year: "Present", title: "Leading Rajasthan Digital Media", desc: "Setting benchmarks in digital investigative journalism." }
  ];

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <motion.h2 
              className="section-title"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={textVariants}
            >
              The <span className="gold-accent">Journey</span>
            </motion.h2>
            <motion.p 
              className="about-lead"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={textVariants}
            >
              Ashok Shera represents a new era of journalism in Rajasthan—where the news is raw, unfiltered, and deeply connected to the roots.
            </motion.p>
            <motion.p 
              className="about-text"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={textVariants}
            >
              With a relentless mission to uncover the truth, Ashok has spent years bringing the voices of the unheard to the forefront. From exposing corruption to highlighting public issues, the journalism mission is simple: <strong>Public Service above all.</strong>
            </motion.p>
            <motion.div 
              className="achievements glass-panel"
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={textVariants}
            >
              <h3>Journalism Mission</h3>
              <p>To provide fearless, unbiased, and impactful journalism that holds power accountable and serves the public interest.</p>
            </motion.div>
          </div>
          
          <div className="about-timeline">
            <motion.h3 
              className="timeline-title"
              initial={{ opacity: 0, x: -30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.6 }}
            >
              Timeline
            </motion.h3>
            <div className="timeline-container">
              {timelineData.map((item, index) => (
                <motion.div 
                  key={index} 
                  className="timeline-item"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="timeline-year gold-accent">{item.year}</div>
                  <div className="timeline-info">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
