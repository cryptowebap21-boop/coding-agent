import { Link } from "wouter";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingCTA() {
  return (
    <Link href="/dashboard">
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 md:hidden w-16 h-16 rounded-full shadow-2xl flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, var(--accent-start), var(--accent-end))",
          boxShadow: "0 8px 32px rgba(0, 255, 213, 0.3)"
        }}
        data-testid="button-floating-cta"
      >
        <Sparkles className="h-6 w-6 text-background" />
      </motion.button>
    </Link>
  );
}
