import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Target, Eye, Compass } from 'lucide-react';
import './TheKhatakSection.css';

const TheKhatakSection = () => {
  const cards = [
    {
      title: "Mission",
      icon: <Target size={30} />,
      content: "To establish a fearless platform that speaks for the common citizen and holds power accountable."
    },
    {
      title: "Vision",
      icon: <Eye size={30} />,
      content: "Becoming the most trusted and impactful digital media network in India."
    },
    {
      title: "Coverage",
      icon: <Globe size={30} />,
      content: "Politics, Rajasthan, Crime, National, Investigation, Public Issues, Special Reports."
    },
    {
      title: "Impact",
      icon: <Compass size={30} />,
      content: "Creating real-world change through relentless on-ground investigative journalism."
    }
  ];

  return (
    <section className="khatak-section">
      <div className="container">
        <div className="khatak-header text-center">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The <span className="red-accent">Khatak</span>
          </motion.h2>
          <motion.p 
            className="khatak-desc"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            A digital revolution in news media. Authentic, uncompromising, and dedicated to the truth.
          </motion.p>
        </div>

        <div className="khatak-grid">
          {cards.map((card, index) => (
            <motion.div 
              key={index} 
              className="khatak-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="card-icon gold-accent">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheKhatakSection;
