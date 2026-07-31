"use client";

import { motion } from "framer-motion";
import { Button, ButtonProps, buttonVariants } from "./button";
import { cn } from "@/utils/cn";
import Link from "next/link";

export interface ShinyButtonProps extends ButtonProps {
  href?: string;
}

export function ShinyButton({ children, className, href, variant = "default", size = "default", ...props }: ShinyButtonProps) {
  const innerContent = (
    <>
      <span className="relative z-10 flex items-center justify-center whitespace-nowrap gap-2">{children}</span>
      <motion.div
        className="absolute inset-0 z-0 h-full w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
    </>
  );

  const combinedClassName = cn("relative overflow-hidden group", className);

  if (href) {
    return (
      <Link href={href} className={cn(buttonVariants({ variant, size }), combinedClassName)} {...(props as any)}>
        {innerContent}
      </Link>
    );
  }

  return (
    <Button variant={variant} size={size} className={combinedClassName} {...props}>
      {innerContent}
    </Button>
  );
}
