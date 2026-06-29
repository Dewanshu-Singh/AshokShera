import React from 'react';
import { motion } from 'framer-motion';
import './LiveNewsTicker.css';

const LiveNewsTicker = () => {
  const newsItems = [
    "BREAKING: Major political shift in Rajasthan assembly.",
    "EXCLUSIVE: The untold story of rural education crisis.",
    "UPDATE: New policies affect local businesses.",
    "INVESTIGATION: Following the trail of public funds."
  ];

  return (
    <div className="ticker-wrapper">
      <div className="breaking-badge">BREAKING</div>
      <div className="ticker-content">
        <motion.div 
          className="ticker-track"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          {/* Double the items for seamless loop */}
          {[...newsItems, ...newsItems, ...newsItems].map((item, index) => (
            <span key={index} className="ticker-item">{item}</span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LiveNewsTicker;
