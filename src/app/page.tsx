import { createClient } from "@/lib/supabase/server";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Home, User, Layers, FolderOpen, Briefcase, Mail } from "lucide-react";
import type { Project, Experience } from "@/types";

const navItems = [
  { name: "Home", link: "#home", icon: <Home size={14} /> },
  { name: "About", link: "#about", icon: <User size={14} /> },
  { name: "Skills", link: "#skills", icon: <Layers size={14} /> },
  { name: "Projects", link: "#projects", icon: <FolderOpen size={14} /> },
  { name: "Experience", link: "#experience", icon: <Briefcase size={14} /> },
  { name: "Contact", link: "#contact", icon: <Mail size={14} /> },
];

export default async function HomePage() {
  let projects: Project[] = [];
  let experiences: Experience[] = [];

  try {
    const supabase = await createClient();
    const [{ data: projectsData }, { data: experienceData }] = await Promise.all([
      supabase.from("projects").select("*").order("sort_order", { ascending: true }),
      supabase.from("experience").select("*").order("sort_order", { ascending: true }),
    ]);
    if (projectsData) projects = projectsData as Project[];
    if (experienceData) experiences = experienceData as Experience[];
  } catch {
    // Supabase not configured yet — use defaults from components
  }



  return (
    <main className="relative bg-zinc-900 min-h-screen">
      <FloatingNav navItems={navItems} />

      <HeroSection />

      {/* Divider bg transition */}
      <div className="relative bg-zinc-900">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences.length > 0 ? experiences : undefined} />
        <ContactSection />
      </div>
    </main>
  );
}
