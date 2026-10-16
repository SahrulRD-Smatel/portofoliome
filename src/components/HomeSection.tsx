"use client";

import { useState, useEffect } from "react";
import { useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Eye, Download, X } from "lucide-react";
import dynamic from "next/dynamic";

// Lazy load the cinematic 3D canvas — only on desktop
import Typewriter from "@/components/Typewriter";

const CinematicCanvas = dynamic(() => import("@/components/CinematicCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function HomeSection() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "200px 0px 200px 0px" }); // Keep rendered a bit before/after scrolling

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center pt-16 lg:pt-20 overflow-hidden bg-black text-white"
    >
      {/* Cinematic 3D Background — always mounted to prevent WebGL context recreation pop-in. R3F handles off-screen optimization natively. */}
      {!isMobile && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          className="absolute inset-0 z-0 flex items-center justify-center"
        >
          <CinematicCanvas />
        </motion.div>
      )}

      {/* Cinematic vignette + readability gradients */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-full lg:w-3/4 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Mobile: lightweight animated background instead of 3D */}
      {isMobile && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
          {/* Subtle animated orbs for mobile */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.1, 0.05],
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.03, 0.08, 0.03],
            }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-violet-600/10 blur-3xl"
          />
          {/* Dot grid pattern for visual interest */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "24px 24px"
            }}
          />
        </div>
      )}

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10 pointer-events-none flex flex-col justify-center min-h-[80vh]">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 50, x: -50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start gap-4 sm:gap-5 lg:gap-6"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs font-medium tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_2px_rgba(34,211,238,0.8)]" />
            Full-Stack Developer · Cloud
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            Sahrul <br />
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              Ramadhani
            </span>
          </h1>

          {/* Typewriter roles — the "alive" centerpiece */}
          <div className="text-base sm:text-lg md:text-xl font-medium tracking-wide text-cyan-300/90 h-7 sm:h-8">
            <span className="text-[#a1a1aa] font-normal">I&apos;m a </span>
            <Typewriter
              words={["Full-Stack Developer", "Cloud Engineer", "Web Developer"]}
              className="font-semibold"
            />
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg text-[#a1a1aa] max-w-lg leading-relaxed">
            Building full-stack web applications with{" "}
            <span className="text-white font-medium">
              .NET, Laravel, and React.js
            </span>{" "}
            — shipped on cloud infrastructure.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mt-4 sm:mt-6 lg:mt-8 pointer-events-auto w-full sm:w-auto">
            <button
              onClick={() => setIsCVOpen(true)}
              className="flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors text-sm sm:text-base"
            >
              <Eye className="w-4 h-4" />
              View CV
            </button>
            <a
              href="/cv-sahrul ramadhani.pdf"
              download
              className="flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10 text-sm sm:text-base"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <button
              onClick={() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center px-5 sm:px-6 py-3 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm text-sm sm:text-base"
            >
              Contact Me
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator — hidden on very small screens */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hidden sm:flex"
      >
        <span className="text-[10px] font-bold tracking-widest text-[#a1a1aa] uppercase">
          Scroll
        </span>
        <div className="w-[1px] h-10 sm:h-12 bg-white/10 relative overflow-hidden">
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
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-8 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl h-[90vh] sm:h-[85vh] bg-[#1a1a1a] rounded-xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-white/10"
            >
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-black/50">
                <h3 className="font-semibold text-white text-xs sm:text-sm tracking-widest uppercase">Curriculum Vitae</h3>
                <div className="flex items-center gap-3 sm:gap-4">
                  <a href="/cv-sahrul ramadhani.pdf" download className="text-gray-400 hover:text-white transition-colors">
                    <Download className="w-4 h-4" />
                  </a>
                  <button onClick={() => setIsCVOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-[#222] p-2 sm:p-4 md:p-8 overflow-y-auto flex justify-center">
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
