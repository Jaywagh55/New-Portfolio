import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCode, FaBrain, FaCogs, FaTools } from 'react-icons/fa';

const skillCategories = [
  {
    name: 'Languages',
    icon: FaCode,
    color: '#6366f1',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript', level: 75 },
      { name: 'SQL & MySQL', level: 82 },
    ],
  },
  {
    name: 'AI / ML & Data Science',
    icon: FaBrain,
    color: '#8b5cf6',
    skills: [
      { name: 'Machine Learning', level: 90 },
      { name: 'Deep Learning', level: 85 },
      { name: 'NLP', level: 80 },
      { name: 'Computer Vision', level: 75 },
      { name: 'LLMs & GenAI', level: 85 },
      { name: 'Data Analysis', level: 88 },
    ],
  },
  {
    name: 'Frameworks & Libraries',
    icon: FaCogs,
    color: '#ec4899',
    skills: [
      { name: 'TensorFlow', level: 85 },
      { name: 'PyTorch', level: 82 },
      { name: 'Scikit-Learn', level: 90 },
      { name: 'Pandas & NumPy', level: 90 },
    ],
  },
  {
    name: 'Tools & Platforms',
    icon: FaTools,
    color: '#14b8a6',
    skills: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'React', level: 78 },
      { name: 'REST APIs', level: 80 },
      { name: 'Flask / FastAPI', level: 78 },
    ],
  },
];

const SkillBar = ({ skill, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      className="skill-bar-item"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <div className="skill-bar-header">
        <span className="skill-bar-name">{skill.name}</span>
        <span className="skill-bar-percent">{skill.level}%</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: 0.3 + index * 0.08 }}
        />
      </div>
    </motion.div>
  );
};

const CategoryGroup = ({ category, catIndex }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const Icon = category.icon;

  return (
    <motion.div
      ref={ref}
      className="skill-category-group"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: catIndex * 0.15 }}
    >
      <div className="skill-category-header">
        <div className="skill-category-icon" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
          <Icon />
        </div>
        <h3>{category.name}</h3>
      </div>
      <div className="skill-category-bars">
        {category.skills.map((skill, index) => (
          <SkillBar key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          My Skills
        </motion.h2>

        <div className="skills-categories">
          {skillCategories.map((category, index) => (
            <CategoryGroup key={category.name} category={category} catIndex={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
