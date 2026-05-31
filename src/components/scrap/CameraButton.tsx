import { motion } from "framer-motion";

export function CameraButton({
  onClick,
  size = 72,
  pulse = true,
  label = "shutter",
}: {
  onClick?: () => void;
  size?: number;
  pulse?: boolean;
  label?: string;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      aria-label={label}
      className={`relative rounded-full bg-gradient-to-br from-[#ff5d6e] to-[#c0233a] grid place-items-center ${pulse ? "pulse-glow" : "glow-red"}`}
      style={{ width: size, height: size }}
    >
      <span className="w-1/2 h-1/2 rounded-full bg-white/90 shadow-inner border-4 border-[#a01a2f]" />
    </motion.button>
  );
}
