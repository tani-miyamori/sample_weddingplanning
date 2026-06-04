"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** 立ち上がりの遅延（秒） */
  delay?: number;
  className?: string;
  /** 立ち上がる方向 */
  y?: number;
};

/**
 * whileInView でふわっと立ち上がる共通フェードラッパ。
 * 上品にゆっくり、reduced-motion 時は即時表示。
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  y = 28,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
