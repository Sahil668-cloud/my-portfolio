import React from "react"
import { NavLink } from "react-router-dom"
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiFacebook } from "react-icons/fi"


const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    return (
        <footer className="text-[#F8F9FA] py-12 px-6 md:px-20">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                {/* Logo / Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-[#9D4EDD]">My Portfolio</h2>
                    <p className="text-gray-400 mt-3 text-sm">
                        Building creative and modern web experiences with clean code and passion.
                    </p>
                </div>

                {/* Navigation */}
                <div>
                    <h3 className="text-xl font-semibold text-[#FFB347] mb-4">Navigation</h3>
                    <ul className="space-y-2">
                        <li onClick={scrollToTop}>
                            <NavLink to="/" className="hover:text-[#9D4EDD] transition">
                                Home
                            </NavLink>
                        </li>
                        <li onClick={scrollToTop}>
                            <NavLink to="/about" className="hover:text-[#9D4EDD] transition">
                                About
                            </NavLink>
                        </li>
                        <li onClick={scrollToTop}>
                            <NavLink to="/projects" className="hover:text-[#9D4EDD] transition">
                                Projects
                            </NavLink>
                        </li>
                        <li onClick={scrollToTop}>
                            <NavLink to="/contact" className="hover:text-[#9D4EDD] transition">
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-xl font-semibold text-[#FFB347] mb-4">Contact</h3>
                    <p className="text-gray-300 text-sm">Email:</p>
                    <a
                        href="https://mail.google.com/mail/u/0/#inbox?compose=CllgCJqSvjNSRmsgPkmvpQkhvSDHvkcNkdZWmtTswvXzNcDVTHLqWTTZGQRVVsKfrgTbhbQgvSq" target="_blank"
                        className="text-[#9D4EDD] hover:underline text-sm"
                    >
                        SahilCodeProgramming@gmail.com
                    </a>

                    {/* Social Links */}
                    <div className="flex gap-4 mt-4">
                        <a href="http://github.com/sahil668-cloud/" target="_blank" rel="noopener noreferrer">
                            <FiGithub size={22} className="hover:text-[#FFB347] transition" />
                        </a>
                        <a href="https://www.linkedin.com/in/sahil-590957365/" target="_blank" rel="noopener noreferrer">
                            <FiLinkedin size={22} className="hover:text-[#9d4edd] transition" />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                            <FiTwitter size={22} className="hover:text-[#FFB347] transition" />
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <FiInstagram size={22} className="hover:text-[#9d4edd] transition" />
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                            <FiFacebook size={22} className="hover:text-[#FFB347] transition" />
                        </a>
                    </div>
                </div>

                {/* Quick CTA */}
                <div>
                    <h3 className="text-xl font-semibold text-[#FFB347] mb-4">Let’s Connect</h3>
                    <NavLink
                        to="/contact"
                        className="bg-[#FFB347] text-[#0E0B16] px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#ffca66] transition duration-300"
                    >
                        Hire Me
                    </NavLink>

                    {/* Newsletter */}
                    <form className="mt-6 flex flex-col gap-3">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-4 py-2 rounded-full bg-[#1A1A2E] border border-[#9D4EDD] text-sm focus:outline-none focus:ring-2 focus:ring-[#9D4EDD] flex-1"
                        />
                        <button
                            type="submit"
                            className="bg-[#9D4EDD] hover:bg-[#7d3ac9] transition text-white px-6 py-2 rounded-full text-sm font-semibold"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            {/* Bottom line */}
            <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
                © {new Date().getFullYear()} My Portfolio. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer
