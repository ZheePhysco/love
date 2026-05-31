import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Mac-style Photo Booth window. Children render inside the photo area.
export function PhotoBoothWindow({
  children,
  title = "Photo Booth",
  className = "",
  rotate = 0,
  width = "100%",
}: {
  children: ReactNode;
  title?: string;
  className?: string;
  rotate?: number;
  width?: string | number;
}) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0, rotate: rotate - 4 }}
      animate={{ scale: 1, opacity: 1, rotate }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className={`relative bg-white rounded-2xl shadow-scrap overflow-hidden ${className}`}
      style={{ width }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-b from-[oklch(0.96_0.01_280)] to-[oklch(0.9_0.015_280)] border-b border-black/10">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57] shadow-inner" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e] shadow-inner" />
        <span className="w-3 h-3 rounded-full bg-[#28c840] shadow-inner" />
        <span className="ml-2 text-xs font-body text-foreground/60">{title}</span>
      </div>
      {/* Photo area */}
      <div className="relative bg-black/90">{children}</div>
    </motion.div>
  );
}
