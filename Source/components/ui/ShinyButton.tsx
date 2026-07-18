"use client";

import { motion } from "framer-motion";
import { Button, ButtonProps } from "./button";
import { cn } from "@/utils/cn";

export function ShinyButton({ children, className, ...props }: ButtonProps) {
  return (
    <Button
      {...props}
      className={cn(
        "relative overflow-hidden group",
        className
      )}
    >
      <span className="relative z-10 flex items-center justify-center whitespace-nowrap gap-2">{children}</span>
      <motion.div
        className="absolute inset-0 z-0 h-full w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
    </Button>
  );
}
