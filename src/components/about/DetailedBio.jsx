import React from "react";
import { motion } from "framer-motion";

const DetailedBio = () => {
  return (
    <section className="text-[#F8F9FA] py-16 px-4 sm:px-6 md:px-16 min-h-screen">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* My Journey */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#9D4EDD] mb-4 text-center sm:text-left">
            My Journey
          </h3>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
            My journey into web development started with curiosity and passion
            for building things that live on the internet. I spent countless
            hours learning from creators like{" "}
            <a
              href="https://www.youtube.com/@CodeWithHarry"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9D4EDD] font-semibold hover:underline"
            >
              CodeWithHarry
            </a>{" "}
            and{" "}
            <a
              href="https://www.youtube.com/@CyberWarriors"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9D4EDD] font-semibold hover:underline"
            >
              Cyber Warriors
            </a>
            , who inspired me to dive deeper into coding.
          </p>
        </motion.div>

        {/* What I Do */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#9D4EDD] mb-4 text-center sm:text-left">
            What I Do
          </h3>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
            Today, I work with modern technologies like{" "}
            <span className="text-[#FFB347] font-semibold">React</span>,{" "}
            <span className="text-[#FFB347] font-semibold">Node.js</span>, and{" "}
            <span className="text-[#FFB347] font-semibold">Express</span> to
            build responsive, user-friendly, and scalable web applications.
          </p>
        </motion.div>

        {/* Future Goals */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#9D4EDD] mb-4 text-center sm:text-left">
            Future Goals
          </h3>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
            Moving forward, my goal is to work on{" "}
            <span className="text-[#FFB347] font-semibold">real-world projects</span>,
            collaborate with teams, and grow as a full-stack developer.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DetailedBio;
