import type { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Subtle, modern button — no cursor tracking. Smooth lift + glow on hover.
 */
export function MagneticButton({
  children,
  href,
  className = "",
  onClick,
  type = "button",
  as = "a",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  as?: "a" | "button";
}) {
  const base =
    "relative inline-flex items-center gap-3 rounded-full px-8 py-4 font-medium tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-15px_rgba(201,168,76,0.55)] active:translate-y-0";

  if (as === "button") {
    return (
      <motion.button
        type={type}
        onClick={onClick}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`${base} ${className}`}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`${base} ${className}`}
    >
      {children}
    </motion.a>
  );
}
