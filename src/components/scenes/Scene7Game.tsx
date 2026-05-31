import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhotoBoothWindow } from "@/components/scrap/PhotoBoothWindow";
import { HeartSticker, SparkleSticker, Sticker, StarSticker } from "@/components/scrap/Sticker";
import { NavigationButton } from "@/components/scrap/NavigationButton";

const reasons = [
  "Karena kamu lucu.",
  "Karena kamu bikin tenang.",
  "Karena senyummu beda.",
  "Karena kamu selalu punya cara.",
  "Karena ya... kamu.",
];

type Heart = { id: number; x: number; y: number };

export function Scene7Game({ onNext }: { onNext: () => void }) {
  const initial = useMemo<Heart[]>(
    () => Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      x: 10 + Math.random() * 75,
      y: 10 + Math.random() * 70,
    })), []);
  const [hearts, setHearts] = useState<Heart[]>(initial);
  const [score, setScore] = useState(0);
  const [bubble, setBubble] = useState<{ id: number; text: string; x: number; y: number } | null>(null);
  const [time, setTime] = useState(15);

  useEffect(() => {
    if (score >= 5) return;
    const id = setInterval(() => setTime((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [score]);

  function catchHeart(h: Heart) {
    setHearts((arr) => arr.filter((x) => x.id !== h.id));
    setScore((s) => s + 1);
    setBubble({ id: Date.now(), text: reasons[h.id], x: h.x, y: h.y });
    setTimeout(() => setBubble(null), 1500);
  }

  const done = score >= 5;

  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-20"
      style={{ background: "linear-gradient(180deg, oklch(0.85 0.08 230), oklch(0.92 0.05 320))" }}>
      <Sticker className="top-[8%] left-[6%]" rotate={-12} delay={0.2}><StarSticker size={36} /></Sticker>
      <Sticker className="bottom-[10%] right-[8%]" rotate={10} delay={0.4}><HeartSticker size={36} color="#a3286e" /></Sticker>

      <div className="max-w-3xl mx-auto">
        <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--color-navy)] text-center"
          style={{ textShadow: "3px 3px 0 var(--color-soft-pink)" }}>Catch My Heart</h2>
        <p className="font-hand text-2xl text-center text-[var(--color-maroon)] mt-2">
          Tangkap 5 hati kecil buat buka kejutan terakhir.
        </p>

        <div className="flex items-center justify-between mt-6 px-2">
          <div className="font-display font-bold text-lg bg-white/80 px-4 py-2 rounded-full shadow-scrap">
            ♡ {score}/5
          </div>
          <div className="font-display font-bold text-lg bg-[var(--color-navy)] text-[var(--color-cream)] px-4 py-2 rounded-full shadow-scrap">
            ⏱ 00:{String(time).padStart(2, "0")}
          </div>
        </div>

        <PhotoBoothWindow className="mt-4">
          <div className="relative w-full aspect-[5/4] bg-gradient-to-br from-[#1a1530] via-[#3a2745] to-[#1a1530] overflow-hidden">
            {/* clouds */}
            <span className="absolute top-[15%] left-[10%] w-24 h-10 bg-white/20 rounded-full blur-md" />
            <span className="absolute top-[60%] right-[12%] w-32 h-12 bg-white/15 rounded-full blur-md" />

            <AnimatePresence>
              {hearts.map((h) => (
                <motion.button
                  key={h.id}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0, y: [0, -10, 0] }}
                  exit={{ scale: 1.6, opacity: 0, rotate: 30 }}
                  transition={{ y: { duration: 2 + (h.id % 3), repeat: Infinity }, scale: { type: "spring" } }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => catchHeart(h)}
                  className="absolute"
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                >
                  <HeartSticker size={56} />
                </motion.button>
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {bubble && (
                <motion.div
                  key={bubble.id}
                  initial={{ opacity: 0, y: 0, scale: 0.6 }}
                  animate={{ opacity: 1, y: -30, scale: 1 }}
                  exit={{ opacity: 0, y: -60 }}
                  className="absolute bg-white px-3 py-1.5 rounded-full shadow-scrap font-note text-lg text-[var(--color-maroon)]"
                  style={{ left: `${bubble.x}%`, top: `${bubble.y}%` }}
                >
                  <span className="absolute -top-1"><SparkleSticker size={18} /></span>
                  {bubble.text}
                </motion.div>
              )}
            </AnimatePresence>

            {done && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="absolute inset-0 grid place-items-center bg-black/60 backdrop-blur-sm">
                <motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }}
                  className="bg-[var(--color-cream)] rounded-2xl p-6 shadow-scrap text-center max-w-sm mx-4">
                  <p className="font-display font-bold text-2xl text-[var(--color-navy)]">Semua alasan sudah ketangkap.</p>
                  <p className="font-hand text-xl text-[var(--color-maroon)] mt-2">tinggal satu surat lagi ♡</p>
                  <div className="mt-4 flex justify-center">
                    <NavigationButton onClick={onNext}>Buka kejutan terakhir</NavigationButton>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </PhotoBoothWindow>
      </div>
    </section>
  );
}
