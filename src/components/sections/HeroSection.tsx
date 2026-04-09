"use client";
import React from "react";
import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { ArrowDown, Mail, Download } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden bg-transparent"
    >
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      {/* Social links */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="fixed left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50 hidden lg:flex"
      >
        {[
          { icon: IconBrandGithub, href: "https://github.com/dhiorizqi", label: "GitHub" },
          { icon: IconBrandLinkedin, href: "https://linkedin.com/in/dhiorizqi", label: "LinkedIn" },
          { icon: Mail, href: "mailto:dhioputra234@gmail.com", label: "Email" },
        ].map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 hover:border-white/40 transition-all duration-200 hover:scale-110"
          >
            <Icon size={16} />
          </a>
        ))}
        <div className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent mx-auto mt-2" />
      </motion.div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          Hi, my name is <EncryptedText text="Dhio Rizqi." className="text-white" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I&apos;m a web developer who wants to build web applications that{" "}
          <span className="text-white/90 font-medium">
            make other people&apos;s lives easier.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 bg-[#408A71] hover:bg-[#326B57] text-white font-semibold rounded-full transition-all duration-200 shadow-lg shadow-[#408A71]/30 hover:shadow-[#408A71]/50 hover:scale-105"
          >
            View My Work
          </button>
          <a
            href="/cv.pdf"
            download="CV_Dhio_Rizqi.pdf"
            className="group relative h-[56px] w-[200px] flex items-center justify-center overflow-hidden bg-white/10 hover:bg-[#408A71] border border-white/20 hover:border-transparent text-white font-semibold rounded-full transition-all duration-300 backdrop-blur-sm hover:shadow-lg hover:shadow-[#408A71]/30 hover:scale-105"
          >
            <span className="absolute transition-transform duration-300 group-hover:-translate-y-16">
              Contact Me
            </span>
            <span className="absolute translate-y-16 transition-transform duration-300 group-hover:translate-y-0 flex items-center gap-2">
              <Download size={18} /> Download CV
            </span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
