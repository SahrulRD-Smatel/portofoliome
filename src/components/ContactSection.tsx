"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE",
          ...formData,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        
        // Reset success state after 5 seconds
        setTimeout(() => {
          setStatus("idle");
        }, 5000);
      } else {
        setStatus("error");
        setErrorMessage(result.message || "Something went wrong.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("An error occurred. Please try again later.");
    }
  };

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
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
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
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project details..."
                className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 transition-all placeholder:text-gray-400 resize-none"
              />
            </div>

            <div className="mt-2 flex flex-col gap-4">
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-medium transition-colors w-full md:w-auto self-start ${
                  status === "success" ? "bg-green-600" : "bg-black hover:bg-gray-800 disabled:opacity-50"
                }`}
              >
                {status === "loading" ? "Sending..." : status === "success" ? "Message Sent!" : "Send Message"}
                {status !== "loading" && status !== "success" && <ArrowRight className="w-4 h-4 ml-1" />}
              </button>
              
              {status === "success" && (
                <p className="text-sm font-medium text-green-600">
                  Thank you! Your message has been successfully sent. I will get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm font-medium text-red-600">
                  {errorMessage}
                </p>
              )}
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
