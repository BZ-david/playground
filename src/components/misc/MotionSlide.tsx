import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

export default function MotionSlide({ children }: PropsWithChildren) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
        opacity: { duration: 0.5 },
        y: { duration: 0.6 },
      }}
    >
      {children}
    </motion.div>
  );
}
