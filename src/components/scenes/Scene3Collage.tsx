import { useState } from "react";
import { motion } from "framer-motion";
import { PhotoBoothWindow } from "@/components/scrap/PhotoBoothWindow";
import { CameraButton } from "@/components/scrap/CameraButton";
import { Sticker, HeartSticker, StarSticker, SparkleSticker, TapeStrip } from "@/components/scrap/Sticker";
import { PopupMessage } from "@/components/scrap/PopupMessage";
import { PHOTOS } from "@/lib/photos";

export function Scene3Collage({ onNext }: { onNext: () => void }) {
  const [popup, setPopup] = useState(false);

  return (
    <section className="relative min-h-screen dreamy-hall overflow-hidden px-4 py-20">
      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, y: 30, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        className="absolute bottom-10 left-6 md:left-12 font-display font-bold text-5xl md:text-7xl text-[var(--color-navy)] leading-none z-30 pointer-events-none"
        style={{ textShadow: "4px 4px 0 var(--color-soft-pink)" }}
      >
        Musuh<br/>tapi<br/><span className="text-[var(--color-maroon)]">Cinta</span>
      </motion.h2>

      {/* Notes */}
      <Sticker className="top-[6%] left-[5%] max-w-[200px]" rotate={-6} delay={0.3} float={false}>
        <div className="relative bg-[var(--color-soft-yellow)] p-3 shadow-scrap rotate-[-2deg]">
          <TapeStrip className="-top-2 left-6" rotate={-10} width={50} />
          <p className="font-note text-lg text-foreground/85 leading-snug">
            "Lo bisa stop jahilin aku nggak sih?"
          </p>
        </div>
      </Sticker>
      <Sticker className="top-[14%] right-[6%] max-w-[220px]" rotate={5} delay={0.5} float={false}>
        <div className="relative bg-[var(--color-pastel-blue)] p-3 shadow-scrap">
          <TapeStrip className="-top-2 right-6" rotate={8} width={50} />
          <p className="font-note text-lg text-foreground/85 leading-snug">
            "Gabisa, soalnya kamu lucu."
          </p>
        </div>
      </Sticker>

      {/* Photo windows */}
      <div className="relative max-w-3xl mx-auto h-[700px] md:h-[640px] mt-6">
        {/* Top window */}
        <div className="absolute top-0 left-1/2 -translate-x-[60%] w-[260px] md:w-[340px] z-20">
          <PhotoBoothWindow rotate={-5}>
            <button onClick={() => setPopup(true)} className="block w-full">
              {/* REPLACE IMAGE: PHOTOS.collageTop */}
              <img src={PHOTOS.collageTop} alt="memory" className="w-full aspect-[3/4] object-cover" />
            </button>
          </PhotoBoothWindow>
          <div className="flex justify-center mt-2"><CameraButton size={42} pulse={false} /></div>
          <TapeStrip className="-top-3 left-10" rotate={-12} width={80} />
        </div>

        {/* Bottom window */}
        <div className="absolute top-[260px] md:top-[200px] left-1/2 translate-x-[-5%] w-[260px] md:w-[340px] z-10">
          <PhotoBoothWindow rotate={6}>
            {/* REPLACE IMAGE: PHOTOS.collageBottom */}
            <img src={PHOTOS.collageBottom} alt="memory" className="w-full aspect-[3/4] object-cover" />
          </PhotoBoothWindow>
          <div className="flex justify-center mt-2"><CameraButton size={42} pulse={false} /></div>
          <TapeStrip className="-top-3 right-10" rotate={12} width={80} />
        </div>

        {/* Love locket between */}
        <motion.button
          onClick={onNext}
          whileHover={{ scale: 1.1, rotate: 4 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-[200px] md:top-[180px] right-[14%] z-30 group"
        >
          {/* chain */}
          <span className="absolute -top-16 left-1/2 -translate-x-1/2 w-[2px] h-16 bg-[var(--color-vintage-brown)]" />
          <div className="relative bg-gradient-to-br from-[#f5d878] to-[#b88a2c] p-2 rounded-full shadow-scrap border-4 border-[#8a5e1c]">
            <div className="flex gap-1">
              {/* REPLACE IMAGES: PHOTOS.locketLeft / locketRight */}
              <img src={PHOTOS.locketLeft} className="w-12 h-12 rounded-full object-cover border-2 border-white" alt="" />
              <img src={PHOTOS.locketRight} className="w-12 h-12 rounded-full object-cover border-2 border-white" alt="" />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2"><HeartSticker size={22} color="#c0233a" /></span>
          </div>
          <p className="font-hand text-sm text-[var(--color-maroon)] mt-2 text-center bg-white/80 px-2 rounded-full">buka locket →</p>
        </motion.button>
      </div>

      {/* Decoration */}
      <Sticker className="top-[35%] left-[20%]" rotate={-15} delay={0.7}><SparkleSticker size={28} /></Sticker>
      <Sticker className="top-[55%] right-[25%]" rotate={20} delay={0.8}><StarSticker size={34} /></Sticker>
      <Sticker className="bottom-[20%] right-[10%]" rotate={-8} delay={0.9}><HeartSticker size={40} color="#a3286e" /></Sticker>

      {/* Comic burst */}
      <Sticker className="top-[40%] right-[2%]" rotate={12} delay={1} float={false}>
        <div className="relative bg-[var(--color-soft-yellow)] px-4 py-3 font-display font-bold text-xl text-[var(--color-maroon)]"
          style={{ clipPath: "polygon(10% 0, 90% 5%, 100% 50%, 95% 95%, 30% 100%, 5% 80%, 0 30%)" }}>
          POW!
        </div>
      </Sticker>

      <PopupMessage open={popup} onClose={() => setPopup(false)} title="Foto favorit">
        Ini salah satu foto yang bikin aku senyum sendiri.
      </PopupMessage>
    </section>
  );
}
