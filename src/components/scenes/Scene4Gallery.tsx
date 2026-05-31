import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sticker, HeartSticker, StarSticker, TapeStrip } from "@/components/scrap/Sticker";
import { NavigationButton } from "@/components/scrap/NavigationButton";
import { PHOTOS } from "@/lib/photos";

type FrameKind = "polaroid" | "card" | "heart" | "film" | "torn";
const captions = [
  "Yang ini lucu banget.",
  "Random, tapi berkesan.",
  "Senyummu di sini beda.",
  "Hari biasa yang rasanya hangat.",
  "Foto sederhana, tapi aku suka.",
  "Ini vibes-nya kamu banget.",
  "Diam-diam favorit.",
  "Foto kesukaan, jangan dihapus.",
  "Tetap lucu di mana-mana.",
  "Hari itu rasanya pelan.",
];

const positions = [
  { top: "4%",  left: "6%",  rot: -6,  kind: "polaroid" as FrameKind },
  { top: "8%",  left: "30%", rot: 4,   kind: "card" as FrameKind },
  { top: "2%",  left: "55%", rot: -3,  kind: "heart" as FrameKind },
  { top: "10%", left: "78%", rot: 8,   kind: "torn" as FrameKind },
  { top: "38%", left: "2%",  rot: 5,   kind: "film" as FrameKind },
  { top: "34%", left: "22%", rot: -4,  kind: "polaroid" as FrameKind },
  { top: "40%", left: "48%", rot: 6,   kind: "card" as FrameKind },
  { top: "36%", left: "72%", rot: -8,  kind: "heart" as FrameKind },
  { top: "68%", left: "12%", rot: -3,  kind: "torn" as FrameKind },
  { top: "66%", left: "60%", rot: 5,   kind: "polaroid" as FrameKind },
];

export function Scene4Gallery({ onNext }: { onNext: () => void }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative min-h-screen cork-board overflow-hidden px-4 py-20">
      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-5xl md:text-6xl text-[var(--color-cream)] inline-block px-6 py-2 bg-[var(--color-maroon)] rounded-lg -rotate-2 shadow-scrap"
          >
            Memory Wall
          </motion.h2>
          <p className="font-hand text-3xl text-[var(--color-cream)] mt-4 drop-shadow">
            Beberapa hal kecil yang diam-diam jadi favoritku.
          </p>
        </div>

        {/* Desktop: absolute scrapbook layout */}
        <div className="relative hidden md:block h-[900px]">
          {positions.map((p, i) => (
            <PhotoItem key={i} i={i} pos={p} caption={captions[i]} onOpen={() => setOpen(i)} />
          ))}
          <Sticker className="top-[20%] left-[42%]" rotate={-10} delay={0.6}><HeartSticker size={36} /></Sticker>
          <Sticker className="top-[55%] right-[8%]" rotate={15} delay={0.7}><StarSticker size={32} /></Sticker>
        </div>

        {/* Mobile: vertical stack */}
        <div className="md:hidden flex flex-col gap-8 items-center">
          {positions.slice(0, 8).map((p, i) => (
            <div key={i} style={{ transform: `rotate(${p.rot}deg)` }}>
              <PhotoFrame kind={p.kind} src={PHOTOS.gallery[i % PHOTOS.gallery.length]} caption={captions[i]} onClick={() => setOpen(i)} />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <NavigationButton onClick={onNext}>Lanjut ke playlist</NavigationButton>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm grid place-items-center p-4"
          >
            <motion.div
              initial={{ scale: 0.7, rotate: -4 }} animate={{ scale: 1, rotate: -2 }} exit={{ scale: 0.7 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-4 pb-16 shadow-scrap max-w-md w-full"
            >
              <TapeStrip className="-top-3 left-1/2 -translate-x-1/2" rotate={-4} width={120} />
              {/* REPLACE IMAGE: PHOTOS.gallery[index] */}
              <img src={PHOTOS.gallery[open % PHOTOS.gallery.length]} className="w-full aspect-square object-cover" alt="" />
              <p className="font-hand text-2xl text-foreground/80 text-center mt-4 leading-snug">
                Aku suka momen ini karena rasanya sederhana,<br/>tapi entah kenapa susah dilupain.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function PhotoItem({ i, pos, caption, onOpen }: { i: number; pos: typeof positions[number]; caption: string; onOpen: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: pos.rot - 10 }}
      animate={{ opacity: 1, scale: 1, rotate: pos.rot }}
      transition={{ delay: i * 0.06, type: "spring", damping: 13 }}
      whileHover={{ scale: 1.1, rotate: 0, y: -8, zIndex: 50 }}
      className="absolute cursor-pointer"
      style={{ top: pos.top, left: pos.left, width: 200 }}
      onClick={onOpen}
    >
      <PhotoFrame kind={pos.kind} src={PHOTOS.gallery[i % PHOTOS.gallery.length]} caption={caption} />
    </motion.div>
  );
}

function PhotoFrame({ kind, src, caption, onClick }: { kind: FrameKind; src: string; caption: string; onClick?: () => void }) {
  // REPLACE IMAGE: src comes from PHOTOS.gallery
  if (kind === "polaroid") return (
    <div onClick={onClick} className="bg-white p-3 pb-10 shadow-scrap relative w-[200px]">
      <TapeStrip className="-top-2 left-12" rotate={-6} width={70} />
      <img src={src} className="w-full aspect-square object-cover" alt="" />
      <p className="font-hand text-base text-foreground/75 text-center mt-2">{caption}</p>
    </div>
  );
  if (kind === "card") return (
    <div onClick={onClick} className="bg-[var(--color-soft-pink)] p-2 shadow-scrap relative w-[200px] rounded">
      <img src={src} className="w-full aspect-[3/4] object-cover rounded" alt="" />
      <p className="font-note text-base text-foreground/85 text-center mt-2 pb-1 px-1">{caption}</p>
    </div>
  );
  if (kind === "heart") return (
    <div onClick={onClick} className="relative w-[200px] h-[200px]">
      <img src={src} className="w-full h-full object-cover shadow-scrap" alt=""
        style={{ clipPath: "path('M100 180s-80-48-80-110a40 40 0 0 1 80-25 40 40 0 0 1 80 25c0 62-80 110-80 110z')" }} />
      <p className="absolute -bottom-6 left-0 right-0 font-hand text-base text-[var(--color-cream)] text-center bg-[var(--color-maroon)]/80 px-2 py-0.5 rounded">{caption}</p>
    </div>
  );
  if (kind === "film") return (
    <div onClick={onClick} className="bg-black p-2 shadow-scrap relative w-[200px]">
      <div className="flex justify-between px-1 py-1">
        {Array.from({length:6}).map((_,j)=>(<span key={j} className="w-3 h-3 bg-[var(--color-cream)] rounded-sm" />))}
      </div>
      <img src={src} className="w-full aspect-square object-cover" alt="" />
      <div className="flex justify-between px-1 py-1">
        {Array.from({length:6}).map((_,j)=>(<span key={j} className="w-3 h-3 bg-[var(--color-cream)] rounded-sm" />))}
      </div>
      <p className="font-hand text-sm text-[var(--color-cream)] text-center pt-1">{caption}</p>
    </div>
  );
  // torn
  return (
    <div onClick={onClick} className="bg-[var(--color-cream)] p-2 shadow-scrap relative w-[200px]"
      style={{ clipPath: "polygon(0 8%, 5% 0, 30% 6%, 60% 0, 95% 4%, 100% 12%, 96% 50%, 100% 92%, 80% 100%, 40% 96%, 10% 100%, 2% 88%)" }}>
      <img src={src} className="w-full aspect-square object-cover" alt="" />
      <p className="font-hand text-base text-foreground/75 text-center mt-1">{caption}</p>
    </div>
  );
}
