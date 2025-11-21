import React from "react";
import { motion } from "framer-motion";

const ContactForm = () => {
    return (
        <section className="bg-[#0E0B16] text-[#F8F9FA] py-16 px-6 md:px-20 min-h-screen">
            <div className="max-w-3xl mx-auto">
                {/* Section Title */}
                <motion.h3
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    
                    className="text-2xl md:text-4xl font-bold mb-10 text-center text-[#FFB347]"
                >
                    Get in Touch
                </motion.h3>

                {/* Contact Form */}
                <motion.form
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    
                    className="bg-[#1A1A2E] p-8 rounded-2xl shadow-lg space-y-6"
                >
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-[#9D4EDD] mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            className="w-full p-3 rounded-lg bg-[#0E0B16] text-white border border-[#9D4EDD] focus:outline-none focus:ring-2 focus:ring-[#FFB347] transition"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-[#9D4EDD] mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full p-3 rounded-lg bg-[#0E0B16] text-white border border-[#9D4EDD] focus:outline-none focus:ring-2 focus:ring-[#FFB347] transition"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block text-sm font-semibold text-[#9D4EDD] mb-2">
                            Message
                        </label>
                        <textarea
                            rows="5"
                            placeholder="Write your message..."
                            className="w-full p-3 rounded-lg bg-[#0E0B16] text-white border border-[#9D4EDD] focus:outline-none focus:ring-2 focus:ring-[#FFB347] transition resize-none"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-[#FFB347] text-[#0E0B16] py-3 rounded-full font-semibold text-lg hover:bg-[#ffca66] transition duration-300"
                    >
                        Send Message
                    </motion.button>
                </motion.form>
            </div>
        </section>
    );
};

export default ContactForm;
