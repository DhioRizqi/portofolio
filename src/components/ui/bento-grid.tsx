"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React, { useState } from "react";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-3xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-zinc-900 bg-white border border-white/10 dark:border-white/[0.06] flex flex-col space-y-4 overflow-hidden",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-2 transition duration-200">
        {icon}
        <div className="font-sans font-bold text-white dark:text-neutral-200 mb-2 mt-2">
          {title}
        </div>
        <div className="font-sans font-normal text-white/60 dark:text-neutral-300 text-xs">
          {description}
        </div>
      </div>
    </div>
  );
};

// Text hover effect for bio paragraph
export const TextHoverEffect = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const [hoveredWord, setHoveredWord] = useState<number | null>(null);
  const words = text.split(" ");

  return (
    <p className={cn("leading-relaxed", className)}>
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <motion.span
            className="inline-block cursor-default"
            onHoverStart={() => setHoveredWord(idx)}
            onHoverEnd={() => setHoveredWord(null)}
            animate={{
              color:
                hoveredWord === idx
                  ? "#408A71"
                  : hoveredWord !== null && Math.abs(hoveredWord - idx) === 1
                  ? "#52B795"
                  : hoveredWord !== null && Math.abs(hoveredWord - idx) === 2
                  ? "#78C9A9"
                  : "rgba(255,255,255,0.7)",
              scale: hoveredWord === idx ? 1.05 : 1,
            }}
            transition={{ duration: 0.1 }}
          >
            {word}
          </motion.span>
          {idx < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </p>
  );
};
