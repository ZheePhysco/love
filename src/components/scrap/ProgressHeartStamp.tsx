import { motion } from "framer-motion";
import { HeartSticker } from "./Sticker";

export function ProgressHeartStamp({ unlocked, total = 8 }: { unlocked: number; total?: number }) {
  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3 py-1.5 bg-white/85 backdrop-blur rounded-full border border-black/10 shadow-scrap">
      <span className="text-[11px] font-body text-foreground/70 mr-1">progress</span>
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          initial={false}
          animate={i < unlocked ? { scale: [0, 1.4, 1], rotate: [0, -15, 5, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {i < unlocked ? (
            <HeartSticker size={18} color="#e0395a" />
          ) : (
            <div className="w-[18px] h-[18px] rounded-full border-2 border-dashed border-foreground/25" />
          )}
        </motion.div>
      ))}
    </div>
  );
}
