"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/utils/cn";

interface TextSegment {
  text: string;
  className?: string;
}

interface TextRevealProps {
  segments: TextSegment[];
  className?: string;
  delay?: number;
}

export function TextReveal({ segments, className, delay = 0 }: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: delay * i },
    }),
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={cn("flex flex-wrap justify-center", className)}
    >
      {segments.map((segment, segmentIndex) => (
        <span key={segmentIndex} className={segment.className}>
          {segment.text.split(" ").map((word, wordIndex) => (
            <motion.span variants={child} key={`${segmentIndex}-${wordIndex}`} className="mr-[0.3em] inline-block">
              {word}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
}
