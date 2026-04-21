import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TechnicalStack = () => {
  const [openIndex, setOpenIndex] = useState(0); // Open first one by default

  const accordionItems = [
    {
      title: 'Hardware',
      subtitle: 'Airframes, sensors, and capture systems',
      content: (
        <div className="accordion-content-inner">
          <div className="content-block">
            <h4>DJI Air 3 (Dual-camera aerial platform)</h4>
            <p className="content-desc">High-resolution optical capture with redundant safety systems for repeatable missions.</p>
            <ul>
              <li>Dual cameras: 24mm wide + 70mm medium-tele (3×) for flexible framing and inspection-style shots</li>
              <li>48MP stills (camera-dependent) + high-quality HDR video capture</li>
              <li>Obstacle sensing for safer low-altitude and complex environments</li>
              <li>Long endurance battery system for efficient coverage per sortie</li>
            </ul>
          </div>
          <div className="content-block">
            <h4>DJI Avata 2 (FPV capture platform)</h4>
            <p className="content-desc">Dynamic, stabilized FPV video capture for tight spaces and cinematic fly-throughs.</p>
            <ul>
              <li>Ultra-wide FOV for immersive indoor and tight-proximity capture</li>
              <li>4K/60fps HDR video for dynamic cinematic sequences</li>
              <li>Built-in propeller guards for enhanced safety indoors</li>
              <li>Advanced stabilization (RockSteady) for smooth footage</li>
            </ul>
          </div>
          <div className="content-block">
            <h4>Capture systems & QA</h4>
            <p className="content-desc">On-site checks to preserve accuracy before processing starts.</p>
            <ul>
              <li>Pre-flight checklist and calibration routines</li>
              <li>On-site data validation and preliminary stitching checks</li>
              <li>Lighting and exposure monitoring in varied conditions</li>
              <li>Redundant data backup procedures</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: 'Software / Processing',
      subtitle: 'Processing, QA, delivery, and collaboration',
      content: (
        <div className="accordion-content-inner">
          <div className="content-block">
            <h4>Processing & Analytics</h4>
            <p className="content-desc">Turning raw capture into actionable spatial intelligence.</p>
            <ul>
              <li>WebODM: Open-source photogrammetry for high-fidelity 3D modeling and orthomosaics</li>
              <li>PIX4Dcatch: Ground-based 3D scanning and RTK rover integration for survey-grade accuracy</li>
              <li>DroneDeploy: Cloud-based mapping, site analysis, and collaborative team delivery</li>
            </ul>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="section technical-stack" id="tech">
      <div className="tech-header">
        <h2>Technical Stack</h2>
        <p className="tech-subtitle">
          I don't just fly a drone—I capture, process, and deliver high-fidelity data products with a repeatable hardware + software pipeline.
        </p>
      </div>

      <div className="accordion-container grid-container">
        {accordionItems.map((item, index) => (
          <div 
            key={index} 
            className={`accordion-item col-span-12 ${openIndex === index ? 'active' : ''}`}
          >
            <button 
              className="accordion-header"
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            >
              <div className="accordion-title-wrap">
                <h3>{item.title}</h3>
                <span className="accordion-subtitle">{item.subtitle}</span>
              </div>
              <div className="accordion-icon">
                {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="accordion-content"
                >
                  {item.content}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechnicalStack;
