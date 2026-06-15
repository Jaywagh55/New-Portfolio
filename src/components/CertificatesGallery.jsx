import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { FaTimes, FaExternalLinkAlt } from 'react-icons/fa';

const certificates = [
  {
  title: 'Intellectual Property Right (IPR) Internship',
   issuer: 'Intellectual Property Office, Govt. of India',
    date: 'November 2025 - December 2025',
    description: '4-week intensive national internship focused on legal and technical frameworks of Patents, Designs, and Trade Marks.',
   image: '/certificates/ipr-internship.jpg',
   type: 'Internship',
  },
  {
  title: 'Conversational Data Analytics Internship',
   issuer: 'Edunet Foundation (AICTE–VOIS for Tech Program)',
    date: 'September 2025 - October 2025',
    description: '4-week AICTE-certified internship on Conversational Data Analytics using LLMs across agriculture, science, and technology domains.',
   image: '/certificates/data-analytics-internship.jpg',
   type: 'Internship',
  },
];

const CertificateCard = ({ cert, index, onClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

 return (
    <motion.div
     ref={ref}
      className="certificate-card"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, rotateY: 3 }}
      onClick={() => onClick(cert)}
    >
      <div className="certificate-image-wrapper">
        <img src={cert.image} alt={cert.title} className="certificate-image" />
        <div className="certificate-overlay">
          <FaExternalLinkAlt />
          <span>View Certificate</span>
        </div>
      </div>

      <div className="certificate-content">
        <span className="certificate-type">{cert.type}</span>
        <h3>{cert.title}</h3>
        <p className="issuer">{cert.issuer}</p>
        <span className="date">{cert.date}</span>
      </div>
    </motion.div>
  );
};

const CertificateModal = ({ cert, onClose }) => {
  if (!cert) return null;

 return (
    <motion.div
      className="certificate-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="certificate-modal"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="modal-content">
          <img src={cert.image} alt={cert.title} className="modal-image" />
          <div className="modal-info">
            <span className="certificate-type">{cert.type}</span>
            <h2>{cert.title}</h2>
            <p className="issuer">{cert.issuer}</p>
            <span className="date">{cert.date}</span>
            <p className="description">{cert.description}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CertificatesGallery = () => {
  const [selectedCert, setSelectedCert] = useState(null);

 return (
    <section id="certificates-gallery" className="certificates-gallery-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Internship Certificates
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Explore my professional development through these certified programs
        </motion.p>

        <div className="certificates-grid">
          {certificates.map((cert, index) => (
            <CertificateCard
              key={index}
              cert={cert}
              index={index}
              onClick={setSelectedCert}
            />
          ))}
        </div>

        {selectedCert && (
          <CertificateModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </div>
    </section>
  );
};

export default CertificatesGallery;
