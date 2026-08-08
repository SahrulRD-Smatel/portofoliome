"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center py-32 bg-[#fafafa] text-black"
    >
      <div className="container mx-auto px-8 grid lg:grid-cols-[2fr_3fr] gap-16 items-center">
        {/* Left Column: Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[400px] aspect-[4/5] bg-white rounded-[2rem] border border-gray-200 shadow-sm p-4">
            <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-gray-100">
              <Image
                src="/profile.png"
                alt="Sahrul Ramadhani"
                fill
                sizes="(max-width: 768px) 90vw, 400px"
                quality={100}
                className="object-cover object-top"
              />
            </div>

            {/* Floating GPA Card */}
            <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-white rounded-2xl shadow-xl border border-gray-100 flex items-center p-3 pr-6 gap-4">
              <div className="bg-black text-white p-3 rounded-xl flex-shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none mb-1">
                  3.44 GPA
                </span>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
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
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold leading-[1.1] tracking-tight text-[#111]">
              Crafting Modern & Scalable Web Applications Through{" "}
              <span className="underline decoration-2 underline-offset-8">
                Full-Stack Development
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-6 text-base text-gray-600 leading-relaxed font-light">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {[
              "Back-End Architecture (.NET, Laravel)",
              "Modern Front-End (React.js, Tailwind CSS)",
              "Database Management (SQL Server, MySQL)",
              "RESTful API Development & Integration",
            ].map((skill, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-black flex-shrink-0" />
                <span className="text-sm font-medium text-gray-800">{skill}</span>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <button 
              onClick={() => {
                document.querySelector('#projects')?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition-colors"
            >
              View My Work
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
