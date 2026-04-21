import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import PortfolioGrid from '../components/PortfolioGrid';

const Portfolio = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="portfolio-page">
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="portfolio-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="back-link">
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Our Portfolio
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="portfolio-hero-desc"
          >
            Explore our comprehensive library of aerial footage, 3D models, and mapping projects. 
            Each project showcases our commitment to quality and precision.
          </motion.p>
        </div>
      </section>

      {/* Portfolio Grid Section */}
      <section className="section portfolio-grid-section">
        <PortfolioGrid />
      </section>

      {/* CTA Section */}
      <section className="portfolio-cta">
        <motion.div 
          className="portfolio-cta-inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Start Your Project?</h2>
          <p>Let&apos;s discuss how we can bring your vision to life with professional drone services.</p>
          <a href="/#contact" className="btn btn-primary">
            Get in Touch
          </a>
        </motion.div>
      </section>
    </div>
  );
};

export default Portfolio;
