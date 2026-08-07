"use client";

import { motion } from "framer-motion";

export const experiences = [
  {
    id: 1,
    role: "Intern – Department IT Support",
    company: "PT. Info Solusindo Data Utama",
    period: "Mar 2025 - Jun 2025",
    description: "Engineered an enterprise-grade document approval and HRIS platform using Laravel 12, MySQL, and Tailwind CSS.",
    achievements: [
      "Built secure Role-Based Access Control (RBAC) supporting 14 user roles using Spatie Laravel Permission.",
      "Developed configurable multi-level approval workflows with approval chains and audit logging.",
      "Implemented Finance modules (Budget, PO, Invoice, Loans) and HR Core modules (Attendance, Leave).",
      "Implemented QR Code verification, PDF generation, and Excel import/export.",
      "Deployed and maintained the application on cPanel hosting."
    ]
  },
  {
    id: 2,
    role: "Freelance – Wordpress Developer & Designer",
    company: "Freelance",
    period: "Jan 2024",
    description: "Developed the corporate profile website for a national energy company with responsive design, optimised functionality, and WordPress-based CMS implementation, jawasatupower.com",
    achievements: [
      "WordPress implementation",
      "Search Engine Optimization (SEO)"
    ]
  },
  {
    id: 3,
    role: "Freelance – .Net Developer (Support & Maintenance)",
    company: "Lembaga Sertifikat Profesi (LSP P1)",
    period: "Jan 2023 - Jul 2023",
    description: "Assisted in the development and maintenance of a web-based certification platform using ASP.NET MVC and Razor Pages.",
    achievements: [
      "Worked with Microsoft SQL Server to manage and query relational data, including stored procedures.",
      "Contributed to UI enhancements using Razor view engine for better user experience.",
      "Performed regular server maintenance, deployment, troubleshooting, and monitoring.",
      "Collaborated with the IT team to ensure system reliability and resolve bugs."
    ]
  },
  {
    id: 4,
    role: "Intern – Junior Frontend Web Developer",
    company: "PT. Braincode Solution",
    period: "Dec 2020 - Mar 2021",
    description: "Supported the development of dynamic web applications using AngularJS.",
    achievements: [
      "Collaborated with the development team using GitLab for version control.",
      "Contributed to fixing UI bugs and improving user interface responsiveness.",
      "Gitlab and AngularJS integration"
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative min-h-screen py-32 bg-[#050505] text-white overflow-hidden"
    >
      <div className="container mx-auto px-8 max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-6xl md:text-7xl font-bold tracking-tight mb-24"
        >
          History.
        </motion.h2>

        <div className="relative border-l border-white/10 ml-6 md:ml-12 pl-12 md:pl-20 py-4 space-y-24">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline Node */}
              <motion.div 
                whileHover={{ scale: 1.1, backgroundColor: "#fff", color: "#000" }}
                className="absolute -left-[5.5rem] md:-left-[7.5rem] top-0 w-12 h-12 bg-[#050505] border border-white/20 rounded-xl flex items-center justify-center text-sm font-bold text-gray-400 z-10 transition-colors duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                {exp.id}
              </motion.div>

              {/* Content Box */}
              <motion.div 
                whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.03)" }}
                transition={{ duration: 0.3 }}
                className="p-6 -mt-6 rounded-2xl border border-transparent hover:border-white/5 transition-colors"
              >
                {/* Header */}
                <div className="mb-6">
                  <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase mb-3 block">
                    {exp.period}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                    {exp.role}
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base">
                    {exp.company}
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-4">
                  <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base max-w-3xl">
                    {exp.description}
                  </p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-inside space-y-2 mt-4 text-gray-400 font-light text-sm md:text-base">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
          
          {/* Subtle gradient line overlay for the timeline line */}
          <div className="absolute top-0 bottom-0 -left-[1px] w-[2px] bg-gradient-to-b from-transparent via-white/20 to-transparent -z-10" />
        </div>
      </div>
    </section>
  );
}
