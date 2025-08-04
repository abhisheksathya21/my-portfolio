import React from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaServer, FaDatabase, FaCode, FaGlobe } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss, SiMysql } from 'react-icons/si'
import { BiData } from 'react-icons/bi'

const skillsData = [
  {
    name: 'HTML',
    percentage: 85,
    icon: <FaHtml5 className="text-orange-500 text-2xl" />,
    color: 'from-orange-400 to-red-500'
  },
  {
    name: 'CSS',
    percentage: 85,
    icon: <FaCss3Alt className="text-blue-500 text-2xl" />,
    color: 'from-blue-400 to-blue-600'
  },
  {
    name: 'JavaScript',
    percentage: 85,
    icon: <FaJs className="text-yellow-400 text-2xl" />,
    color: 'from-yellow-400 to-orange-500'
  },
  {
    name: 'React.js',
    percentage: 75,
    icon: <FaReact className="text-cyan-400 text-2xl" />,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    name: 'Node.js',
    percentage: 80,
    icon: <FaNodeJs className="text-green-500 text-2xl" />,
    color: 'from-green-400 to-green-600'
  },
  {
    name: 'Express.js',
    percentage: 83,
    icon: <SiExpress className="text-gray-400 text-2xl" />,
    color: 'from-gray-400 to-gray-600'
  },
  {
    name: 'MongoDB',
    percentage: 80,
    icon: <SiMongodb className="text-green-500 text-2xl" />,
    color: 'from-green-400 to-green-600'
  },
  {
    name: 'Tailwind CSS',
    percentage: 60,
    icon: <SiTailwindcss className="text-cyan-400 text-2xl" />,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    name: 'SQL',
    percentage: 65,
    icon: <SiMysql className="text-blue-500 text-2xl" />,
    color: 'from-blue-400 to-blue-600'
  },
  {
    name: 'DSA',
    percentage: 65,
    icon: <BiData className="text-purple-400 text-2xl" />,
    color: 'from-purple-400 to-pink-500'
  }
]

const categories = [
  {
    title: 'Frontend Development',
    icon: <FaCode className="text-blue-400 text-3xl" />,
    description: 'Creating responsive and interactive user interfaces using React.js, HTML, CSS, and JavaScript.',
    features: ['Responsive Design', 'React.js Applications', 'Modern CSS', 'Interactive UIs']
  },
  {
    title: 'Backend Development',
    icon: <FaServer className="text-green-400 text-3xl" />,
    description: 'Building server-side applications with Node.js, Express.js, and database integration.',
    features: ['RESTful APIs', 'Database Design', 'User Authentication', 'Server Logic']
  },
  {
    title: 'Full Stack Solutions',
    icon: <FaDatabase className="text-purple-400 text-3xl" />,
    description: 'End-to-end web application development using the complete MERN stack technology.',
    features: ['MERN Stack', 'Database Integration', 'API Development', 'Complete Solutions']
  },
  {
    title: 'Web Applications',
    icon: <FaGlobe className="text-cyan-400 text-3xl" />,
    description: 'Building complete web applications from concept to deployment with modern practices.',
    features: ['Full Applications', 'User Management', 'Data Handling', 'Modern Design']
  }
]

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  const progressVariants = {
    hidden: { width: "0%" },
    visible: (percentage) => ({
      width: `${percentage}%`,
      transition: {
        duration: 1.5,
        ease: "easeOut",
        delay: 0.5
      }
    })
  }

   return (
    <section id="skills" className="min-h-screen bg-gradient-to-br from-[#0a0118] via-[#1a0b3d] to-[#000817] text-white py-20 px-4 relative overflow-hidden">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-2xl">
          Skills &{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#f8fafc] to-[#e2e8f0]">
            Technologies
          </span>
        </h2>
        <p className="text-[#a1a8b0] text-lg max-w-2xl mx-auto drop-shadow-lg">
          My expertise as a MERN Stack Developer with proficiency levels in various technologies
        </p>
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mb-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {skill.icon}
                  <h3 className="text-xl font-semibold text-white drop-shadow-lg">{skill.name}</h3>
                </div>
                <span className="text-2xl font-bold text-[#a1a8b0] drop-shadow-lg">
                  {skill.percentage}%
                </span>
              </div>

              <div className="mb-3">
                <span className="text-sm text-[#94a3b8]">Proficiency</span>
              </div>

              <div className="relative">
                <div className="w-full bg-[#1e293b] rounded-full h-3 overflow-hidden shadow-inner">
                  <motion.div
                    custom={skill.percentage}
                    variants={progressVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden shadow-lg`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 animate-pulse"></div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Categories Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 drop-shadow-2xl">
          Development{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#f8fafc] to-[#e2e8f0]">
            Categories
          </span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group hover:transform hover:scale-105 shadow-xl hover:shadow-2xl"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                {category.icon}
              </div>
              <h4 className="text-xl font-bold text-center mb-4 group-hover:text-white transition-colors duration-300 drop-shadow-lg">
                {category.title}
              </h4>
              <p className="text-[#94a3b8] text-sm text-center mb-6 leading-relaxed">
                {category.description}
              </p>
              <ul className="space-y-2">
                {category.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center text-sm text-[#a1a8b0]"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-white to-[#e2e8f0] rounded-full mr-3 flex-shrink-0 shadow-lg"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
    </section>
  );
};

export default Skills;