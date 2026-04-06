"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

type SectionRevealProps = PropsWithChildren<{
  delay?: number;
  y?: number;
  x?: number;
}>;

export const SectionReveal = ({
  children,
  delay = 0,
  y = 45,
  x = 0,
}: SectionRevealProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale: 0.985, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
};
