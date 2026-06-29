import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './FeaturedInvestigations.css';

const FeaturedInvestigations = () => {
  const stories = [
    {
      category: "Investigation",
      headline: "The Silent Drought: Water Mafia in Rural Rajasthan",
      image: "https://picsum.photos/seed/inv1/800/500",
      delay: 0.1
    },
    {
      category: "Politics",
      headline: "Inside the Assembly: Power Shifts and Promises",
      image: "https://picsum.photos/seed/inv2/800/500",
      delay: 0.2
    },
    {
      category: "Crime",
      headline: "Uncovering the Sand Mining Syndicate",
      image: "https://picsum.photos/seed/inv3/800/500",
      delay: 0.3
    },
    {
      category: "Public Issues",
      headline: "Healthcare Crisis in Border Villages",
      image: "https://picsum.photos/seed/inv4/800/500",
      delay: 0.4
    }
  ];

  return (
    <section id="investigations" className="featured-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured <span className="red-accent">Investigations</span></h2>
          <a href="#" className="view-all gold-accent">View All <ArrowRight size={16} /></a>
        </div>

        <div className="magazine-grid">
          {stories.map((story, index) => (
            <motion.div 
              key={index}
              className={`magazine-card ${index === 0 ? 'large-card' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: story.delay }}
            >
              <div className="card-image-wrapper">
                <img src={story.image} alt={story.headline} className="card-image" />
                <div className="card-overlay"></div>
                <div className="card-category">{story.category}</div>
              </div>
              <div className="card-content">
                <h3 className="card-headline">{story.headline}</h3>
                <a href="#" className="read-story">Read Story <ArrowRight size={16} /></a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedInvestigations;
