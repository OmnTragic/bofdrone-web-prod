import React, { useState, useEffect } from 'react';

const PortfolioGrid = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState('ALL');

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const portfolioItems = [
    {
      video: '/dji_fly_1.mp4',
      fallback: '/portfolio-1-fallback.jpg',
      category: 'MAPPING',
      label: 'MAPPING / HIGH ALTITUDE SURVEY'
    },
    {
      video: '/dji_fly_2.mp4',
      fallback: '/portfolio-2-fallback.jpg',
      category: 'KINEMATIC',
      label: 'KINEMATIC / CLOSE PROXIMITY'
    },
    {
      video: '/dji_fly_3.mp4',
      fallback: '/hero-fallback.jpg',
      category: 'FPV',
      label: 'FPV / FLY-THROUGH'
    },
    {
      video: '/dji_fly_4.mp4',
      fallback: '/portfolio-1-fallback.jpg',
      category: 'MAPPING',
      label: 'MAPPING / 3D ORTHOMOSAIC'
    },
    {
      video: '/dji_fly_5.mp4',
      fallback: '/portfolio-2-fallback.jpg',
      category: 'KINEMATIC',
      label: 'KINEMATIC / TRACKING'
    },
    {
      video: '/dji_fly_6.mp4',
      fallback: '/hero-fallback.jpg',
      category: 'FPV',
      label: 'FPV / DYNAMIC'
    }
  ];

  const categories = ['ALL', 'MAPPING', 'KINEMATIC', 'FPV'];

  const filteredItems = activeCategory === 'ALL' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="portfolio-wrapper">
      <div className="portfolio-filters grid-container" style={{ marginBottom: '32px' }}>
        <div className="col-span-12" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button 
              key={cat}
              className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      <div className="portfolio-grid grid-container">
        {filteredItems.map((item, index) => (
          <div key={index} className="portfolio-item col-span-6">
            {isMobile ? (
              <img src={item.fallback} alt={item.label} className="portfolio-media" />
            ) : (
              <video autoPlay muted loop playsInline className="portfolio-media">
                <source src={item.video} type="video/mp4" />
              </video>
            )}
            <div className="portfolio-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioGrid;
