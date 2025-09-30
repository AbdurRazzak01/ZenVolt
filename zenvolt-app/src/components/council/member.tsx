"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function CouncilMember({
  name,
  role,
  emoji,
  color,
  speaking = false,
}: {
  name: string;
  role: string;
  emoji: string;
  color: string; // tailwind text color
  speaking?: boolean;
}) {
  return (
    <motion.div
      className="relative flex flex-col items-center"
      animate={speaking ? { y: [-2, 2, -2] } : { y: 0 }}
      transition={{ repeat: speaking ? Infinity : 0, duration: 1.6, ease: "easeInOut" }}
    >
      {/* glow ring */}
      <div className={clsx(
        "absolute -inset-1 rounded-2xl blur-md opacity-0 transition-opacity",
        speaking && "opacity-60",
        color
      )} aria-hidden />
      <div className="relative rounded-2xl border bg-gradient-to-br from-background to-muted px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 grid place-items-center rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/0 text-xl">
            <span aria-hidden>{emoji}</span>
          </div>
          <div>
            <div className="text-sm font-medium">{name}</div>
            <div className={clsx("text-xs", color)}>{role}</div>
          </div>
        </div>
        {/* equalizer */}
        <div className="mt-3 flex items-end gap-1 h-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className={clsx("w-1 rounded-sm bg-current", color)}
              animate={speaking ? { height: [4, 16, 6, 14, 8][i % 5] } : { height: 4 }}
              transition={{ repeat: speaking ? Infinity : 0, duration: 0.9 + i * 0.1, ease: "easeInOut" }}
              style={{ filter: "opacity(0.8)" }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
