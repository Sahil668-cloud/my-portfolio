import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <section className="text-[#F8F9FA] py-20 px-6 text-center scroll">
      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-5xl font-bold mb-6"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Let’s Work Together
      </motion.h2>

      {/* Paragraph */}
      <motion.p
        className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Have a project idea or just want to connect? I’d love to hear from you.
        Let’s bring your ideas to life.
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        
        transition={{ duration: 0.6, delay: 0.6 }}
        whileHover={{ scale: 1.1 }}
      >
        <NavLink
          to="/contact"
          className="bg-[#FFB347] text-[#0E0B16] px-8 py-3 rounded-full text-lg font-semibold hover:bg-[#ffca66] transition duration-300"
        >
          Contact Me
        </NavLink>
      </motion.div>
    </section>
  )
}

export default Contact
