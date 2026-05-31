import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sticker, HeartSticker, StarSticker, SparkleSticker, TapeStrip } from "@/components/scrap/Sticker";
import { NavigationButton } from "@/components/scrap/NavigationButton";
import { PHOTOS } from "@/lib/photos";

const songs = [
  { title: "Lagu pas aku kangen",   caption: "Diputar waktu kamu tiba-tiba muncul di pikiran." },
  { title: "Lagu buat senyummu",    caption: "Karena senyummu punya mood sendiri." },
  { title: "Lagu kalau lagi ribet", caption: "Biar tetap ingat, kita lucu juga." },
  { title: "Lagu rumah",            caption: "Karena kamu terasa hangat." },
  { title: "Lagu terakhir",         caption: "Yang paling aku simpan pelan-pelan." },
];

export function Scene5Music({ onNext }: { onNext: () => void }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + 0.6)), 200);
    return () => clearInterval(id);
  }, [playing]);

  const song = songs[active];

  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-20"
      style={{ background: "radial-gradient(ellipse at 30% 20%, oklch(0.75 0.1 30) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, oklch(0.45 0.12 280) 0%, transparent 50%), linear-gradient(180deg, oklch(0.4 0.08 280), oklch(0.3 0.06 260))" }}>
      <Sticker className="top-[8%] left-[6%]" rotate={-12} delay={0.3}><StarSticker size={42} /></Sticker>
      <Sticker className="bottom-[10%] right-[8%]" rotate={10} delay={0.5}><HeartSticker size={42} color="#ff6f8a" /></Sticker>
      <Sticker className="top-[15%] right-[10%]" rotate={15} delay={0.4} float={false}>
        <span className="font-display font-bold text-3xl text-[var(--color-soft-yellow)]">♪</span>
      </Sticker>

      <div className="max-w-3xl mx-auto">
        <h2 className="font-display font-bold text-5xl md:text-6xl text-[var(--color-cream)] text-center leading-tight" style={{ textShadow: "3px 3px 0 var(--color-maroon)" }}>
          Playlist yang diam-diam<br />tentang kamu
        </h2>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="relative mt-10 bg-[var(--color-cream)] rounded-3xl p-6 md:p-8 shadow-scrap border border-black/10"
        >
          <TapeStrip className="-top-3 left-12" rotate={-6} width={120} />
          <TapeStrip className="-top-3 right-16" rotate={8} width={120} />

          <div className="flex flex-col md:flex-row gap-6">
            {/* Cover */}
            <div className="relative w-48 h-48 mx-auto md:mx-0 shrink-0">
              <motion.img
                key={active}
                animate={{ rotate: playing ? 360 : 0 }}
                transition={{ duration: 8, ease: "linear", repeat: playing ? Infinity : 0 }}
                /* REPLACE IMAGE: PHOTOS.covers[active] */
                src={PHOTOS.covers[active]}
                alt={song.title}
                className="w-full h-full object-cover rounded-full shadow-scrap border-8 border-[var(--color-navy)]"
              />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[var(--color-cream)] border-2 border-[var(--color-navy)]" />
              {playing && (
                <span className="absolute -top-2 -right-2"><SparkleSticker size={32} /></span>
              )}
            </div>

            {/* Info + controls */}
            <div className="flex-1 min-w-0">
              <p className="font-hand text-xl text-[var(--color-maroon)]">now playing</p>
              <h3 className="font-display font-bold text-3xl text-[var(--color-navy)] leading-tight">{song.title}</h3>
              <p className="font-note text-xl text-foreground/70 mt-1">{song.caption}</p>

              {/* progress */}
              <div className="mt-4">
                <div className="h-2 bg-foreground/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[var(--color-maroon)] to-[var(--color-purple-accent)] transition-all" style={{ width: `${progress}%` }} />
                </div>
                <div className="flex justify-between text-xs font-body text-foreground/60 mt-1">
                  <span>{formatTime(progress)}</span>
                  <span>3:32</span>
                </div>
              </div>

              {/* controls + equalizer */}
              <div className="flex items-center gap-4 mt-4">
                <button onClick={() => setPlaying((p) => !p)}
                  className="w-14 h-14 rounded-full bg-[var(--color-maroon)] text-[var(--color-cream)] grid place-items-center text-2xl shadow-scrap hover:scale-105 transition">
                  {playing ? "❚❚" : "▶"}
                </button>
                <div className="flex items-end gap-1 h-10">
                  {Array.from({length:7}).map((_,i)=>(
                    <motion.span key={i}
                      animate={playing ? { scaleY: [0.4, 1, 0.6, 1.1, 0.5] } : { scaleY: 0.3 }}
                      transition={{ duration: 0.6 + i*0.05, repeat: Infinity, ease: "easeInOut" }}
                      className="w-2 h-full bg-[var(--color-navy)] rounded origin-bottom" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* track list */}
          <div className="mt-8 divide-y divide-foreground/10">
            {songs.map((s, i) => (
              <button key={i} onClick={() => { setActive(i); setPlaying(true); setProgress(0); }}
                className={`w-full text-left flex items-center gap-3 py-3 px-2 rounded transition ${i===active ? "bg-[var(--color-soft-pink)]/60" : "hover:bg-foreground/5"}`}>
                <span className={`w-7 h-7 grid place-items-center rounded-full text-sm font-body ${i===active ? "bg-[var(--color-maroon)] text-[var(--color-cream)]" : "bg-foreground/10"}`}>{i+1}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-base text-[var(--color-navy)] truncate">{s.title}</p>
                  <p className="font-note text-base text-foreground/60 truncate">{s.caption}</p>
                </div>
                {i===active && playing && <span className="font-display text-[var(--color-maroon)]">♪</span>}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="flex justify-center mt-10">
          <NavigationButton onClick={onNext}>Lanjut teka-teki</NavigationButton>
        </div>
      </div>
    </section>
  );
}

function formatTime(p: number) {
  const sec = Math.floor((p / 100) * 212);
  return `${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`;
}
