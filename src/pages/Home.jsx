import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Map, LineChart, ChevronRight } from 'lucide-react';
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

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="hero-section">
        <motion.div style={{ y, opacity }} className="video-container">
          <div className="hero-slideshow">
            {slides.map((slide, index) => (
              <div 
                key={index}
                className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide})` }}
              ></div>
            ))}
          </div>
          <div className="video-overlay"></div>
        </motion.div>

        <div className="hero-content grid-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="col-span-8 col-start-3 text-center"
          >
            <h1 className="hero-title">
              CINEMATIC AERIAL ARTISTRY.<br/>
              <span className="gradient-text">SPATIAL INTELLIGENCE, DELIVERED.</span>
            </h1>
            <p className="hero-subtitle">
              WE BRIDGE CINEMATIC ARTISTRY WITH INDUSTRY-LEADING DRONE DATA. EXPLORE FPV TOURS, ULTRA-PRECISE MAPS, AND PROFESSIONAL-GRADE AERIAL WORK FOR COMMERCIAL AND REAL ESTATE SUCCESS.
            </p>
            <div className="hero-actions">
              <a href="#services" className="btn btn-primary">EXPLORE SERVICES</a>
              <Link to="/portfolio" className="btn btn-secondary">VIEW PORTFOLIO</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services-section">
        <div className="section-header">
          <h2>OUR SERVICES</h2>
          <p>PROFESSIONAL-GRADE AERIAL WORK DESIGNED FOR IMPACT.</p>
        </div>
        
        <div className="services-grid grid-container">
          <motion.div 
            whileHover={{ y: -5 }}
            className="service-card glass-panel col-span-4"
          >
            <div className="service-icon"><Camera size={24} /></div>
            <h3>FPV FLY-THROUGHS</h3>
            <p>HIGH-SPEED CINEMATIC FLIGHTS THAT SHOWCASE LUXURY REAL ESTATE LIKE NEVER BEFORE.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="service-card glass-panel col-span-4"
          >
            <div className="service-icon"><Map size={24} /></div>
            <h3>3D ORTHOMOSAICS</h3>
            <p>MILLIMETRE-ACCURATE MODELS FOR CONSTRUCTION AND INDUSTRIAL INFRASTRUCTURE.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="service-card glass-panel col-span-4"
          >
            <div className="service-icon"><LineChart size={24} /></div>
            <h3>DATA & STORYTELLING</h3>
            <p>INSIGHTFUL ANALYTICS PAIRED WITH CINEMATIC NARRATIVES FOR MARKET ADVANTAGE.</p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio CTA Section */}
      <section id="portfolio-cta" className="section portfolio-section">
        <div className="section-header">
          <h2>PORTFOLIO</h2>
          <p>RECENT FLIGHTS AND CAPTURES.</p>
        </div>
        
        <div className="grid-container">
          <div className="col-span-12 text-center" style={{ padding: '60px 0' }}>
            <p style={{ marginBottom: '24px' }}>EXPLORE OUR COMPREHENSIVE LIBRARY OF AERIAL FOOTAGE AND 3D MODELS.</p>
            <Link to="/portfolio" className="btn btn-primary">VIEW FULL PORTFOLIO</Link>
          </div>
        </div>
      </section>

      {/* Technical Stack Component */}
      <TechnicalStack />

      {/* Testimonials Section */}
      <section id="testimonials" className="section testimonials-section">
        <div className="section-header">
          <h2>WHAT CLIENTS SAY</h2>
          <p className="gradient-text">PROFESSIONAL, TRUSTED, IMPACTFUL.</p>
        </div>

        <div className="testimonials-grid grid-container">
          <div className="testimonial-card glass-panel col-span-4">
            <p className="quote">"BOFDRONE TRANSFORMED OUR PROPERTY LISTINGS WITH IMMERSIVE FLY-THROUGHS."</p>
            <div className="client-info">
              <h4>AMANDA L.</h4>
              <span>DEVELOPER</span>
            </div>
          </div>
          <div className="testimonial-card glass-panel col-span-4">
            <p className="quote">"THEIR DATA-DRIVEN VISUALS GAVE US A COMPETITIVE EDGE IN NEGOTIATIONS."</p>
            <div className="client-info">
              <h4>BRAD W.</h4>
              <span>BROKER</span>
            </div>
          </div>
          <div className="testimonial-card glass-panel col-span-4">
            <p className="quote">"FROM SAFETY AUDITS TO SALES, THE ACCURACY IS UNMATCHED."</p>
            <div className="client-info">
              <h4>KIM M.</h4>
              <span>SITE MANAGER</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="contact-container glass-panel grid-container">
          <div className="contact-info col-span-6">
            <h2>NELSON MATTESON</h2>
            <p>READY TO ELEVATE YOUR PROJECT WITH INDUSTRY-LEADING DRONE DATA AND CINEMATIC ARTISTRY?</p>
            <div className="contact-details">
              <p>BASED IN YOUR LOCAL AREA, AVAILABLE GLOBALLY.</p>
            </div>
          </div>
          <form className="contact-form col-span-6">
            <div className="form-group">
              <label>NAME</label>
              <input type="text" placeholder="JOHN DOE" />
            </div>
            <div className="form-group">
              <label>EMAIL</label>
              <input type="email" placeholder="JOHN@EXAMPLE.COM" />
            </div>
            <div className="form-group">
              <label>MESSAGE</label>
              <textarea placeholder="TELL ME ABOUT YOUR PROJECT..." rows="4"></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn">
              SUBMIT <ChevronRight size={16} />
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;
