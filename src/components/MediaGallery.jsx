import React from 'react';
import { motion } from 'framer-motion';
import './MediaGallery.css';

const MediaGallery = () => {
  const images = [
    "https://picsum.photos/seed/gallery1/800/800",
    "https://picsum.photos/seed/gallery2/800/600",
    "https://picsum.photos/seed/gallery3/600/800",
    "https://picsum.photos/seed/gallery4/800/800",
    "https://picsum.photos/seed/gallery5/1024/768",
    "https://picsum.photos/seed/gallery6/800/1000"
  ];

  return (
    <section className="media-gallery-section">
      <div className="container">
        <h2 className="section-title">Behind the <span className="red-accent">Lens</span></h2>
        
        <div className="masonry-grid">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              className={`masonry-item item-${index}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="gallery-image-wrapper">
                <img src={img} alt={`Gallery ${index}`} />
                <div className="gallery-overlay"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaGallery;
