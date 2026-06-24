"use client";

import { motion } from "framer-motion";

// A stylized, warm illustration of a bowl of loubia with rising steam.
// Pure SVG + framer-motion — no image assets required.
export default function RecipeBowl({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 380"
      className={className}
      role="img"
      aria-label="Bol de loubia fumant"
    >
      <defs>
        <radialGradient id="soupGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#a23a12" />
          <stop offset="60%" stopColor="#7c2d1a" />
          <stop offset="100%" stopColor="#5a1f12" />
        </radialGradient>
        <linearGradient id="bowlGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4942b" />
          <stop offset="45%" stopColor="#c24a1e" />
          <stop offset="100%" stopColor="#7c2d1a" />
        </linearGradient>
        <radialGradient id="rimGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ede0c8" />
          <stop offset="100%" stopColor="#9a8470" />
        </radialGradient>
      </defs>

      {/* Steam */}
      <g stroke="#faf5ea" strokeWidth="3.5" strokeLinecap="round" fill="none">
        {[150, 200, 250].map((x, i) => (
          <motion.path
            key={x}
            d={`M ${x} 150 Q ${x - 12} 120 ${x + 4} 95 Q ${x + 18} 70 ${x - 2} 45`}
            initial={{ opacity: 0, pathLength: 0.4 }}
            animate={{ opacity: [0, 0.55, 0], pathLength: [0.3, 1, 1] }}
            transition={{
              duration: 3.4,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </g>

      {/* Bowl shadow */}
      <ellipse cx="200" cy="330" rx="135" ry="20" fill="#2b1d14" opacity="0.12" />

      {/* Bowl body */}
      <path
        d="M 78 172 C 78 280, 122 322, 200 322 C 278 322, 322 280, 322 172 Z"
        fill="url(#bowlGrad)"
      />
      <path
        d="M 95 195 C 100 270, 140 305, 200 305"
        fill="none"
        stroke="#faf5ea"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.25"
      />

      {/* Rim */}
      <ellipse cx="200" cy="172" rx="122" ry="36" fill="url(#rimGrad)" />
      <ellipse cx="200" cy="172" rx="122" ry="36" fill="none" stroke="#7c2d1a" strokeWidth="2" opacity="0.4" />

      {/* Soup */}
      <ellipse cx="200" cy="170" rx="106" ry="28" fill="url(#soupGrad)" />

      {/* Beans */}
      {[
        [160, 168, 12],
        [195, 158, -8],
        [232, 172, 18],
        [180, 178, -14],
        [218, 162, 6],
        [150, 178, 20],
        [248, 168, -10],
        [205, 180, 14],
        [175, 165, -4],
      ].map(([cx, cy, rot], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="7"
          ry="4.5"
          fill="#f1e6d2"
          transform={`rotate(${rot} ${cx} ${cy})`}
          opacity="0.92"
        />
      ))}

      {/* Coriander flecks */}
      {[
        [170, 175],
        [225, 165],
        [200, 185],
        [240, 178],
        [185, 160],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.2" fill="#6b7a4f" />
      ))}

      {/* Gleam */}
      <ellipse cx="165" cy="160" rx="34" ry="6" fill="#faf5ea" opacity="0.18" />
    </svg>
  );
}
