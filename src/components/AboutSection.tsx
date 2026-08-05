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
                  Informatics Grad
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
              Building High-Performance Applications Through{" "}
              <span className="underline decoration-2 underline-offset-8">
                Back-End Architecture
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-6 text-base text-gray-600 leading-relaxed font-light">
            <p>
              I am an <strong className="font-semibold text-black">Informatics Engineering graduate from Universitas Pamulang</strong> (graduating with a <strong className="font-semibold text-black">3.44 GPA</strong>). Hello! I am a Software Developer with a strong focus on Back-End architecture and automated workflow systems.
            </p>
            <p>
              While I am capable of handling Full-Stack tasks, my true expertise lies in building <strong className="font-semibold text-black">secure APIs, high-performance server-side logic, and robust database structures</strong>. My front-end work focuses on component logic and API integration rather than UI/UX design from scratch.
            </p>
            <p>
              I write clean, maintainable, and well-documented code that aligns with your business goals. Let's connect to discuss how we can turn your requirements into a scalable digital solution!
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            {[
              "Back-End (.NET Core, PHP Laravel, Microservices)",
              "Databases (SQL Server, PostgreSQL, MySQL)",
              "RESTful API Development & Architecture",
              "Front-End Integration (React.js, TSX, JS)",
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
