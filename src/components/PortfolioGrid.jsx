import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Maximize2 } from 'lucide-react';

const PortfolioGrid = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [hoveredItem, setHoveredItem] = useState(null);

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
      label: 'High Altitude Survey',
      type: 'Mapping'
    },
    {
      video: '/dji_fly_2.mp4',
      fallback: '/portfolio-2-fallback.jpg',
      category: 'KINEMATIC',
      label: 'Close Proximity',
      type: 'Kinematic'
    },
    {
      video: '/dji_fly_3.mp4',
      fallback: '/hero-fallback.jpg',
      category: 'FPV',
      label: 'Interior Fly-Through',
      type: 'FPV'
    },
    {
      video: '/dji_fly_4.mp4',
      fallback: '/portfolio-1-fallback.jpg',
      category: 'MAPPING',
      label: '3D Orthomosaic',
      type: 'Mapping'
    },
    {
      video: '/dji_fly_5.mp4',
      fallback: '/portfolio-2-fallback.jpg',
      category: 'KINEMATIC',
      label: 'Tracking Shot',
      type: 'Kinematic'
    },
    {
      video: '/dji_fly_6.mp4',
      fallback: '/hero-fallback.jpg',
      category: 'FPV',
      label: 'Dynamic Sequence',
      type: 'FPV'
    }
  ];

  const categories = ['ALL', 'MAPPING', 'KINEMATIC', 'FPV'];

  const filteredItems = activeCategory === 'ALL' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="portfolio-wrapper">
      {/* Filter Buttons */}
      <div className="portfolio-filters">
        <div className="filter-buttons">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'ALL' ? 'All Projects' : cat.charAt(0) + cat.slice(1).toLowerCase()}
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeFilter"
                  className="filter-indicator"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>
        <span className="portfolio-count">{filteredItems.length} projects</span>
      </div>
      
      {/* Portfolio Grid */}
      <motion.div 
        className="portfolio-grid grid-container"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div 
              key={`${item.category}-${index}`}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="portfolio-item col-span-6"
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="portfolio-media-wrapper">
                {isMobile ? (
                  <img src={item.fallback} alt={item.label} className="portfolio-media" />
                ) : (
                  <video 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="portfolio-media"
                  >
                    <source src={item.video} type="video/mp4" />
                  </video>
                )}
                
                {/* Hover Overlay */}
                <AnimatePresence>
                  {hoveredItem === index && (
                    <motion.div 
                      className="portfolio-overlay"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="overlay-actions">
                        <button className="overlay-btn" aria-label="Play video">
                          <Play size={20} />
                        </button>
                        <button className="overlay-btn" aria-label="Fullscreen">
                          <Maximize2 size={20} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <div className="portfolio-info">
                <span className="portfolio-type">{item.type}</span>
                <h4 className="portfolio-title">{item.label}</h4>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default PortfolioGrid;
