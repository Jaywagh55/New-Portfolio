import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-brand">
            <a href="#home" className="nav-logo footer-logo">
              <span className="nav-logo-bracket">&lt;</span>JW<span className="nav-logo-bracket">/&gt;</span>
            </a>
            <p className="footer-tagline">AI/ML Engineer building intelligent solutions that make a real-world impact.</p>
            <div className="footer-social-icons">
              <a href="https://github.com/Jaywagh55" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/jay-wagh-83020925a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="mailto:jaywagh58@gmail.com" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#certifications">Certifications</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Get In Touch</h4>
            <ul className="footer-links footer-contact">
              <li><a href="mailto:jaywagh58@gmail.com">jaywagh58@gmail.com</a></li>
              <li><a href="https://www.linkedin.com/in/jay-wagh-83020925a" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></li>
              <li><a href="https://github.com/Jaywagh55" target="_blank" rel="noopener noreferrer">GitHub Profile</a></li>
              <li>Pune, Maharashtra, India</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Jay Wagh. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
