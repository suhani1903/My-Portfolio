import React from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaDatabase, FaBootstrap } from "react-icons/fa";
import { SiTailwindcss, SiC, SiCplusplus, SiMysql } from "react-icons/si";

const Skills = () => {

  const skills = [
    {
      title: "Frontend Development",
      icon: FaHtml5,
      description: "Building responsive and visually appealing UI using modern web technologies.",
      tags: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "CSS & Styling",
      icon: FaCss3Alt,
      description: "Crafting pixel-perfect layouts using CSS3, Tailwind CSS, and animations.",
      tags: ["CSS3", "Tailwind", "Animations"]
    },
    {
      title: "JavaScript Development",
      icon: FaJs,
      description: "Developing dynamic and interactive interfaces with modern JavaScript.",
      tags: ["ES6+", "Async JS", "DOM"]
    },
    {
      title: "React Development",
      icon: FaReact,
      description: "Building scalable and component-driven UI with React and modern hooks.",
      tags: ["React", "Hooks", "Components"]
    },
    {
      title: "MySQL Database",
      icon: SiMysql,
      description: "Designing and managing relational databases with MySQL.",
      tags: ["MySQL", "SQL Queries", "Database Design"]
    },
    {
      title: "C Language",
      icon: SiC,
      description: "Writing efficient and structured programs in the C programming language.",
      tags: ["C Basics", "Pointers", "Memory"]
    },
    {
      title: "C++ Programming",
      icon: SiCplusplus,
      description: "Developing logic-driven and OOP-based programs in C++.",
      tags: ["OOP", "STL", "Classes"]
    },
    {
      title: "Tailwind CSS",
      icon: SiTailwindcss,
      description: "Creating fast and modern UI with Tailwind’s utility-first approach.",
      tags: ["Tailwind", "Responsive UI", "Components"]
    },
    {
      title: "Bootstrap Framework",
      icon: FaBootstrap,
      description: "Building responsive layouts quickly using Bootstrap components.",
      tags: ["Bootstrap", "Grid System", "UI Components"]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='skills'
      className='py-20 bg-dark-100'
    >

      <div className="container mx-auto px-6">
      
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple">Skills</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Technologies I work with to bring ideas to life
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {skills.map((skill, index) => (
            <div 
              key={index} 
              className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor-pointer'
            >
              <div className='flex items-center mb-4'>
                <skill.icon className='w-12 h-12 text-purple mr-6' />
                <h3 className='text-xl font-semibold'>{skill.title}</h3>
              </div>

              <p className='text-gray-300 mb-4'>{skill.description}</p>

              <div className='flex gap-2 flex-wrap'>
                {skill.tags.map((tech, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 bg-dark-500 text-purple rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

      </div>

    </motion.div>
  )
}

export default Skills
