"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center py-16 sm:py-24 lg:py-32 bg-[#fafafa] text-black"
    >
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 sm:gap-12 lg:gap-16 items-center">
        {/* Left Column: Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px] aspect-[4/5] bg-white rounded-[1.5rem] sm:rounded-[2rem] border border-gray-200 shadow-sm p-3 sm:p-4">
            <div className="relative w-full h-full rounded-[1rem] sm:rounded-[1.5rem] overflow-hidden bg-gray-100">
              <Image
                src="/profile.webp?v=3"
                alt="Sahrul Ramadhani"
                fill
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 340px, 400px"
                quality={75}
                className="object-cover object-top"
                loading="lazy"
              />
            </div>

            {/* Floating GPA Card */}
            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-4 lg:-right-12 bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-100 flex items-center p-2.5 sm:p-3 pr-4 sm:pr-6 gap-3 sm:gap-4">
              <div className="bg-black text-white p-2 sm:p-3 rounded-lg sm:rounded-xl flex-shrink-0">
                <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-bold leading-none mb-0.5 sm:mb-1">
                  3.44 GPA
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  Informatics Student
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col gap-5 sm:gap-6 lg:gap-8"
        >
          <div className="flex flex-col gap-3 sm:gap-4">
            <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
              About Me
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.1] tracking-tight text-[#111]">
              Crafting Modern & Scalable Web Applications Through{" "}
              <span className="underline decoration-2 underline-offset-8">
                Full-Stack Development
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:gap-6 text-sm sm:text-base text-gray-600 leading-relaxed font-light">
            <p>
              Hello! I am an <strong className="font-semibold text-black">Informatics Engineering student at Universitas Pamulang</strong> (Current GPA <strong className="font-semibold text-black">3.44</strong>). I am a passionate Junior Full Stack Developer with a strong foundation in both server-side architecture and modern front-end interfaces.
            </p>
            <p>
              I thrive on bridging the gap between back-end data systems and user-facing experiences. My technical focus lies in building <strong className="font-semibold text-black">secure APIs, robust databases with .NET & Laravel</strong>, and crafting <strong className="font-semibold text-black">interactive UIs with React.js</strong>. I am constantly learning and adapting to new technologies to build complete, scalable solutions.
            </p>
            <p>
              I take pride in writing clean, maintainable code and I am highly eager to bring my skills to real-world projects. Let's connect to discuss how we can turn your ideas into a scalable digital reality!
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-1 sm:mt-2">
            {[
              "Back-End Architecture (.NET, Laravel)",
              "Modern Front-End (React.js, Tailwind CSS)",
              "Database Management (SQL Server, MySQL)",
              "RESTful API Development & Integration",
            ].map((skill, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-3">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-black flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-gray-800">{skill}</span>
              </div>
            ))}
          </div>

          <div className="mt-2 sm:mt-4">
            <button
              onClick={() => {
                document.querySelector('#projects')?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition-colors text-sm sm:text-base w-full sm:w-auto justify-center sm:justify-start"
            >
              View My Work
              <ArrowRight className="w-4 h-4 ml-1 sm:ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
