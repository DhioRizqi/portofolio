"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { X } from "lucide-react";
import { Project } from "@/types";

interface ExpandableCardProps {
  projects: Project[];
}

export function ExpandableCard({ projects }: ExpandableCardProps) {
  const [active, setActive] = useState<Project | boolean | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(false);
      }
    }

    if (active && typeof active === "object") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active && typeof active === "object" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 h-full w-full z-10"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active && typeof active === "object" ? (
          <div className="fixed inset-0 grid place-items-center z-[100]">
            <motion.button
              key={`button-${active.title}-${id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              className="flex absolute top-2 right-2 lg:hidden items-center justify-center bg-white rounded-full h-6 w-6"
              onClick={() => setActive(null)}
            >
              <X className="w-4 h-4 text-black" />
            </motion.button>
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="w-full max-w-[500px] h-full md:h-fit md:max-h-[90%] flex flex-col bg-white dark:bg-neutral-900 sm:rounded-3xl overflow-hidden"
            >
              <motion.div layoutId={`image-${active.title}-${id}`}>
                <img
                  src={active.image_url || "/images/projects/placeholder.jpg"}
                  alt={active.title}
                  className="w-full h-80 lg:h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-top"
                />
              </motion.div>

              <div>
                <div className="flex justify-between items-start p-4">
                  <div className="">
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="font-bold text-neutral-700 dark:text-neutral-200"
                    >
                      {active.title}
                    </motion.h3>
                    <motion.div
                      layoutId={`stack-${active.title}-${id}`}
                      className="text-neutral-600 dark:text-neutral-400 text-sm flex gap-2 flex-wrap mt-2"
                    >
                      {active.tech_stack?.map((tech, idx) => (
                        <span key={idx} className="bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </motion.div>
                  </div>

                  <a
                    href={active.live_url || active.github_url || "#"}
                    target={active.live_url || active.github_url ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!active.live_url && !active.github_url) {
                        e.preventDefault();
                        alert("Untuk saat ini belum ada atau belum ditambahkan");
                      }
                    }}
                    className="px-4 py-3 text-sm rounded-full font-bold bg-emerald-500 text-white text-center hover:bg-emerald-600 transition-colors shrink-0"
                  >
                    Visit
                  </a>
                </div>
                <div className="pt-4 relative px-4">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-neutral-600 text-xs md:text-sm lg:text-base h-40 md:h-fit pb-10 flex flex-col items-start gap-4 overflow-auto dark:text-neutral-400"
                  >
                    {active.description || "No description provided."}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <ul className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-10">
        {projects.map((project) => (
          <motion.div
            layoutId={`card-${project.title}-${id}`}
            key={`card-${project.title}-${id}`}
            onClick={() => setActive(project)}
            className="p-4 flex flex-col justify-between hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-2xl cursor-pointer bg-neutral-900 border border-white/[0.1] transition-colors"
          >
            <div className="flex gap-4 flex-col w-full h-full">
              <motion.div layoutId={`image-${project.title}-${id}`}>
                <img
                  src={project.image_url || "/images/projects/placeholder.jpg"}
                  alt={project.title}
                  className="aspect-video w-full rounded-xl object-cover object-top"
                />
              </motion.div>
              <div className="flex flex-col">
                <motion.h3
                  layoutId={`title-${project.title}-${id}`}
                  className="font-medium text-neutral-800 dark:text-neutral-200 mb-2 truncate"
                >
                  {project.title}
                </motion.h3>
                <div className="flex items-center gap-2 mt-auto text-emerald-500 text-xs font-semibold">
                  Click to view details
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </ul>
    </>
  );
}
