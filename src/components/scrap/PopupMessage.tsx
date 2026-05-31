import { AnimatePresence, motion } from "framer-motion";

export function PopupMessage({
  open,
  onClose,
  title,
  children,
  tone = "default",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  tone?: "default" | "error" | "success";
}) {
  const accent =
    tone === "error" ? "bg-[var(--color-soft-pink)]"
    : tone === "success" ? "bg-[var(--color-soft-yellow)]"
    : "bg-[var(--color-pastel-blue)]";
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm grid place-items-center p-4"
        >
          <motion.div
            initial={{ scale: 0.6, rotate: -6, opacity: 0 }}
            animate={{ scale: 1, rotate: -2, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 16 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-w-md w-full ${accent} rounded-2xl p-6 shadow-scrap border border-black/10`}
          >
            <span className="tape absolute -top-3 left-8 h-5 w-16 rotate-[-6deg]" />
            {title && <h3 className="font-display font-bold text-2xl text-[var(--color-navy)] mb-2">{title}</h3>}
            <div className="font-note text-xl text-foreground/80 leading-snug">{children}</div>
            <button
              onClick={onClose}
              className="mt-4 px-4 py-2 rounded-full bg-white/80 hover:bg-white border border-black/10 text-sm font-body"
            >
              tutup
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
