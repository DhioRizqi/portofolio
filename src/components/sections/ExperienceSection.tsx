"use client";
import React from "react";
import { motion } from "framer-motion";
import { Timeline } from "@/components/ui/timeline";
import { Briefcase, GraduationCap, Calendar, Clock } from "lucide-react";
import type { Experience } from "@/types";

const defaultExperiences: Experience[] = [
  {
    id: "1",
    title: "Web Developer",
    company: "Freelance",
    type: "work",
    start_date: "2023-01-01",
    end_date: null,
    is_current: true,
    description: "Membangun berbagai aplikasi web untuk klien menggunakan Next.js, Laravel, dan berbagai teknologi modern.",
    sort_order: 0,
    created_at: "",
  },
  {
    id: "2",
    title: "Informatika",
    company: "Universitas XXX",
    type: "education",
    start_date: "2021-08-01",
    end_date: null,
    is_current: true,
    description: "Menempuh pendidikan di bidang Informatika dengan fokus pada pengembangan perangkat lunak dan kecerdasan buatan.",
    sort_order: 1,
    created_at: "",
  },
];

interface ExperienceSectionProps {
  experiences?: Experience[];
}

function ExperienceCard({ exp }: { exp: Experience }) {
  const startYear = new Date(exp.start_date).getFullYear();
  const endYear = exp.is_current ? "Present" : exp.end_date ? new Date(exp.end_date).getFullYear() : "";

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:border-white/20 transition-all duration-300">
      <div className="flex items-start gap-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
            exp.type === "work"
              ? "bg-[#408A71]/20 text-[#52B795]"
              : "bg-blue-500/20 text-blue-400"
          }`}
        >
          {exp.type === "work" ? <Briefcase size={18} /> : <GraduationCap size={18} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h4 className="text-white font-semibold text-base">{exp.title}</h4>
              <p className="text-white/60 text-sm mt-0.5">{exp.company}</p>
            </div>
            <div className="flex items-center gap-1.5 text-white/40 text-xs flex-shrink-0">
              {exp.is_current ? (
                <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                  <Clock size={10} />
                  Present
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <Calendar size={10} />
                  {startYear} — {endYear}
                </span>
              )}
            </div>
          </div>
          {exp.description && (
            <p className="text-white/50 text-sm mt-3 leading-relaxed">{exp.description}</p>
          )}
          <div className="flex items-center gap-2 mt-3">
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full border ${
                exp.type === "work"
                  ? "bg-[#408A71]/10 border-[#408A71]/20 text-[#52B795]"
                  : "bg-blue-500/10 border-blue-500/20 text-blue-300"
              }`}
            >
              {exp.type === "work" ? "Work" : "Education"}
            </span>
            <span className="text-white/40 text-xs">
              {startYear} — {endYear || startYear}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection({ experiences = defaultExperiences }: ExperienceSectionProps) {
  // Sort experiences ascending (oldest first, so newest is at bottom)
  const sortedExperiences = [...experiences].sort((a, b) => {
    return new Date(a.start_date).getTime() - new Date(b.start_date).getTime();
  });

  // Group by year
  const groupedExperiences: Record<string, Experience[]> = {};
  sortedExperiences.forEach((exp) => {
    const year = new Date(exp.start_date).getFullYear().toString();
    if (!groupedExperiences[year]) groupedExperiences[year] = [];
    groupedExperiences[year].push(exp);
  });

  const timelineData = Object.keys(groupedExperiences)
    .sort((a, b) => Number(a) - Number(b))
    .map((year) => ({
      title: year,
      content: (
        <div className="space-y-4">
          {groupedExperiences[year].map((exp) => (
            <ExperienceCard key={exp.id} exp={exp} />
          ))}
        </div>
      ),
    }));

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#408A71]/10 border border-[#408A71]/20 text-[#52B795] text-sm font-medium mb-6"
        >
          <Briefcase size={14} />
          Experience
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white"
        >
          My journey
        </motion.h2>
      </div>

      <Timeline data={timelineData} />
    </section>
  );
}
