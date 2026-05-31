import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sticker, HeartSticker, StarSticker, TapeStrip } from "@/components/scrap/Sticker";
import { NavigationButton } from "@/components/scrap/NavigationButton";

export function Scene2Card({ onNext }: { onNext: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative min-h-screen paper-texture overflow-hidden grid place-items-center px-4 py-20">
      <Sticker className="top-[10%] left-[8%]" rotate={-15} delay={0.2}><HeartSticker size={42} /></Sticker>
      <Sticker className="top-[18%] right-[10%]" rotate={12} delay={0.3}><StarSticker size={38} /></Sticker>
      <Sticker className="bottom-[15%] left-[10%]" rotate={8} delay={0.5}><HeartSticker size={32} color="#7a1c3a" /></Sticker>

      {/* doodle arrow */}
      {!open && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute top-[28%] right-[18%] md:right-[26%] font-hand text-3xl text-[var(--color-maroon)] rotate-[-6deg]"
        >
          <span>Klik kartunya ↓</span>
        </motion.div>
      )}

      <div className="relative max-w-xl w-full" style={{ perspective: 1500 }}>
        <motion.div
          onClick={() => setOpen(true)}
          whileHover={!open ? { scale: 1.03, rotate: -1 } : {}}
          animate={{ rotateY: open ? 180 : 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="relative cursor-pointer mx-auto"
          style={{ transformStyle: "preserve-3d", width: "100%", maxWidth: 480 }}
        >
          {/* FRONT */}
          <div
            className="relative aspect-[3/4] bg-gradient-to-br from-[var(--color-soft-pink)] to-[oklch(0.84_0.08_15)] rounded-xl shadow-scrap border border-black/10 grid place-items-center text-center p-8"
            style={{ backfaceVisibility: "hidden" }}
          >
            <TapeStrip className="-top-3 left-12" rotate={-8} width={100} />
            <TapeStrip className="-top-3 right-14" rotate={9} width={100} />
            <div>
              <p className="font-hand text-xl text-[var(--color-maroon)]">a tiny gift</p>
              <h1 className="font-display font-bold text-7xl md:text-8xl text-[var(--color-navy)] leading-none mt-2">
                For<br/>You
              </h1>
              <p className="font-note text-2xl text-foreground/70 mt-6 leading-snug">
                Satu kartu kecil buat orang<br/>yang paling sering bikin aku senyum.
              </p>
              <div className="mt-8 inline-flex items-center gap-2 text-foreground/50 font-body text-xs">
                ♡ tap to open ♡
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4"><HeartSticker size={56} color="#c0233a" /></div>
          </div>

          {/* BACK (inside of card) */}
          <div
            className="absolute inset-0 bg-[var(--color-cream)] rounded-xl shadow-scrap border border-black/10 p-8 grid place-items-center text-center"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div>
              <p className="font-hand text-xl text-[var(--color-maroon)]">— sebuah catatan —</p>
              <p className="font-note text-2xl md:text-3xl text-foreground/85 leading-snug mt-4">
                Kadang aku nggak pandai ngomong panjang.
                Tapi kalau harus milih satu hal yang paling aku syukuri akhir-akhir ini,
                jawabannya sederhana: <span className="text-[var(--color-maroon)] font-bold">kamu</span>.
              </p>
              <div className="mt-6 flex justify-center gap-2">
                <HeartSticker size={28} /><HeartSticker size={20} color="#c0233a" /><HeartSticker size={28} />
              </div>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-10 flex justify-center"
            >
              <NavigationButton onClick={onNext}>Lanjut buka kenangan</NavigationButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
