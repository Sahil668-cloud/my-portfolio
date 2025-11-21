import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="bg-[#0E0B16] text-[#F8F9FA] py-20 px-6 text-center min-h-screen">
      {/* whileInViewd Container */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        
        className="max-w-3xl mx-auto"
      >
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#9D4EDD]">
          Ready to Build Something Amazing?
        </h2>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-gray-300 mb-10">
          Let’s collaborate and bring your ideas to life with clean, modern, and
          responsive web applications.
        </p>

        {/* Button */}
        <motion.div whileHover={{ scale: 1.1 }}>
          <NavLink
            to="/contact"
            className="bg-[#FFB347] text-[#0E0B16] px-8 py-3 rounded-full text-lg font-semibold 
                       hover:bg-[#ffca66] transition duration-300 shadow-lg hover:shadow-[#9D4EDD]/50"
          >
            Get in Touch
          </NavLink>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CallToAction;
