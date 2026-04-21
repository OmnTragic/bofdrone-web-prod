import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Cpu, Code, Zap, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TechnicalStack = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const accordionItems = [
    {
      icon: <Cpu size={20} />,
      title: 'Hardware',
      subtitle: 'Airframes, sensors, and capture systems',
      content: (
        <div className="accordion-content-inner">
          <div className="content-block">
            <h4>DJI Air 3 — Dual-camera Aerial Platform</h4>
            <p className="content-desc">High-resolution optical capture with redundant safety systems for repeatable missions.</p>
            <ul>
              <li>Dual cameras: 24mm wide + 70mm medium-tele for flexible framing and inspection shots</li>
              <li>48MP stills with high-quality HDR video capture</li>
              <li>Omnidirectional obstacle sensing for safer low-altitude operations</li>
              <li>Extended battery system for efficient coverage per sortie</li>
            </ul>
          </div>
          <div className="content-block">
            <h4>DJI Avata 2 — FPV Capture Platform</h4>
            <p className="content-desc">Dynamic, stabilized FPV video capture for tight spaces and cinematic fly-throughs.</p>
            <ul>
              <li>Ultra-wide FOV for immersive indoor and proximity capture</li>
              <li>4K/60fps HDR video for dynamic cinematic sequences</li>
              <li>Built-in propeller guards for enhanced safety indoors</li>
              <li>RockSteady stabilization for buttery smooth footage</li>
            </ul>
          </div>
          <div className="content-block">
            <h4>Quality Assurance Systems</h4>
            <p className="content-desc">On-site checks to preserve accuracy before processing starts.</p>
            <ul>
              <li>Pre-flight checklist and calibration routines</li>
              <li>Real-time data validation and preliminary stitching checks</li>
              <li>Adaptive lighting and exposure monitoring</li>
              <li>Redundant data backup procedures</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      icon: <Code size={20} />,
      title: 'Software & Processing',
      subtitle: 'Processing, QA, delivery, and collaboration',
      content: (
        <div className="accordion-content-inner">
          <div className="content-block">
            <h4>Processing & Analytics Pipeline</h4>
            <p className="content-desc">Turning raw capture into actionable spatial intelligence.</p>
            <ul>
              <li>WebODM: Open-source photogrammetry for high-fidelity 3D modeling and orthomosaics</li>
              <li>PIX4Dcatch: Ground-based 3D scanning with RTK rover integration for survey-grade accuracy</li>
              <li>DroneDeploy: Cloud-based mapping, site analysis, and collaborative team delivery</li>
              <li>Custom post-processing workflows for color grading and optimization</li>
            </ul>
          </div>
          <div className="content-block">
            <h4>Delivery Formats</h4>
            <p className="content-desc">Flexible output formats to match your workflow.</p>
            <ul>
              <li>4K/8K video exports with professional color grading</li>
              <li>Interactive 3D models (web-viewable)</li>
              <li>GeoTIFF orthomosaics with survey-grade accuracy</li>
              <li>Point cloud data (LAS/LAZ) for CAD integration</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      icon: <Shield size={20} />,
      title: 'Safety & Compliance',
      subtitle: 'Certifications, insurance, and operational standards',
      content: (
        <div className="accordion-content-inner">
          <div className="content-block">
            <h4>Certifications</h4>
            <p className="content-desc">Fully licensed and insured for commercial operations.</p>
            <ul>
              <li>FAA Part 107 Remote Pilot Certificate</li>
              <li>Comprehensive liability insurance coverage</li>
              <li>TRUST certification for recreational compliance</li>
              <li>Ongoing training and skill development</li>
            </ul>
          </div>
          <div className="content-block">
            <h4>Operational Standards</h4>
            <p className="content-desc">Safety-first approach to every mission.</p>
            <ul>
              <li>Pre-flight risk assessments and site surveys</li>
              <li>Airspace authorization (LAANC) compliance</li>
              <li>Weather monitoring and go/no-go decisions</li>
              <li>Emergency procedures and contingency planning</li>
            </ul>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="section technical-stack" id="tech">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="tech-header section-header"
      >
        <h2>Technical Stack</h2>
        <p className="tech-subtitle">
          I don&apos;t just fly a drone—I capture, process, and deliver high-fidelity data products 
          with a repeatable hardware and software pipeline.
        </p>
      </motion.div>

      <div className="accordion-container">
        {accordionItems.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`accordion-item ${openIndex === index ? 'active' : ''}`}
          >
            <button 
              className="accordion-header"
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              aria-expanded={openIndex === index}
            >
              <div className="accordion-title-wrap">
                <div className="accordion-title-row">
                  <span className="accordion-item-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                </div>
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
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TechnicalStack;
