"use client";

import { motion } from "framer-motion";

export default function FinalScene() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-950 via-blue-950 to-slate-950 flex items-center justify-center px-6 text-white">
      {/* Stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 90 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.3],
              scale: [0.8, 1.7, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Glow */}
      <div className="absolute h-[420px] w-[420px] rounded-full bg-sky-400/20 blur-3xl" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl text-center"
      >
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mb-4 text-sm uppercase tracking-[0.35em] text-sky-200"
        >
          One last wish
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.02em" }}
          transition={{ delay: 0.7, duration: 1.4 }}
          className="text-5xl font-bold md:text-7xl"
        >
          Happy Birthday Jacob
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-sky-50/90 md:text-xl"
        >
          May this year bring you peace, joy, success, good health, and many
          beautiful reasons to smile.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 1 }}
          className="mt-10 font-serif text-2xl text-yellow-100"
        >
          With appreciation, Florida Korir
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-10 rounded-full border border-white/30 bg-white/10 px-8 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
        >
          Replay the Magic
        </motion.button>
      </motion.div>

      {/* Shooting star */}
      <motion.div
        className="absolute right-[-120px] top-24 h-[2px] w-32 bg-gradient-to-r from-transparent via-white to-transparent"
        animate={{
          x: [-100, -900],
          y: [0, 420],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 5,
        }}
      />
    </section>
  );
}