import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProgressHeartStamp } from "@/components/scrap/ProgressHeartStamp";
import { Scene1Opening } from "@/components/scenes/Scene1Opening";
import { Scene2Card } from "@/components/scenes/Scene2Card";
import { Scene3Collage } from "@/components/scenes/Scene3Collage";
import { Scene4Gallery } from "@/components/scenes/Scene4Gallery";
import { Scene5Music } from "@/components/scenes/Scene5Music";
import { Scene6Quiz } from "@/components/scenes/Scene6Quiz";
import { Scene7Game } from "@/components/scenes/Scene7Game";
import { Scene8Letter } from "@/components/scenes/Scene8Letter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Secret Love Photo Booth Quest" },
      { name: "description", content: "Sebuah scrapbook cinta digital — kartu, kenangan, lagu, teka-teki, dan surat rahasia." },
      { property: "og:title", content: "Secret Love Photo Booth Quest" },
      { property: "og:description", content: "Sebuah scrapbook cinta digital — kartu, kenangan, lagu, teka-teki, dan surat rahasia." },
    ],
  }),
  component: Index,
});

function Index() {
  const [scene, setScene] = useState(1);
  const [unlocked, setUnlocked] = useState(1); // page 1 always unlocked

  function go(next: number) {
    setScene(next);
    setUnlocked((u) => Math.max(u, next));
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [scene]);

  return (
    <main className="relative">
      <ProgressHeartStamp unlocked={unlocked} total={8} />

      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {scene === 1 && <Scene1Opening onNext={() => go(2)} />}
          {scene === 2 && <Scene2Card    onNext={() => go(3)} />}
          {scene === 3 && <Scene3Collage onNext={() => go(4)} />}
          {scene === 4 && <Scene4Gallery onNext={() => go(5)} />}
          {scene === 5 && <Scene5Music   onNext={() => go(6)} />}
          {scene === 6 && <Scene6Quiz    onNext={() => go(7)} />}
          {scene === 7 && <Scene7Game    onNext={() => go(8)} />}
          {scene === 8 && <Scene8Letter  onRestart={() => { setUnlocked(1); go(1); }} />}
        </motion.div>
      </AnimatePresence>

      {/* Mini scene-jump nav at bottom (skips heart progress) */}
      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 flex gap-1 bg-white/85 backdrop-blur rounded-full px-3 py-1.5 border border-black/10 shadow-scrap">
        {Array.from({ length: 8 }).map((_, i) => {
          const n = i + 1;
          const allowed = n <= unlocked;
          return (
            <button
              key={n}
              disabled={!allowed}
              onClick={() => allowed && go(n)}
              className={`w-7 h-7 grid place-items-center rounded-full text-xs font-display font-bold transition ${
                scene === n
                  ? "bg-[var(--color-maroon)] text-[var(--color-cream)]"
                  : allowed
                  ? "bg-[var(--color-soft-pink)] text-[var(--color-navy)] hover:scale-110"
                  : "bg-foreground/10 text-foreground/30 cursor-not-allowed"
              }`}
              aria-label={`Scene ${n}`}
            >
              {n}
            </button>
          );
        })}
      </nav>
    </main>
  );
}
