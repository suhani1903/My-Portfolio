import React from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Facebook,
  Twitter,
} from "lucide-react";

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="contact"
      className="py-20 bg-dark-100"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-4">
          Get In <span className="text-purple">Touch</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Have a project in mind or want to collaborate? Let's talk!
        </p>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-6xl mx-auto">
          
          {/* Left Contact Form */}
          <div className="w-full">
            <form className="space-y-6 bg-dark-200 p-8 rounded-2xl shadow-lg border border-dark-300">

              {/* Name */}
              <div>
                <label className="block text-gray-300 mb-2">Your Name</label>
                <input
                  type="text"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none focus:border-purple transition"
                  placeholder="Enter your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 mb-2">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none focus:border-purple transition"
                  placeholder="Enter your email"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-gray-300 mb-2">Phone Number</label>
                <input
                  type="text"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none focus:border-purple transition"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-gray-300 mb-2">Subject</label>
                <input
                  type="text"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none focus:border-purple transition"
                  placeholder="Subject of your message"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-300 mb-2">Message</label>
                <textarea
                  rows="5"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none resize-none focus:border-purple transition"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-purple hover:bg-purple-600 text-white font-semibold py-3 rounded-lg transition"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* Right Side - Contact Info */}
          <div className="flex flex-col justify-center space-y-8 text-gray-300">

            {/* Title */}
            <h3 className="text-2xl font-semibold text-white">Let's Connect</h3>
            <p className="text-gray-400">
              I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            {/* Contact Details */}
            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-purple" />
                <span>suhanipatle1903@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-purple" />
                <span>+91 7299808055</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="w-6 h-6 text-purple" />
                <span>Nagpur, India</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold text-white mb-4">Follow Me</h4>

              <div className="flex items-center gap-6">
                
                <a
                  href="https://www.linkedin.com/in/suhani-patle-ba4ba62b0/"
                  target="_blank"
                  className="p-3 bg-dark-300 rounded-lg hover:bg-purple transition"
                >
                  <Linkedin className="w-6 h-6 text-white" />
                </a>

                <a
                  href="https://github.com/suhani1903"
                  target="_blank"
                  className="p-3 bg-dark-300 rounded-lg hover:bg-purple transition"
                >
                  <Github className="w-6 h-6 text-white" />
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  className="p-3 bg-dark-300 rounded-lg hover:bg-purple transition"
                >
                  <Facebook className="w-6 h-6 text-white" />
                </a>

                <a
                  href="https://x.com/PatleSuhani"
                  target="_blank"
                  className="p-3 bg-dark-300 rounded-lg hover:bg-purple transition"
                >
                  <Twitter className="w-6 h-6 text-white" />
                </a>

              </div>
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
};

export default Contact;
