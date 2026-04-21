import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Map, LineChart, ChevronRight, ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import TechnicalStack from '../components/TechnicalStack';

const Home = () => {
  const heroRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = ['/bg1.jpg', '/bg2.jpg', '/bg3.jpg'];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="hero-section">
        <motion.div style={{ y, scale }} className="video-container">
          <div className="hero-slideshow">
            {slides.map((slide, index) => (
              <div 
                key={index}
                className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide})` }}
              />
            ))}
          </div>
          <div className="video-overlay" />
        </motion.div>

        <motion.div 
          style={{ opacity }}
          className="hero-content grid-container"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="col-span-8 col-start-3 text-center"
          >
            <motion.p variants={itemVariants} className="hero-eyebrow">
              Professional Drone Services
            </motion.p>
            <motion.h1 variants={itemVariants} className="hero-title">
              Cinematic Aerial Artistry.
              <br />
              <span className="gradient-text">Spatial Intelligence, Delivered.</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="hero-subtitle">
              We bridge cinematic artistry with industry-leading drone data. Explore FPV tours, 
              ultra-precise maps, and professional-grade aerial work for commercial and real estate success.
            </motion.p>
            <motion.div variants={itemVariants} className="hero-actions">
              <a href="#services" className="btn btn-primary">
                Explore Services
                <ArrowRight size={16} />
              </a>
              <Link to="/portfolio" className="btn btn-secondary">
                <Play size={14} />
                View Portfolio
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span>Scroll to explore</span>
          <div className="scroll-line" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services-section">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2>Our Services</h2>
          <p>Professional-grade aerial work designed for impact.</p>
        </motion.div>
        
        <div className="services-grid grid-container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="service-card glass-panel col-span-4"
          >
            <div className="service-icon"><Camera size={24} /></div>
            <h3>FPV Fly-Throughs</h3>
            <p>High-speed cinematic flights that showcase luxury real estate like never before. Immersive experiences that captivate buyers.</p>
            <a href="#contact" className="service-link">
              Learn more <ChevronRight size={14} />
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="service-card glass-panel col-span-4"
          >
            <div className="service-icon"><Map size={24} /></div>
            <h3>3D Orthomosaics</h3>
            <p>Millimetre-accurate models for construction and industrial infrastructure. Survey-grade precision for critical projects.</p>
            <a href="#contact" className="service-link">
              Learn more <ChevronRight size={14} />
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -8 }}
            className="service-card glass-panel col-span-4"
          >
            <div className="service-icon"><LineChart size={24} /></div>
            <h3>Data & Storytelling</h3>
            <p>Insightful analytics paired with cinematic narratives for market advantage. Transform data into compelling visual stories.</p>
            <a href="#contact" className="service-link">
              Learn more <ChevronRight size={14} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Portfolio CTA Section */}
      <section id="portfolio-cta" className="section portfolio-cta-section">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="portfolio-cta-container glass-panel"
        >
          <div className="portfolio-cta-content">
            <h2>See Our Work in Action</h2>
            <p>Explore our comprehensive library of aerial footage and 3D models. From luxury real estate to industrial inspections.</p>
            <Link to="/portfolio" className="btn btn-primary">
              View Full Portfolio
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="portfolio-cta-visual">
            <div className="cta-grid">
              <div className="cta-grid-item" />
              <div className="cta-grid-item" />
              <div className="cta-grid-item" />
              <div className="cta-grid-item" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Technical Stack Component */}
      <TechnicalStack />

      {/* Testimonials Section */}
      <section id="testimonials" className="section testimonials-section">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2>What Clients Say</h2>
          <p className="gradient-text">Professional, trusted, impactful.</p>
        </motion.div>

        <div className="testimonials-grid grid-container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="testimonial-card glass-panel col-span-4"
          >
            <p className="quote">&quot;BOFDRONE transformed our property listings with immersive fly-throughs. The quality exceeded our expectations.&quot;</p>
            <div className="client-info">
              <h4>Amanda L.</h4>
              <span>Real Estate Developer</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="testimonial-card glass-panel col-span-4"
          >
            <p className="quote">&quot;Their data-driven visuals gave us a competitive edge in negotiations. Highly professional team.&quot;</p>
            <div className="client-info">
              <h4>Brad W.</h4>
              <span>Commercial Broker</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="testimonial-card glass-panel col-span-4"
          >
            <p className="quote">&quot;From safety audits to sales presentations, the accuracy and quality is unmatched in the industry.&quot;</p>
            <div className="client-info">
              <h4>Kim M.</h4>
              <span>Construction Site Manager</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="contact-container glass-panel grid-container"
        >
          <div className="contact-info col-span-6">
            <span className="contact-eyebrow">Get in Touch</span>
            <h2>Nelson Matteson</h2>
            <p>Ready to elevate your project with industry-leading drone data and cinematic artistry? Let&apos;s discuss your vision.</p>
            <div className="contact-details">
              <p>Based locally, available globally.</p>
              <div className="contact-badges">
                <span className="badge">FAA Part 107 Certified</span>
                <span className="badge">Insured</span>
              </div>
            </div>
          </div>
          <form className="contact-form col-span-6">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Tell me about your project..." rows="4" />
            </div>
            <button type="submit" className="btn btn-primary submit-btn">
              Send Message
              <ChevronRight size={16} />
            </button>
          </form>
        </motion.div>
      </section>
    </>
  );
};

export default Home;
