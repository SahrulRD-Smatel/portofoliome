"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Download, X } from "lucide-react";

import RobotCanvas from "@/components/RobotCanvas";

export default function HomeSection() {
  const [isCVOpen, setIsCVOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black text-white"
    >
      {/* 3D Robot Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <RobotCanvas />
      </div>

      <div className="container mx-auto px-8 relative z-10 pointer-events-none flex flex-col justify-center min-h-[80vh]">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 50, x: -50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start gap-6"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-pulse" />
            Junior Full Stack Developer
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            Sahrul <br />
            <span className="text-[#a1a1aa]">Ramadhani</span>
          </h1>

          {/* Description */}
          <p className="text-base md:text-lg text-[#a1a1aa] max-w-lg leading-relaxed">
            Building full-stack web applications with{" "}
            <span className="text-white font-medium">
              .NET, Laravel, and React.js.
            </span>
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-8 pointer-events-auto">
            <button
              onClick={() => setIsCVOpen(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors"
            >
              <Eye className="w-4 h-4" />
              View CV
            </button>
            <a
              href="/cv-sahrul ramadhani.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <button
              onClick={() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              Contact Me
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold tracking-widest text-[#a1a1aa] uppercase">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ y: [-24, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-transparent via-white to-transparent"
          />
        </div>
      </motion.div>

      {/* CV Modal */}
      <AnimatePresence>
        {isCVOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl h-[85vh] bg-[#1a1a1a] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-white/10"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/50">
                <h3 className="font-semibold text-white text-sm tracking-widest uppercase">Curriculum Vitae</h3>
                <div className="flex items-center gap-4">
                  <a href="/cv-sahrul ramadhani.pdf" download className="text-gray-400 hover:text-white transition-colors">
                    <Download className="w-4 h-4" />
                  </a>
                  <button onClick={() => setIsCVOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-[#222] p-4 sm:p-8 overflow-y-auto flex justify-center">
                <iframe
                  src="/cv-sahrul ramadhani.pdf"
                  className="w-full max-w-4xl h-full bg-white rounded shadow-lg border-0"
                  title="CV Sahrul Ramadhani"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
