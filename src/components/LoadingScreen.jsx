import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/images/logo/logo-transparent.png";

// Brief branded loading screen shown on first paint only. Kept short so it
// reads as a polish touch, not a barrier between the visitor and the site.
export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-primary"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <motion.img
            src={logo}
            alt=""
            aria-hidden="true"
            className="h-20 w-20 object-contain"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
            <div className="loader-bar h-full bg-secondary" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
