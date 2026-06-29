import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Globe, Hash, AtSign, Link, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="khatak-footer">
      <div className="container">
        <motion.div 
          className="footer-glass-card glass-panel"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="footer-grid">
            
            <div className="footer-brand">
              <h2 className="footer-logo">The <span className="red-accent">Khatak</span></h2>
              <p className="footer-bio">
                Voice of Rajasthan. Truth Without Fear. The official digital identity of Ashok Shera, leading investigative journalist.
              </p>
              <div className="social-links">
                <a href="#" className="social-icon"><Globe size={20} /></a>
                <a href="#" className="social-icon"><Hash size={20} /></a>
                <a href="#" className="social-icon"><AtSign size={20} /></a>
                <a href="#" className="social-icon"><MessageCircle size={20} /></a>
                <a href="#" className="social-icon"><Link size={20} /></a>
              </div>
            </div>

            <div className="footer-contact">
              <h4 className="footer-heading gold-accent">Contact Us</h4>
              <ul className="contact-list">
                <li><Phone size={16} className="contact-icon" /> +91 98765 43210</li>
                <li><Mail size={16} className="contact-icon" /> desk@thekhatak.com</li>
                <li><MapPin size={16} className="contact-icon" /> The Khatak Office, Jaipur, Rajasthan, India</li>
              </ul>
            </div>

            <div className="footer-links">
              <h4 className="footer-heading gold-accent">Quick Links</h4>
              <ul className="links-list">
                <li><a href="#about">About Ashok Shera</a></li>
                <li><a href="#investigations">Investigations</a></li>
                <li><a href="#latest">Latest Videos</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Advertise with Us</a></li>
              </ul>
            </div>

          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} The Khatak & Ashok Shera. All Rights Reserved.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
