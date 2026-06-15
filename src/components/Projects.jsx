import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'AttritionAI – Employee Attrition Prediction',
    description:
      'Built a full-stack ML-powered attrition prediction system with a Flask REST API backend and React frontend. Trained classification models achieving 89% accuracy on HR datasets, delivering risk scores and actionable retention recommendations in real time.',
    technologies: ['Python', 'Flask', 'React', 'Scikit-Learn', 'REST APIs', 'Pandas'],
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: 'https://github.com/Jaywagh55/AttritionAI-Employee-Attrition-Prediction-System',
    featured: true,
  },
  {
    title: 'Aerospy Smart Surveillance System',
    description:
      'Engineered an AI-powered aerospace surveillance system capable of detecting, classifying, and tracking aerial objects in real time from drone footage. Achieved 92% detection accuracy using YOLOv8 and custom-trained models, reducing manual monitoring effort by 70%.',
    technologies: ['Python', 'OpenCV', 'YOLOv8', 'Deep Learning', 'TensorFlow'],
    image: 'https://media.istockphoto.com/id/1399000806/photo/drone-with-thermal-camera-controlling-the-beginning-of-the-fire.jpg?s=612x612&w=0&k=20&c=0KSrCYj8Ze8WGBX7lloqREwfcFjJVNfGhYVmknexybU=',
    liveUrl: '#',
    githubUrl: 'https://github.com/Jaywagh55/Aerospy-Smart-Surveillance-System',
    featured: true,
  },
  {
    title: 'Real-Time Driver Drowsiness Monitoring',
    description:
      'Built a real-time drowsiness detection system processing 30+ FPS using OpenCV and MediaPipe, with automated SMS alerts via Twilio API. Reduced reaction latency to under 2 seconds, enhancing driver safety for fleet management use cases.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Twilio API', 'Computer Vision'],
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: 'https://github.com/Jaywagh55/Driver-Drowsiness-Detection',
    featured: true,
  },
  {
    title: 'AI Powered Crop Precision System',
    description:
      'Developed an ML-based crop recommendation engine using Random Forest (96% accuracy) and SVM, analyzing soil NPK levels, rainfall, and temperature to predict optimal crops. Helps farmers increase yield potential by up to 25% through data-driven decisions.',
    technologies: ['Python', 'Scikit-Learn', 'Random Forest', 'SVM', 'Pandas'],
    image: 'https://media.istockphoto.com/id/1447011324/photo/agricultural-robot-in-a-tomato-field.jpg?s=612x612&w=0&k=20&c=2fJCKfG5UgXAhdHmSOOcMjvRphLPkbKu-Q87rqTta7g=',
    liveUrl: '#',
    githubUrl: 'https://github.com/Jaywagh55/AI-Powered-Crop-Precision-Farming',
    featured: false,
  },
  {
    title: 'Web Chat Global Assistant',
    description:
      'Designed and deployed an NLP-powered chatbot using IBM Watson Assistant, handling 500+ conversational intents with 85% intent classification accuracy. Integrated REST APIs for cross-platform deployment and reduced customer response time by 60%.',
    technologies: ['Python', 'IBM Watson', 'NLP', 'REST APIs', 'Flask'],
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    title: 'Hospital Management System',
    description:
      'Developed a full-stack hospital management application serving 10+ concurrent modules — patient records, appointment scheduling, billing, and inventory. Reduced administrative processing time by 40% through automated workflows and SQL-optimized queries.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'REST APIs'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
     ref={ref}
      className={`project-card ${project.featured ? 'featured' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
    >
      <div className="project-image">
        <img src={project.image} alt={project.title} />
        <div className="project-overlay">
          <div className="project-links">
            <a
              href={project.liveUrl}
             target="_blank"
             rel="noopener noreferrer"
              aria-label="Live Demo"
            >
              <FaExternalLinkAlt />
            </a>
            <a
              href={project.githubUrl}
             target="_blank"
             rel="noopener noreferrer"
              aria-label="GitHub Repository"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      <div className="project-content">
        {project.featured && <span className="featured-badge">Featured</span>}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tech">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
