import React from "react";
import { Linkedin, Github, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-dark-200 py-6 border-t border-dark-300">
      <div className="container mx-auto px-6 text-center">

        {/* Social Icons */}
        <div className="flex justify-center gap-4 mb-4">
          <a
            href="https://linkedin.com"
            target="_blank"
            className="p-2 rounded-md bg-dark-300 hover:bg-purple transition"
          >
            <Linkedin className="w-5 h-5 text-gray-200" />
          </a>

          <a
            href="https://github.com"
            target="_blank"
            className="p-2 rounded-md bg-dark-300 hover:bg-purple transition"
          >
            <Github className="w-5 h-5 text-gray-200" />
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            className="p-2 rounded-md bg-dark-300 hover:bg-purple transition"
          >
            <Facebook className="w-5 h-5 text-gray-200" />
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            className="p-2 rounded-md bg-dark-300 hover:bg-purple transition"
          >
            <Twitter className="w-5 h-5 text-gray-200" />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} <span className="text-purple font-semibold">Suhani Patle</span>. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
