import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'  // ensure this path is correct
import { FaCode, FaLaptopCode, FaUserGraduate, FaRocket } from "react-icons/fa";

const aboutInfo = [
  {
    icon: <FaCode />,
    title: "Frontend Development",
    description: "Building responsive, user-friendly UI using React, Tailwind, and modern JavaScript."
  },
  {
    icon: <FaLaptopCode />,
    title: "Backend Development",
    description: "Experienced in Node.js, Express, MongoDB, building scalable backend systems."
  },
  {
    icon: <FaUserGraduate />,
    title: "Continuous Learning",
    description: "I explore new frameworks, tools, and technologies to stay updated."
  },
  {
    icon: <FaRocket />,
    title: "Passion & Vision",
    description: "I enjoy creating meaningful digital products that help people and businesses grow."
  }
];

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='about'
      className='py-20 bg-dark-200'
    >
      <div className="container mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-4">
          About <span className="text-purple">Me</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Get to know more about my background and passion
        </p>

        <div className="flex flex-col md:flex-row items-center gap-12">

          <div className="md:w-1/2 flex justify-center">
              <motion.img
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.2 }}
                src={assets.profileImg}
                alt="Profile"
                className="w-48 h-48 md:w-64 md:h-64 rounded-[20px] object-cover shadow-lg border-2 border-purple-500"

              />
          </div>


          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="md:w-1/2"
          >
            <div className="rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">My Journey</h3>

              <p className="text-gray-300 mb-6">
                I'm a passionate full-stack developer with experience creating digital
                solutions for businesses. My journey started with simple HTML/CSS websites
                and has evolved into building full-fledged modern web applications.
              </p>

              <p className="text-gray-300 mb-6">
                When I'm not coding, I explore new technologies, contribute to open-source,
                and share knowledge through blogs and tutorials. I believe in continuous
                learning and pushing boundaries.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Cards Section */}
<div className="flex flex-wrap justify-center gap-6 mt-10">
  {aboutInfo.map((data, index) => (
    <div
      key={index}
      className="bg-dark-300 w-64 rounded-xl p-4 shadow-md transition duration-300 hover:-translate-y-1 cursor-pointer"
    >
      <div className="text-purple text-3xl mb-2">
        {data.icon}
      </div>

      <h3 className="text-lg font-semibold mb-2 text-center">{data.title}</h3>

      <p className="text-gray-400 text-sm leading-relaxed text-center">
        {data.description}
      </p>
    </div>
  ))}
</div>

  

      </div>
    </motion.div>
  )
}

export default About
