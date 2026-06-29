import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StatsSection.css';

gsap.registerPlugin(ScrollTrigger);

const StatCounter = ({ value, label, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value.replace(/,/g, ''));
      if (start === end) return;

      let totalDuration = 2000;
      let incrementTime = (totalDuration / end) * 50;
      
      // If the number is huge, just animate a smaller range
      const step = end > 1000 ? Math.ceil(end / 40) : 1;

      const timer = setInterval(() => {
        start += step;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 50);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(num % 1000000 !== 0 ? 1 : 0) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(num % 1000 !== 0 ? 1 : 0) + 'K';
    }
    return num.toLocaleString();
  };
  
  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-value gold-accent">
        {formatNumber(count)}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const StatsSection = () => {
  const bgRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.to(bgRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }, []);

  const stats = [
    { value: "5000000", suffix: "+", label: "Followers" },
    { value: "15000000", suffix: "+", label: "Monthly Reach" },
    { value: "1000", suffix: "+", label: "Reports Published" },
    { value: "500000000", suffix: "+", label: "Video Views" }
  ];

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-bg" ref={bgRef}></div>
      <div className="stats-overlay"></div>
      <div className="container position-relative">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <StatCounter key={index} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
