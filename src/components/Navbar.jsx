import {React, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import '../index.css'
import { useState } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    return (
        <nav className="shadow flex items-center justify-between px-6 md:px-16 py-4 text-white top-0 fixed w-full z-10 drop-shadow-2xl ">
            {/* Logo */}
            <div className="text-2xl md:text-3xl font-extrabold cursor-pointer text-[#9D4EDD] hover:text-[#FFB347] transition-colors duration-300">
                My Portfolio
            </div>


            {/* Hamburger (Mobile) */}
            <button
                className="md:hidden text-white focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? "✖" : "☰"}
            </button>

            {/* Nav Links */}
            <ul
                className={`flex flex-col md:flex-row gap-6 md:gap-8 text-lg absolute md:static left-0 top-16 md:top-auto w-full md:w-auto bg-gray-800 md:bg-transparent p-6 md:p-0 transition-all duration-300 ${isOpen ? "block" : "hidden md:flex"
                    }`}
            >
                <li onClick={scrollToTop}>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `font-medium scale-125 ${isActive ? "text-yellow-400" : "text-white"}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        Home
                    </NavLink>
                </li>
                <li onClick={scrollToTop}>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            `font-medium ${isActive ? "text-yellow-400" : "text-white"}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        About
                    </NavLink>
                </li>
                <li onClick={scrollToTop}>
                    <NavLink
                        to="/projects"
                        className={({ isActive }) =>
                            `font-medium ${isActive ? "text-yellow-400" : "text-white"}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        Projects
                    </NavLink>
                </li>
                <li onClick={scrollToTop}>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            `font-medium ${isActive ? "text-yellow-400" : "text-white"}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar
