"use client";

import { motion, useReducedMotion } from "framer-motion";

type RibbonFlowProps = {
  /** "section" = セクション境界用の横切るリボン / "ambient" = 背景レイヤー用 */
  variant?: "section" | "ambient";
  className?: string;
};

/**
 * シルクのウェディングドレスが風に舞うような、滑らかに流れるリボンのライン。
 * 複数のベジェ曲線を pathLength アニメーションでゆっくり描き、
 * 微かな揺らぎ（yの上下）でシルクのしなりを表現する。
 * ローズゴールドの linearGradient を stroke に用いる。
 */
export default function RibbonFlow({
  variant = "section",
  className = "",
}: RibbonFlowProps) {
  const reduce = useReducedMotion();

  // 波形パス（複数本でリボンの重なりを表現）
  const paths = [
    "M -40 80 C 240 10, 480 150, 760 70 S 1240 10, 1480 90",
    "M -40 110 C 260 50, 520 180, 800 100 S 1260 50, 1480 120",
    "M -40 60 C 300 130, 560 0, 840 80 S 1220 140, 1480 60",
  ];

  const strokeWidths = variant === "ambient" ? [1.1, 0.8, 0.6] : [1.6, 1.1, 0.8];
  const baseOpacity = variant === "ambient" ? [0.3, 0.22, 0.16] : [0.85, 0.6, 0.4];

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1440 200"
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`ribbon-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-champagne)" />
          <stop offset="35%" stopColor="var(--color-rosegold-light)" />
          <stop offset="65%" stopColor="var(--color-rosegold)" />
          <stop offset="100%" stopColor="var(--color-rosegold-deep)" />
        </linearGradient>
      </defs>

      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={`url(#ribbon-${variant})`}
          strokeWidth={strokeWidths[i]}
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={
            reduce
              ? { opacity: baseOpacity[i] }
              : {
                  pathLength: 1,
                  opacity: baseOpacity[i],
                  y: [0, i % 2 === 0 ? -6 : 6, 0],
                }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  pathLength: {
                    duration: 4.5 + i * 0.8,
                    ease: [0.22, 1, 0.36, 1],
                    delay: i * 0.5,
                  },
                  opacity: { duration: 2.4, delay: i * 0.4 },
                  y: {
                    duration: 9 + i * 2,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                    delay: 3 + i,
                  },
                }
          }
        />
      ))}
    </svg>
  );
}
