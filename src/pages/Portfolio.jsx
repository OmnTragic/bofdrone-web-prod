import React, { useEffect } from 'react';
import PortfolioGrid from '../components/PortfolioGrid';

const Portfolio = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="portfolio-page" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <section className="section portfolio-section">
        <div className="section-header">
          <h2>FULL PORTFOLIO</h2>
          <p>EXPLORE OUR COMPREHENSIVE LIBRARY OF AERIAL FOOTAGE AND 3D MODELS.</p>
        </div>
        <PortfolioGrid />
      </section>
    </div>
  );
};

export default Portfolio;
