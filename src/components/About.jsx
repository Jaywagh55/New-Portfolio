import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGraduationCap, FaBriefcase, FaCertificate, FaAward } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science and Engineering (AI)',
      institution: 'Nutan College of Engineering and Research, Pune',
      year: '2022 – 2026',
      icon: FaGraduationCap,
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Shiksha Maharshi Dr. D.Y. Patil Junior College, Pune',
      year: '2020 – 2022',
      icon: FaGraduationCap,
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Kamalanayan Bajaj High School, Pune',
      year: '2020',
      icon: FaGraduationCap,
    },
  ];

  const experience = [
    {
      position: 'Intern – Data Science and Machine Learning',
      company: 'YBI Foundation',
      duration: 'August 2025 – February 2026',
      description:
        'Completed a project-based internship in AI/ML and Data Science, building end-to-end machine learning models with real-world datasets, including data preprocessing, model training, evaluation, and deployment.',
      icon: FaBriefcase,
    },
    {
      position: 'Intern – Intellectual Property Right (IPR)',
      company: 'Intellectual Property Office, Govt. of India',
      duration: 'November 2025 – December 2025',
      description:
        'Completed a 4-week intensive national internship focused on legal and technical frameworks of Patents, Designs, and Trade Marks.',
      icon: FaBriefcase,
    },
    {
      position: 'Intern – Conversational Data Analytics',
      company: 'Edunet Foundation (AICTE–VOIS for Tech Program)',
      duration: 'September 2025 – October 2025',
      description:
        'Completed a 4-week AICTE-certified internship on Conversational Data Analytics using LLMs across agriculture, science, and technology domains.',
      icon: FaBriefcase,
    },
  ];

 return (
   <section id="about" className="about-section">
     <div className="container">
       <motion.h2
         className="section-title"
         initial={{ opacity: 0, y: -20 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.6 }}
       >
         About Me
       </motion.h2>

       <div className="about-content">
         <motion.div
           className="about-summary"
         ref={ref}
           initial={{ opacity: 0, x: -50 }}
           animate={isInView ? { opacity: 1, x: 0 } : {}}
           transition={{ duration: 0.6 }}
         >
           <p>
             Results-driven AI/ML Engineer with hands-on experience building production-ready 
             machine learning systems. Proficient in Python, Deep Learning, LLMs, and Generative AI 
             with a track record of delivering scalable solutions — from real-time computer vision 
             systems to NLP-powered chatbots. Seeking to contribute to innovative AI teams 
             that solve meaningful problems at scale.
           </p>
           <div className="about-details">
             <div className="detail-item">
               <strong>Location:</strong> Pune, Maharashtra
             </div>
             <div className="detail-item">
               <strong>Email:</strong> jaywagh58@gmail.com
             </div>
             <div className="detail-item">
               <strong>Status:</strong> <span style={{ color: '#10b981', fontWeight: 'bold' }}>Open to Work</span>
             </div>
           </div>
         </motion.div>

         <motion.div
           className="timeline-section"
           initial={{ opacity: 0, x: 50 }}
           animate={isInView ? { opacity: 1, x: 0 } : {}}
           transition={{ duration: 0.6, delay: 0.2 }}
         >
           <div className="timeline-group">
             <h3>
              <FaGraduationCap /> Education
             </h3>
             <div className="timeline">
               {education.map((edu, index) => (
                 <motion.div
                   key={index}
                   className="timeline-item"
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: index * 0.1 }}
                 >
                   <div className="timeline-icon">
                     <edu.icon />
                   </div>
                   <div className="timeline-content">
                     <h4>{edu.degree}</h4>
                     <p className="institution">{edu.institution}</p>
                     <span className="year">{edu.year}</span>
                   </div>
                 </motion.div>
               ))}
             </div>
           </div>

           <div className="timeline-group">
             <h3>
              <FaBriefcase /> Experience
             </h3>
             <div className="timeline">
               {experience.map((exp, index) => (
                 <motion.div
                   key={index}
                   className="timeline-item"
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: index * 0.1 }}
                 >
                   <div className="timeline-icon">
                     <exp.icon />
                   </div>
                   <div className="timeline-content">
                     <h4>{exp.position}</h4>
                     <p className="company">{exp.company}</p>
                     <span className="duration">{exp.duration}</span>
                     <p className="description">{exp.description}</p>
                   </div>
                 </motion.div>
               ))}
             </div>
           </div>
         </motion.div>
       </div>
     </div>
   </section>
  );
};

export default About;
