import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ComplianceLog from './components/ComplianceLog';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-content grid-container">
            <div className="logo col-span-3">
              <Link to="/">BOFDRONE®</Link>
            </div>
            <div className="nav-links col-span-9">
              <a href="/#services">SERVICES</a>
              <Link to="/portfolio">PORTFOLIO</Link>
              <a href="/#testimonials">TESTIMONIALS</a>
              <a href="/#contact" className="btn-contact">CONTACT</a>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>

        {/* Compliance Log Bridge */}
        <section className="section compliance-section">
          <ComplianceLog />
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content grid-container">
            <div className="footer-brand col-span-6">BOFDRONE®</div>
            <div className="footer-links col-span-6 text-right">
              <span>© 2024–2026</span>
              <span>ALL RIGHTS RESERVED</span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
