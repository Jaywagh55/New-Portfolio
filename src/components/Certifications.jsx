import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCertificate, FaAward, FaCheckCircle } from 'react-icons/fa';

const certifications = [
  {
    title: 'Performance Evaluation with Machine Learning',
    issuer: 'Vodafone Idea Foundation',
    date: '2025',
    icon: FaCertificate,
   color: '#6366f1',
  },
  {
    title: 'Getting Started with Enterprise-grade AI',
    issuer: 'IBM',
    date: '2025',
    icon: FaAward,
   color: '#8b5cf6',
  },
  {
    title: 'Introduction to Large Language Model',
    issuer: 'Coursera',
    date: '2025',
    icon: FaCertificate,
   color: '#ec4899',
  },
  {
    title: 'Introduction to Generative AI',
    issuer: 'Coursera',
    date: '2025',
    icon: FaCertificate,
   color: '#14b8a6',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    date: '2025',
    icon: FaCheckCircle,
   color: '#f59e0b',
  },
  {
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    date: '2025',
    icon: FaAward,
   color: '#10b981',
  },
];

const CertificationCard = ({ cert, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

 return (
    <motion.div
     ref={ref}
      className="certification-card"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
    >
      <div 
        className="certification-icon"
        style={{ backgroundColor: `${cert.color}20`, color: cert.color }}
      >
        <cert.icon />
      </div>
      <h3>{cert.title}</h3>
      <p className="issuer">{cert.issuer}</p>
      <span className="date">{cert.date}</span>
    </motion.div>
  );
};

const Certifications = () => {
 return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Certifications
        </motion.h2>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <CertificationCard key={cert.title} cert={cert} index={index} />
          ))}
        </div>

        <motion.div
          className="linkedin-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>
            Want to see more? Connect with me on LinkedIn
          </p>
          <a
            href="https://www.linkedin.com/in/jay-wagh-83020925a"
           target="_blank"
           rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View LinkedIn Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
