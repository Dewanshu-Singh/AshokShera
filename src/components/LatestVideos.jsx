import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Share2, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import './LatestVideos.css';

const LatestVideos = () => {
  const scrollRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -340, behavior: 'smooth' });
  };
  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 340, behavior: 'smooth' });
  };

  const videos = [
    { 
      id: "RL6qlRK586c",
      title: "पूर्व मंत्री Hemaram Choudhary बोले- मैंने नहीं दी Ashok Gehlot को सलाह, Pilot को मौका मिलना चाहिए", 
      duration: "10:24", 
      views: "145K", 
      thumb: "https://img.youtube.com/vi/RL6qlRK586c/maxresdefault.jpg" 
    },
    { 
      id: "XKke-T3-U6Y",
      title: "इन गीदड़ धमकियों से डरने वाला नहीं हूं- मनोहरसिंह पाबड़ा गिरल कोयला ठेकेदार", 
      duration: "05:12", 
      views: "89K", 
      thumb: "https://img.youtube.com/vi/XKke-T3-U6Y/maxresdefault.jpg" 
    },
    { 
      id: "1TXzjy9uLsc",
      title: "6 बच्चों की मां से मिलने आया था कुँवारा प्रेमी, ऑटो से भागने की फिराक में थे, पकड़े गए", 
      duration: "12:30", 
      views: "230K", 
      thumb: "https://img.youtube.com/vi/1TXzjy9uLsc/maxresdefault.jpg" 
    },
    { 
      id: "KXdrucRsfEw",
      title: "कई Gareebo के Rashan की List से कटा नाम,जिला रसद अधिकारी ने बताई पूरी बात..!", 
      duration: "08:45", 
      views: "112K", 
      thumb: "https://img.youtube.com/vi/KXdrucRsfEw/maxresdefault.jpg" 
    }
  ];

  return (
    <section id="latest" className="latest-videos-section">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginBottom: 0 }}
          >
            Latest <span className="red-accent">Videos</span>
          </motion.h2>
          
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={scrollLeft}><ChevronLeft size={24} /></button>
            <button className="carousel-btn" onClick={scrollRight}><ChevronRight size={24} /></button>
          </div>
        </div>
        
        <div className="carousel-container" ref={scrollRef}>
          <div className="carousel-track">
            {videos.map((video, index) => (
              <motion.div 
                key={index} 
                className="video-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <div onClick={() => setActiveVideo(video.id)} style={{ cursor: 'pointer' }}>
                  <div className="video-thumb-wrapper">
                    <img src={video.thumb} alt={video.title} className="video-thumb" />
                    <div className="video-overlay">
                      <Play size={48} className="play-icon" />
                    </div>
                    <div className="video-duration">{video.duration}</div>
                  </div>
                  <div className="video-info">
                    <h4 className="video-title" style={{ fontSize: '1.1rem', lineHeight: '1.4' }}>{video.title}</h4>
                    <div className="video-meta">
                      <span className="views"><Eye size={14} /> {video.views}</span>
                      <button className="share-btn" onClick={(e) => { e.stopPropagation(); window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank'); }}><Share2 size={14} /> YouTube</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {activeVideo && (
        <div className="video-modal-overlay" onClick={() => setActiveVideo(null)}>
          <div className="video-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setActiveVideo(null)}><X size={30} /></button>
            <div className="iframe-container">
              <iframe 
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LatestVideos;
