"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type FramerWrapperProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function FramerWrapper({ children, className, delay = 0 }: FramerWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
