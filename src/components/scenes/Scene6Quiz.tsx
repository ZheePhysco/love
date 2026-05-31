import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sticker, HeartSticker, StarSticker, SparkleSticker, TapeStrip } from "@/components/scrap/Sticker";
import { NavigationButton } from "@/components/scrap/NavigationButton";
import { PopupMessage } from "@/components/scrap/PopupMessage";
import { PHOTOS } from "@/lib/photos";

const answers = [
  { label: "A", text: "Kopi" },
  { label: "B", text: "Kamu" },
  { label: "C", text: "Tidur" },
];

export function Scene6Quiz({ onNext }: { onNext: () => void }) {
  const [wrong, setWrong] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [shakeId, setShakeId] = useState<string | null>(null);

  function pick(id: string) {
    if (correct) return;
    if (id === "B") setCorrect(true);
    else { setWrong(true); setShakeId(id); setTimeout(() => setShakeId(null), 400); }
  }

  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-20 paper-texture">
      <Sticker className="top-[10%] left-[8%]" rotate={-10} delay={0.2}><StarSticker size={42} /></Sticker>
      <Sticker className="bottom-[8%] right-[6%]" rotate={12} delay={0.3}><HeartSticker size={36} /></Sticker>

      <div className="max-w-3xl mx-auto">
        <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--color-navy)] text-center -rotate-1"
          style={{ textShadow: "3px 3px 0 var(--color-soft-pink)" }}>
          Teka-Teki Kecil
        </h2>

        <motion.div
          initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 14 }}
          className="relative mt-10 bg-[var(--color-cream)] rounded-2xl p-6 md:p-8 shadow-scrap border border-black/10"
        >
          <TapeStrip className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} width={140} />
          <TapeStrip className="-top-3 left-8" rotate={-12} width={70} />
          <TapeStrip className="-top-3 right-8" rotate={10} width={70} />

          {/* Pin */}
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--color-maroon)] shadow border-2 border-[var(--color-cream)]" />

          {/* Clues with red thread */}
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4">
            <Clue><span className="text-4xl">👁️</span><p className="font-note text-base mt-1">selalu mencari</p></Clue>
            <Clue><HeartSticker size={42} color="#c0233a" /><p className="font-note text-base mt-1">selalu menemani</p></Clue>
            <Clue><span className="text-4xl">🏠</span><p className="font-note text-base mt-1">terasa rumah</p></Clue>
            <Clue>
              {/* REPLACE IMAGE: PHOTOS.quizClue */}
              <img src={PHOTOS.quizClue} alt="" className="w-full aspect-square object-cover blur-md" />
              <p className="font-note text-base mt-1">siapa ya...</p>
            </Clue>
          </div>

          <p className="font-display font-bold text-2xl md:text-3xl text-center mt-8 text-[var(--color-navy)]">
            Apa hal yang selalu bikin hari biasa<br/>jadi lebih hangat?
          </p>

          <div className="grid sm:grid-cols-3 gap-3 mt-6">
            {answers.map((a) => (
              <motion.button
                key={a.label}
                onClick={() => pick(a.label)}
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className={`relative p-4 rounded-2xl shadow-scrap font-display font-bold text-xl text-[var(--color-navy)] border-2 border-[var(--color-navy)]/15 ${
                  correct && a.label === "B" ? "bg-[var(--color-soft-yellow)] glow-pink" : "bg-white"
                } ${shakeId === a.label ? "shake" : ""}`}
              >
                <span className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-[var(--color-maroon)] text-[var(--color-cream)] grid place-items-center text-sm">{a.label}</span>
                {a.text}
                {correct && a.label === "B" && (
                  <span className="absolute -top-3 -right-3"><SparkleSticker size={28} /></span>
                )}
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {correct && (
              <motion.div
                initial={{ scale: 0, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: -8, opacity: 1 }}
                className="mt-8 mx-auto w-fit px-6 py-3 border-4 border-[var(--color-maroon)] text-[var(--color-maroon)] font-display font-bold text-2xl rounded-lg"
                style={{ boxShadow: "inset 0 0 0 2px var(--color-maroon)" }}
              >
                ✓ CORRECT! Kamu memang jawabannya.
              </motion.div>
            )}
          </AnimatePresence>

          {correct && (
            <div className="flex justify-center mt-6">
              <NavigationButton onClick={onNext}>Lanjut game</NavigationButton>
            </div>
          )}
        </motion.div>
      </div>

      <PopupMessage open={wrong} onClose={() => setWrong(false)} tone="error" title="Hmm...">
        Hmm, coba lagi deh.
      </PopupMessage>
    </section>
  );
}

function Clue({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative bg-white p-3 shadow-scrap rounded text-center"
      style={{ transform: `rotate(${(Math.random()*8 - 4).toFixed(1)}deg)` }}>
      {children}
    </div>
  );
}
