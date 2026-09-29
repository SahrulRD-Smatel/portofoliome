"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

// Lazy load the 3D canvas — only on desktop
const SkillRobotCanvas = dynamic(() => import("./SkillRobotCanvas"), {
  ssr: false,
  loading: () => null,
});

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300 } }
};

const skillsData = [
  {
    category: "Back-End Architecture",
    skills: ["C#", "ASP.NET MVC", "ASP.NET Core", "PHP", "Laravel"],
  },
  {
    category: "Front-End Development",
    skills: ["React.js", "JavaScript", "TypeScript", "Tailwind CSS", "Alpine.js", "Vite"],
  },
  {
    category: "Database & Cloud",
    skills: ["MSSQL Server", "MySQL", "PostgreSQL", "Microsoft Azure", "Docker"],
  },
  {
    category: "Tools & Infrastructure",
    skills: ["Git & GitHub", "Postman", "Linux (Ubuntu)", "cPanel & Plesk", "Nginx", "WordPress", "REST APIs"],
  }
];

export default function SkillsSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      id="skills"
      className="relative min-h-screen py-16 sm:py-24 lg:py-32 bg-black text-white overflow-hidden"
    >
      {/* 3D Robot Background — only on desktop */}
      {!isMobile && (
        <div className="absolute inset-y-0 right-0 w-1/2 z-0 opacity-40 mix-blend-screen pointer-events-auto flex items-center justify-center">
          <SkillRobotCanvas />
        </div>
      )}

      {/* Mobile: subtle background pattern */}
      {isMobile && (
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "20px 20px"
            }}
          />
          <motion.div
            animate={{
              opacity: [0.02, 0.06, 0.02],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-1/3 right-0 w-48 h-48 rounded-full bg-cyan-500/10 blur-3xl"
          />
        </div>
      )}

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 relative z-10 pointer-events-none">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 sm:gap-6 lg:sticky lg:top-32 h-fit"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
            / EXPERTISE & STACK
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-1 sm:mb-2">
            Technical<br />
            Capabilities.
          </h2>
          <p className="text-gray-400 max-w-sm leading-relaxed font-light text-sm sm:text-base">
            A curated selection of programming languages, web frameworks, and backend architectures I leverage to engineer high-performance digital products.
          </p>
        </motion.div>

        {/* Right Column */}
        <div className="flex flex-col gap-8 sm:gap-10 lg:gap-12 pointer-events-auto">
          {skillsData.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-4 sm:gap-6 border-b border-white/10 pb-8 sm:pb-10 lg:pb-12 last:border-0"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg md:text-xl font-light text-gray-200 flex items-center gap-4">
                  {group.category === "Backend & Database" && (
                    <span className="text-white text-lg">→</span>
                  )}
                  {group.category}
                </h3>
                <span className="text-[10px] sm:text-xs font-mono text-gray-500 tracking-widest">
                  [ {group.skills.length.toString().padStart(2, '0')} ]
                </span>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-wrap gap-2 sm:gap-3"
              >
                {group.skills.map((skill) => (
                  <motion.span
                    variants={itemVariants}
                    key={skill}
                    className="relative px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-default border border-white/5 bg-white/5 text-gray-300 backdrop-blur-md overflow-hidden group hover:border-white/20 hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:-translate-y-1"
                  >
                    {/* Subtle sweeping gradient on hover */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                    <span className="relative z-10">{skill}</span>
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
