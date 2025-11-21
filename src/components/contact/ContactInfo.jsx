import React from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiInstagram } from "react-icons/fi";

const ContactInfo = () => {
  const infoData = [
    {
      id: 1,
      icon: <FiMail size={24} />,
      title: "Email",
      value: "SahilCodeProgramming.com",
    },
    {
      id: 2,
      icon: <FiInstagram size={24} />,
      title: "Instagram",
      value: "SahilCoding",
    },
    {
      id: 3,
      icon: <FiMapPin size={24} />,
      title: "Location",
      value: "Delhi, India",
    },
  ];

  return (
    <section className="bg-[#0E0B16] text-[#F8F9FA] py-16 px-6 md:px-20 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          
          className="text-2xl md:text-4xl font-bold mb-12 text-center text-[#FFB347]"
        >
          Contact Information
        </motion.h3>

        {/* Info Grid */}
        <div className="grid gap-8 sm:grid-cols-3">
          {infoData.map((info, index) => (
            <motion.div
              key={info.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              
              className="bg-[#1A1A2E] p-6 rounded-2xl flex flex-col items-center text-center cursor-pointer hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              <div className="text-[#FFB347] mb-4">{info.icon}</div>
              <h4 className="text-lg font-semibold text-[#9D4EDD] mb-2">
                {info.title}
              </h4>
              <p className="text-gray-300">{info.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
