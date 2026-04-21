import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ComplianceLog from './components/ComplianceLog';

// Navbar Component
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: '/#services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio', isRoute: true },
    { href: '/#tech', label: 'Tech Stack' },
    { href: '/#testimonials', label: 'Testimonials' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-content">
        <div className="logo">
          <Link to="/">BOFDRONE</Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className="nav-links">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link key={link.href} to={link.href}>{link.label}</Link>
            ) : (
              <a key={link.href} href={link.href}>{link.label}</a>
            )
          ))}
          <a href="/#contact" className="btn-contact">
            Get in Touch
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mobile-menu"
          >
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link key={link.href} to={link.href}>{link.label}</Link>
              ) : (
                <a key={link.href} href={link.href}>{link.label}</a>
              )
            ))}
            <a href="/#contact" className="btn btn-primary mobile-cta">
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">BOFDRONE</div>
          <p className="footer-tagline">Cinematic Aerial Artistry. Spatial Intelligence, Delivered.</p>
        </div>
        
        <div className="footer-nav">
          <div className="footer-links-group">
            <span className="footer-links-title">Navigate</span>
            <a href="/#services">Services</a>
            <Link to="/portfolio">Portfolio</Link>
            <a href="/#tech">Tech Stack</a>
          </div>
          
          <div className="footer-links-group">
            <span className="footer-links-title">Connect</span>
            <a href="/#testimonials">Testimonials</a>
            <a href="/#contact">Contact</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <span>&copy; 2024–{currentYear} BOFDRONE. All rights reserved.</span>
          <span className="footer-credit">Professional Drone Services</span>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>

        {/* Compliance Log Section */}
        <section className="section compliance-section">
          <div className="section-header">
            <h2>Flight Operations Log</h2>
            <p>Real-time compliance and mission status updates.</p>
          </div>
          <ComplianceLog />
        </section>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
