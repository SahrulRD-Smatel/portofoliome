"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple intersection logic based on scroll position
      const sections = navItems.map((item) => document.getElementById(item.href.substring(1)));
      let currentActive = "Home";
      
      sections.forEach((section) => {
        if (section) {
          const sectionTop = section.offsetTop;
          if (window.scrollY >= sectionTop - 100) {
            currentActive = section.id.charAt(0).toUpperCase() + section.id.slice(1);
          }
        }
      });
      
      setActive(currentActive);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="flex-1">
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-widest text-black"
          >
            S.R.D
          </motion.div>
        )}
      </div>

      <div
        className={`flex items-center gap-2 rounded-full px-6 py-2 transition-all duration-300 ${
          scrolled ? "bg-white" : "bg-white/10 backdrop-blur-md"
        }`}
      >
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              active === item.name
                ? scrolled ? "text-white bg-black" : "text-white bg-black"
                : scrolled ? "text-gray-500 hover:text-black" : "text-gray-300 hover:text-white"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <div className="flex-1 flex justify-end">
        <button
          onClick={() => {
            document.querySelector('#contact')?.scrollIntoView({ behavior: "smooth" });
          }}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            scrolled
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-transparent border border-white/30 text-white hover:bg-white hover:text-black"
          }`}
        >
          Connect
        </button>
      </div>
    </motion.nav>
  );
}
