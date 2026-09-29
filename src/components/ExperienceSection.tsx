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
      className="relative min-h-screen py-16 sm:py-24 lg:py-32 bg-[#050505] text-white overflow-hidden"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-12 sm:mb-16 lg:mb-24"
        >
          History.
        </motion.h2>

        <div className="relative border-l border-white/10 ml-4 sm:ml-6 md:ml-12 pl-6 sm:pl-8 md:pl-12 lg:pl-20 py-4 space-y-12 sm:space-y-16 lg:space-y-24">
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
                className="absolute -left-[2.8rem] sm:-left-[3.5rem] md:-left-[5.5rem] lg:-left-[7.5rem] top-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[#050505] border border-white/20 rounded-lg sm:rounded-xl flex items-center justify-center text-xs sm:text-sm font-bold text-gray-400 z-10 transition-colors duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                {exp.id}
              </motion.div>

              {/* Content Box */}
              <motion.div 
                whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.03)" }}
                transition={{ duration: 0.3 }}
                className="p-3 sm:p-4 md:p-6 -mt-4 sm:-mt-6 rounded-xl sm:rounded-2xl border border-transparent hover:border-white/5 transition-colors"
              >
                {/* Header */}
                <div className="mb-4 sm:mb-6">
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] text-gray-500 uppercase mb-2 sm:mb-3 block">
                    {exp.period}
                  </span>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 sm:mb-2">
                    {exp.role}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm md:text-base">
                    {exp.company}
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-gray-400 leading-relaxed font-light text-xs sm:text-sm md:text-base max-w-3xl">
                    {exp.description}
                  </p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-outside ml-4 space-y-1.5 sm:space-y-2 mt-3 sm:mt-4 text-gray-400 font-light text-xs sm:text-sm md:text-base">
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
