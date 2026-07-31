"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative min-h-screen pt-32 pb-12 bg-white text-black flex flex-col justify-between"
    >
      <div className="container mx-auto px-8 grid lg:grid-cols-2 gap-16 mb-24">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-12"
        >
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-6 block">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-[#111] mb-6">
            Let's build<br />
            <span className="text-gray-400">something great.</span>
          </h2>
            <p className="text-gray-500 max-w-sm leading-relaxed">
              Drop a message instantly using the form or reach out directly through any of my official channels listed below.
            </p>
          </div>

          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-4 block">
              Connect Elsewhere
            </span>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:sahrul.r.dhani@gmail.com" className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors font-medium text-sm">
                <Mail className="w-4 h-4" />
                Email ↗
              </a>
              <a href="https://www.linkedin.com/in/sahrul-ramadhani113" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors font-medium text-sm">
                <FaLinkedin className="w-4 h-4" />
                LinkedIn ↗
              </a>
              <a href="https://github.com/SahrulRD-Smatel" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors font-medium text-sm">
                <FaGithub className="w-4 h-4" />
                GitHub ↗
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 transition-all placeholder:text-gray-400"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 transition-all placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                Subject
              </label>
              <input
                type="text"
                placeholder="Project Discussion"
                className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Tell me about your project details..."
                className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 transition-all placeholder:text-gray-400 resize-none"
              />
            </div>

            <div className="mt-2">
              <button
                type="submit"
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-black text-white font-medium hover:bg-gray-800 transition-colors"
              >
                Send Message
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-8 border-t border-gray-100 pt-8 mt-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-400 font-medium">
          © 2026 Sahrul Ramadhani. All rights reserved.
        </p>
        <p className="text-xs text-gray-400 font-medium">
          Based in Indonesia <span className="text-gray-300 mx-2">|</span> GMT+7
        </p>
      </div>
    </section>
  );
}
