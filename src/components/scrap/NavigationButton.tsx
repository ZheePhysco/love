import { motion } from "framer-motion";

export function NavigationButton({
  onClick,
  children,
  variant = "primary",
}: {
  onClick: () => void;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}) {
  const base =
    "relative inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-bold text-base transition-all";
  const styles =
    variant === "primary"
      ? "bg-[var(--color-maroon)] text-[var(--color-cream)] shadow-scrap hover:shadow-[0_0_30px_color-mix(in_oklab,var(--color-maroon)_60%,transparent)]"
      : "bg-white/80 text-foreground border border-foreground/15 hover:bg-white";

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${base} ${styles}`}
    >
      {children}
      <span aria-hidden>→</span>
    </motion.button>
  );
}
