import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhotoBoothWindow } from "@/components/scrap/PhotoBoothWindow";
import { Sticker, HeartSticker, StarSticker, SparkleSticker, TapeStrip } from "@/components/scrap/Sticker";
import { NavigationButton } from "@/components/scrap/NavigationButton";

const letterText = `Aku nggak janji semuanya akan selalu mudah. Tapi aku suka caramu hadir, bahkan di hari yang biasa saja. Kamu punya cara sendiri untuk bikin semuanya terasa lebih hangat. Dari semua hal random, ribet, lucu, dan sederhana, kamu tetap jadi bagian favorit dari ceritaku.`;

export function Scene8Letter({ onRestart }: { onRestart: () => void }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!open) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTyped(letterText.slice(0, i));
      if (i >= letterText.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [open]);

  return (
    <section className="relative min-h-screen warm-sunset overflow-hidden px-4 py-20">
      {/* memory sticker ring */}
      <Sticker className="top-[8%] left-[6%]" rotate={-12} delay={0.2}><HeartSticker size={40} /></Sticker>
      <Sticker className="top-[12%] right-[8%]" rotate={10} delay={0.3}><StarSticker size={36} /></Sticker>
      <Sticker className="top-[28%] left-[10%]" rotate={8} delay={0.4}><SparkleSticker size={30} /></Sticker>
      <Sticker className="bottom-[10%] right-[6%]" rotate={-8} delay={0.5}><HeartSticker size={44} color="#a3286e" /></Sticker>
      <Sticker className="bottom-[18%] left-[8%]" rotate={5} delay={0.6}><StarSticker size={32} color="#ffb84e" /></Sticker>
      <Sticker className="top-[40%] right-[4%]" rotate={-15} delay={0.7} float={false}>
        <span className="tape h-6 w-20 inline-block" />
      </Sticker>

      <div className="max-w-3xl mx-auto text-center">
        <p className="font-hand text-2xl text-[var(--color-maroon)]">— final scene —</p>
        <h2 className="font-display font-bold text-5xl md:text-7xl text-[var(--color-navy)] leading-none mt-2"
          style={{ textShadow: "4px 4px 0 var(--color-soft-pink)" }}>Final Secret</h2>
        <p className="font-note text-xl text-foreground/75 mt-4 max-w-xl mx-auto">
          Kalau kamu sampai sini, berarti kamu sudah buka semua hal kecil yang aku simpan.
        </p>

        <div className="relative mt-8">
          <PhotoBoothWindow>
            <div className="relative aspect-[5/4] grid place-items-center bg-gradient-to-br from-[oklch(0.85_0.08_50)] to-[oklch(0.72_0.12_25)] p-8">
              <AnimatePresence mode="wait">
                {!open ? (
                  <motion.button
                    key="env"
                    onClick={() => setOpen(true)}
                    initial={{ scale: 0.6, opacity: 0, rotate: -4 }}
                    animate={{ scale: 1, opacity: 1, rotate: -2 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.05, rotate: 0, y: -4 }}
                    className="relative"
                  >
                    {/* Envelope */}
                    <div className="relative w-64 h-44 bg-[var(--color-cream)] rounded-md shadow-scrap border border-black/15">
                      <div className="absolute inset-0 overflow-hidden rounded-md">
                        <div className="absolute top-0 left-0 w-full h-1/2"
                          style={{ background: "linear-gradient(135deg, var(--color-soft-pink), var(--color-cream))", clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
                      </div>
                      <div className="absolute top-[42%] left-1/2 -translate-x-1/2 z-10">
                        <HeartSticker size={48} color="#c0233a" />
                      </div>
                      <p className="absolute bottom-2 left-0 right-0 text-center font-hand text-base text-[var(--color-maroon)]">klik untuk buka ↑</p>
                    </div>
                  </motion.button>
                ) : (
                  <motion.div
                    key="letter"
                    initial={{ scale: 0.7, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    className="relative w-full max-w-md bg-[var(--color-cream)] rounded-md shadow-scrap p-6 text-left"
                  >
                    <TapeStrip className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} width={120} />
                    <p className="font-hand text-2xl text-[var(--color-maroon)]">Dear kamu,</p>
                    <p className="font-note text-lg md:text-xl text-foreground/85 mt-3 leading-snug min-h-[180px]">
                      {typed}
                      <span className="inline-block w-1 h-5 bg-foreground/60 ml-0.5 animate-pulse align-middle" />
                    </p>
                    <p className="font-hand text-xl text-[var(--color-navy)] mt-3 text-right">— aku</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </PhotoBoothWindow>
        </div>

        {open && typed.length >= letterText.length && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
            <p className="font-display font-bold text-3xl md:text-5xl text-[var(--color-maroon)] leading-tight"
              style={{ textShadow: "3px 3px 0 var(--color-cream)" }}>
              Pada akhirnya, kamu tetap<br/>rumah paling hangat.
            </p>
            <div className="mt-8 flex justify-center">
              <NavigationButton onClick={onRestart}>Ulang dari awal</NavigationButton>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
