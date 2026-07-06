"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const messages = [
  "You are appreciated.",
  "Your calmness means a lot.",
  "Thank you for your wisdom.",
  "You inspire more than you realize.",
  "You deserve joy and peace.",
  "Your presence is valued.",
  "May this year be kind to you.",
  "Thank you for being you.",
];

type Popup = {
  id: number;
  message: string;
  x: number;
  y: number;
};

export default function Fireflies() {
  const [popup, setPopup] = useState<Popup | null>(null);

  const fireflies = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 7 + Math.random() * 7,
        duration: 5 + Math.random() * 6,
        delay: Math.random() * 3,
        message: messages[i % messages.length],
      })),
    []
  );

  function showMessage(
    e: React.MouseEvent<HTMLButtonElement>,
    message: string,
    id: number
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    setPopup({
      id,
      message,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });

    setTimeout(() => setPopup(null), 2200);
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fbf6ee] px-6 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#fff6d8_0%,#fbf6ee_35%,#f4dfd7_100%)]" />

      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 45 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[#d8aa44]/70 shadow-[0_0_12px_rgba(216,170,68,0.8)]"
            style={{
              left: `${(i * 23) % 100}%`,
              top: `${(i * 37) % 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.3],
              scale: [0.7, 1.6, 0.8],
            }}
            transition={{
              duration: 2 + (i % 4),
              repeat: Infinity,
              delay: i * 0.07,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#c79a3b]">
          Catch a little light
        </p>

        <h2 className="font-serif text-4xl text-[#8b2f3c] md:text-6xl">
          Fireflies of Appreciation
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#74685f] md:text-lg">
          Click the glowing fireflies and let each one reveal a small birthday
          wish.
        </p>
      </div>

      {fireflies.map((fly) => (
        <motion.button
          key={fly.id}
          type="button"
          onClick={(e) => showMessage(e, fly.message, fly.id)}
          className="absolute z-20 rounded-full"
          style={{
            left: `${fly.left}%`,
            top: `${fly.top}%`,
            width: fly.size,
            height: fly.size,
          }}
          animate={{
            x: [0, 30, -20, 18, 0],
            y: [0, -25, 20, -15, 0],
            opacity: [0.45, 1, 0.7, 1, 0.45],
            scale: [1, 1.5, 0.9, 1.3, 1],
          }}
          transition={{
            duration: fly.duration,
            repeat: Infinity,
            delay: fly.delay,
            ease: "easeInOut",
          }}
        >
          <span className="block h-full w-full rounded-full bg-[#f6d46b] shadow-[0_0_18px_rgba(246,212,107,0.95),0_0_38px_rgba(246,212,107,0.55)]" />
        </motion.button>
      ))}

      <AnimatePresence>
        {popup && (
          <motion.div
            key={popup.id}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: -12, scale: 1 }}
            exit={{ opacity: 0, y: -28, scale: 0.9 }}
            transition={{ duration: 0.35 }}
            className="fixed z-50 max-w-[260px] rounded-3xl border border-[#e8cf9b] bg-[#fffaf2]/95 px-5 py-4 text-center font-serif text-lg text-[#8b2f3c] shadow-2xl shadow-[#8b2f3c]/20 backdrop-blur-md"
            style={{
              left: popup.x,
              top: popup.y,
              transform: "translate(-50%, -100%)",
            }}
          >
            {popup.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-[#fbf6ee] to-transparent" />
    </section>
  );
}