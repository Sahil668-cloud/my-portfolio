import React from "react";
import { motion } from "framer-motion";

const experiences = [
    {
        role: "Frontend Developer",
        company: "Tech Solutions Inc.",
        duration: "Jan 2024 - Present",
        description:
            "Building responsive and interactive user interfaces using React and Tailwind CSS. Collaborated with backend teams to integrate APIs.",
    },
    {
        role: "Node.js Intern",
        company: "Web Innovators",
        duration: "Jun 2023 - Dec 2023",
        description:
            "Developed RESTful APIs using Node.js and Express. Worked on MongoDB database integration and optimization.",
    },
    {
        role: "Freelance Web Developer",
        company: "Self-Employed",
        duration: "Mar 2023 - May 2023",
        description:
            "Created small business websites using HTML, CSS, JS, and React. Focused on responsive design and smooth user experiences.",
    },
];

const Experience = () => {
    return (
        <section className="py-16 px-4 sm:px-6 md:px-16 text-white min-h-screen">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#9D4EDD] to-[#FFB347]">
                My Experience
            </h2>
            <div className="max-w-4xl mx-auto space-y-8">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.3 }}
                        
                        className="bg-[#0E0B16] p-6 rounded-2xl shadow-lg sm:flex sm:justify-between sm:items-start sm:gap-6"
                    >
                        <div className="sm:w-1/3 mb-4 sm:mb-0">
                            <h3 className="text-xl sm:text-2xl font-bold text-[#FFB347]">
                                {exp.role}
                            </h3>
                            <p className="text-gray-400">{exp.company}</p>
                            <p className="text-gray-500 text-sm">{exp.duration}</p>
                        </div>
                        <div className="sm:w-2/3 text-gray-300 text-base sm:text-lg">
                            {exp.description}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
