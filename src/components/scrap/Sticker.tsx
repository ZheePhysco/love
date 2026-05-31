import { motion } from "framer-motion";
import type { ReactNode, CSSProperties } from "react";

// Generic sticker / floating element wrapper.
export function Sticker({
  children,
  className = "",
  style,
  rotate = 0,
  delay = 0,
  float = true,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  rotate?: number;
  delay?: number;
  float?: boolean;
  onClick?: () => void;
}) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: rotate - 20, opacity: 0 }}
      animate={{ scale: 1, rotate, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 12, delay }}
      whileHover={{ scale: 1.15, rotate: rotate + 6 }}
      onClick={onClick}
      className={`absolute select-none ${float ? "float-soft" : ""} ${onClick ? "cursor-pointer" : ""} ${className}`}
      style={{ ...style, ["--r" as string]: `${rotate}deg` }}
    >
      {children}
    </motion.div>
  );
}

export function TapeStrip({
  className = "",
  rotate = -8,
  width = 70,
}: { className?: string; rotate?: number; width?: number }) {
  return (
    <span
      className={`tape absolute h-5 ${className}`}
      style={{ width, transform: `rotate(${rotate}deg)` }}
    />
  );
}

export function HeartSticker({ size = 36, color = "#ff5d7a" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.25))" }}>
      <path d="M16 28s-11-7-11-15a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 8-11 15-11 15z" fill={color} stroke="white" strokeWidth="2" />
    </svg>
  );
}

export function StarSticker({ size = 32, color = "#ffd34e" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.25))" }}>
      <path d="M16 2l3.6 9.2L29 12l-7.2 6 2.4 9.5L16 22l-8.2 5.5 2.4-9.5L3 12l9.4-.8z" fill={color} stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

export function SparkleSticker({ size = 24, color = "#a78bfa" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="sparkle">
      <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill={color} />
    </svg>
  );
}
