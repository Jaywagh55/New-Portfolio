import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';

const Hero = () => {
  const fadeUp = {
    hidden: { y: 25, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
        }}
      >
        <div className="hero-left">
          <motion.span className="open-to-work-badge" variants={fadeUp}>● Open to Work</motion.span>
          <motion.p className="hero-greeting" variants={fadeUp}>Hello, I'm</motion.p>
          <motion.h1 className="hero-name" variants={fadeUp}>
            Jay <span className="highlight">Wagh</span>
          </motion.h1>
          <motion.div className="hero-typed-wrapper" variants={fadeUp}>
            <span className="typed-text" />
            <span className="typed-cursor">|</span>
          </motion.div>
          <motion.p className="hero-description" variants={fadeUp}>
            Turning complex data into smart decisions — I build AI systems that see, think,
            and predict. From drones that detect threats in real-time to models that forecast
            employee behavior, I transform ideas into production-ready intelligence.
          </motion.p>

          <motion.div className="hero-buttons" variants={fadeUp}>
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
            <a href="/resume.pdf" download="Jay_Wagh_Resume.pdf" className="btn btn-resume">
              <FaDownload /> Resume
            </a>
          </motion.div>

          <motion.div className="hero-meta" variants={fadeUp}>
            <span className="hero-meta-item"><FaMapMarkerAlt /> Pune, India</span>
          </motion.div>

          <motion.div className="social-links" variants={fadeUp}>
            <a href="https://github.com/Jaywagh55" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/jay-wagh-83020925a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="mailto:jaywagh58@gmail.com" aria-label="Email"><FaEnvelope /></a>
          </motion.div>
        </div>

        <motion.div className="hero-right" variants={fadeUp}>
          <div className="hero-image-container">
            <div className="hero-image-ring" />
            <img
              src="https://avatars.githubusercontent.com/u/170969858?s=400&v=4"
              alt="Jay Wagh"
              className="profile-image"
            />
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">6+</span>
              <span className="hero-stat-label">Projects</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">3</span>
              <span className="hero-stat-label">Internships</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">6+</span>
              <span className="hero-stat-label">Certifications</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
