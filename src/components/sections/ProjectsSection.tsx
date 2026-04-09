"use client";
import React from "react";
import { motion } from "framer-motion";
import { FolderOpen } from "lucide-react";
import { ExpandableCard } from "@/components/ui/expandable-card";
import { Project } from "@/types";

interface ProjectsSectionProps {
  projects?: Project[];
}

export function ProjectsSection({ projects = [] }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto pt-24 pb-4 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#408A71]/10 border border-[#408A71]/20 text-[#52B795] text-sm font-medium mb-6"
        >
          <FolderOpen size={14} />
          Portfolio Projects
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white"
        >
          Things I&apos;ve built
        </motion.h2>
      </div>

      <div className="mt-12 px-4">
        {projects.length > 0 ? (
          <ExpandableCard projects={projects} />
        ) : (
          <div className="text-center text-neutral-400 py-20">
            No projects available. Add some projects to get started.
          </div>
        )}
      </div>
    </section>
  );
}
