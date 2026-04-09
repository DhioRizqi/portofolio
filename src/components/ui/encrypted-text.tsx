"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const chars = "-_~`!@#$%^&*()+=[]{}|;:,.<>?/0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const EncryptedText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const [displayText, setDisplayText] = useState("");
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let interval: any;
    let iteration = 0;

    if (isHovering) {
      interval = setInterval(() => {
        setDisplayText((current) =>
          current
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
        }

        iteration += 1 / 3;
      }, 30);
    } else {
      setDisplayText(text);
    }

    return () => clearInterval(interval);
  }, [isHovering, text]);

  // Handle the initial animation automatically
  useEffect(() => {
    // Generate initial scrambled string
    const scrambled = text
      .split("")
      .map(() => chars[Math.floor(Math.random() * chars.length)])
      .join("");
    setDisplayText(scrambled);
    
    const timeout1 = setTimeout(() => {
      setIsHovering(true);
    }, 500);

    const timeout2 = setTimeout(() => {
      setIsHovering(false);
    }, 500 + text.length * 120);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, [text]);

  return (
    <motion.span
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={cn("inline cursor-default", className)}
    >
      {displayText}
    </motion.span>
  );
};
