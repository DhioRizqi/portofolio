"use client";
import React from "react";
import { motion } from "framer-motion";
import { BentoGrid, BentoGridItem, TextHoverEffect } from "@/components/ui/bento-grid";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import {
  Sparkles,
  User,
} from "lucide-react";
import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#408A71]/10 border border-[#408A71]/20 text-[#52B795] text-sm font-medium mb-6"
        >
          <User size={14} />
          About Me
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white"
        >
          A little about{" "}
          <span className="text-[#52B795]">
            myself
          </span>
        </motion.h2>
      </div>

      {/* Bento Grid */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="max-w-7xl mx-auto"
      >
        <div className="flex flex-col items-center gap-12">
          <div className="w-full max-w-sm mx-auto">
            <CardContainer className="inter-var w-full h-[500px] p-0" containerClassName="py-0">
              <CardBody className="relative group/card w-full h-full min-h-[500px] flex flex-col items-center justify-end overflow-hidden rounded-3xl border border-white/10">
                <Image 
                  src="/profil.png" 
                  alt="Dhio Rizqi" 
                  fill 
                  className="object-cover object-center transition-transform duration-500 group-hover/card:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/20 to-transparent" />
                
                <CardItem translateZ="40" className="relative z-10 w-full text-center mt-auto pb-1">
                  <h3 className="font-bold text-2xl text-white">Dhio Rizqi</h3>
                </CardItem>
                <CardItem translateZ="30" className="relative z-10 w-full text-center pb-6">
                  <p className="text-[#52B795] text-sm font-medium">Web Developer</p>
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>

          <div className="w-full max-w-3xl">
            <BentoGridItem
              className="bg-gradient-to-br from-zinc-900 to-zinc-800 border-white/10"
              title={
                <span className="flex items-center gap-2 text-white text-lg font-bold">
                  <Sparkles size={18} className="text-[#52B795]" />
                  Who am I?
                </span>
              }
              description={
                <TextHoverEffect
                  text="I'm Dhio Rizqi Novan Saputra, an Informatics student at UPN 'Veteran' East Java, focused on Web Development and Data Analytics. I've built end-to-end web applications using PHP, Laravel, and Python, and completed 15+ freelance projects ranging from web apps and UI/UX design to deep learning-based data classification. I believe technology should create real impact for people and that drives everything I build."
                  className="text-sm md:text-base text-white/60 leading-relaxed text-justify"
                />
              }
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
