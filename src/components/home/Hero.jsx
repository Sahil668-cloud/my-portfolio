import React from "react";
import { NavLink } from "react-router-dom";
import { animate, motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="text-white min-h-screen flex flex-col justify-center items-center text-center px-6 scroll">

      {/* Heading */}
      <motion.h1
        className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Welcome to <span className="text-[#9D4EDD]">My Portfolio</span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        className="text-lg md:text-2xl mb-8 max-w-2xl text-gray-300"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Showcasing my <span className="text-[#FFB347]">projects</span>, skills, and experiences in web development.
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <a
          href="#projects"
          className="bg-[#FFB347] text-[#0E0B16] px-6 py-3 rounded-full text-lg font-semibold hover:bg-[#ffca66] transition duration-300"
        >
          View My Work
        </a>
      </motion.div>

    </section>
  );
};

export default Hero;


// whileInView
// animate
// viewport={{ once: true }}