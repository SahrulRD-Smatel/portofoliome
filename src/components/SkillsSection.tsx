"use client";

import { motion } from "framer-motion";
import SkillRobotCanvas from "./SkillRobotCanvas";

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
  return (
    <section
      id="skills"
      className="relative min-h-screen py-32 bg-black text-white overflow-hidden"
    >
      {/* 3D Robot Background (Visible primarily on Desktop right side) */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-1/2 z-0 opacity-40 mix-blend-screen pointer-events-auto flex items-center justify-center">
        <SkillRobotCanvas />
      </div>

      <div className="container mx-auto px-8 grid lg:grid-cols-2 gap-16 relative z-10 pointer-events-none">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 lg:sticky lg:top-32 h-fit"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
            / EXPERTISE & STACK
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-2">
            Technical<br />
            Capabilities.
          </h2>
          <p className="text-gray-400 max-w-sm leading-relaxed font-light">
            A curated selection of programming languages, web frameworks, and backend architectures I leverage to engineer high-performance digital products.
          </p>
        </motion.div>

        {/* Right Column */}
        <div className="flex flex-col gap-12 pointer-events-auto">
          {skillsData.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-6 border-b border-white/10 pb-12 last:border-0"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg md:text-xl font-light text-gray-200 flex items-center gap-4">
                  {group.category === "Backend & Database" && (
                    <span className="text-white text-lg">→</span>
                  )}
                  {group.category}
                </h3>
                <span className="text-xs font-mono text-gray-500 tracking-widest">
                  [ {group.skills.length.toString().padStart(2, '0')} ]
                </span>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="flex flex-wrap gap-3"
              >
                {group.skills.map((skill) => (
                  <motion.span
                    variants={itemVariants}
                    key={skill}
                    className="relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-default border border-white/5 bg-white/5 text-gray-300 backdrop-blur-md overflow-hidden group hover:border-white/20 hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:-translate-y-1"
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
