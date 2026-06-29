import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Ashok Shera is the defining voice of digital journalism in Rajasthan today. Fearless and factual.",
      author: "Senior Political Analyst",
      role: "Jaipur News Network"
    },
    {
      quote: "When The Khatak reports on a rural issue, the government listens. That's real impact.",
      author: "Ramesh Singh",
      role: "Social Activist"
    },
    {
      quote: "Uncompromising truth. They go where mainstream media refuses to step.",
      author: "Priya Sharma",
      role: "Independent Journalist"
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title text-center">Voices of the <span className="gold-accent">People</span></h2>
        
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              className="testimonial-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, borderColor: "rgba(212, 175, 55, 0.4)" }}
            >
              <Quote size={40} className="quote-icon gold-accent" />
              <p className="quote-text">"{item.quote}"</p>
              <div className="quote-author">
                <h4>{item.author}</h4>
                <span>{item.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
