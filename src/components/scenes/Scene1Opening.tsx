import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhotoBoothWindow } from "@/components/scrap/PhotoBoothWindow";
import { CameraButton } from "@/components/scrap/CameraButton";
import { Sticker, HeartSticker, StarSticker, SparkleSticker, TapeStrip } from "@/components/scrap/Sticker";

export function Scene1Opening({ onNext }: { onNext: () => void }) {
  const [flash, setFlash] = useState(false);
  const [shake, setShake] = useState(false);

  function shoot() {
    setShake(true);
    setFlash(true);
    setTimeout(() => { setFlash(false); setShake(false); onNext(); }, 800);
  }

  return (
    <section className="relative min-h-screen dreamy-hall overflow-hidden grid place-items-center px-4 py-16">
      {/* floating decor */}
      <Sticker className="top-[8%] left-[6%]" rotate={-12} delay={0.2}><HeartSticker size={48} /></Sticker>
      <Sticker className="top-[14%] right-[10%]" rotate={18} delay={0.4}><StarSticker size={44} color="#ffb84e" /></Sticker>
      <Sticker className="bottom-[18%] left-[12%]" rotate={-6} delay={0.6}><SparkleSticker size={36} /></Sticker>
      <Sticker className="bottom-[10%] right-[8%]" rotate={10} delay={0.5}><HeartSticker size={36} color="#a3286e" /></Sticker>
      <Sticker className="top-[40%] left-[4%]" rotate={-20} delay={0.7} float={false}>
        <span className="tape h-6 w-20 inline-block" />
      </Sticker>

      <motion.div
        animate={shake ? { x: [0, -6, 6, -4, 4, 0], y: [0, -3, 3, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="relative max-w-2xl w-full"
      >
        <PhotoBoothWindow width="100%">
          <div className="aspect-[4/3] grid place-items-center relative bg-gradient-to-br from-[#1a1530] via-[#3b2540] to-[#1a1530]">
            {/* viewfinder grid */}
            <div className="absolute inset-4 border border-white/20 rounded-md" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-20 h-20 border-2 border-white/40 rounded-full" />
            </div>
            <div className="relative z-10 text-center px-8">
              <p className="font-display font-bold text-white text-2xl md:text-3xl leading-tight">
                Klik kamera ini kalau<br />kamu siap masuk ke<br />dunia kecil kita.
              </p>
              <p className="font-note text-white/70 text-xl mt-4">
                Pelan-pelan ya, ada kejutan di setiap halamannya.
              </p>
            </div>
          </div>
        </PhotoBoothWindow>

        {/* tape on top */}
        <TapeStrip className="-top-3 left-10" rotate={-8} width={90} />
        <TapeStrip className="-top-3 right-12" rotate={10} width={90} />

        {/* Shutter button */}
        <div className="flex flex-col items-center mt-10">
          <CameraButton onClick={shoot} size={84} />
          <p className="font-hand text-2xl text-[var(--color-maroon)] mt-3">tekan aku ↑</p>
        </div>
      </motion.div>

      {/* Camera flash overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white camera-flash pointer-events-none"
          />
        )}
      </AnimatePresence>
    </section>
  );
}
