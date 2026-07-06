"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flower2, Star, Sparkle } from "lucide-react";
import Image from "next/image";
import { surprises, type Surprise } from "@/lib/birthdayContent";

const ICONS = [Flower2, Star, Sparkle];

type FallingItem = {
  id: number;
  left: number;
  duration: number;
  IconComp: (typeof ICONS)[number];
  surprise: Surprise;
  size: number;
};

let uid = 0;

export function 
FallingSurprises() {
  const [items, setItems] = useState<FallingItem[]>([]);
  const [popup, setPopup] = useState<Surprise | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => {
        if (prev.length >= 7) return prev;

        const surprise = surprises[Math.floor(Math.random() * surprises.length)];
        const IconComp = ICONS[Math.floor(Math.random() * ICONS.length)];

        return [
          ...prev,
          {
            id: uid++,
            left: 6 + Math.random() * 88,
            duration: 6 + Math.random() * 4,
            IconComp,
            surprise,
            size: 28 + Math.random() * 16,
          },
        ];
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function catchItem(item: FallingItem) {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    setPopup(item.surprise);

    const timeout = item.surprise.type === "photo" ? 4200 : 2600;

    setTimeout(() => {
      setPopup((current) => (current === item.surprise ? null : current));
    }, timeout);
  }

  function removeItem(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(to_bottom,#f8f1e8_0%,#f8f1e8_22%,#f8f1e8_42%,#f7f1e9_52%,#f2f3f3_60%,#e8f3fa_68%,#d4ebf8_76%,#e8f3fa_84%,#f4f1ec_92%,#f8f1e8_100%)] px-6 py-24 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#f8f1e8] via-[#f8f1e8] via-40% to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#f8f1e8] via-[#f8f1e8] via-40% to-transparent" />

      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d8b46b]/25 to-transparent" />

      <div className="pointer-events-none absolute left-[8%] top-[16%] h-40 w-40 rounded-full bg-[#d9b978]/[0.08] blur-3xl" />
      <div className="pointer-events-none absolute right-[12%] top-[62%] h-72 w-72 rounded-full bg-[#b7def2]/[0.28] blur-[120px]" />
      <div className="pointer-events-none absolute left-[18%] bottom-[12%] h-56 w-56 rounded-full bg-[#fff8ee]/70 blur-[100px]" />

      <div className="relative mx-auto max-w-5xl">
        <span className="text-xs uppercase tracking-[0.35em] text-[#b78d43]">
          A little game
        </span>

        <h2 className="mt-5 font-display text-4xl font-medium text-[#823641] sm:text-5xl">
          Catch a little joy
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#756963]">
          Tap the falling stars and flowers to reveal something for you.
        </p>

        <div className="mx-auto mt-6 flex w-40 items-center justify-center gap-3 text-[#caa45c]">
          <span className="h-px flex-1 bg-[#caa45c]/50" />
          <span className="text-sm">♥</span>
          <span className="h-px flex-1 bg-[#caa45c]/50" />
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative mx-auto mt-12 h-[500px] w-full max-w-5xl overflow-hidden rounded-[38px] border border-white/70 bg-white/25 shadow-[0_30px_90px_rgba(82,124,151,0.18)] backdrop-blur-md"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#fffdf9bb_0%,#ffffff55_40%,#e6f4fb66_68%,#fffdf9cc_100%)]" />

        {items.map((item) => (
          <motion.button
            key={item.id}
            aria-label="Catch surprise"
            initial={{ top: "-8%" }}
            animate={{ top: "104%" }}
            transition={{ duration: item.duration, ease: "linear" }}
            onAnimationComplete={() => removeItem(item.id)}
            onClick={() => catchItem(item)}
            style={{ left: `${item.left}%` }}
            className="absolute z-10 -translate-x-1/2 text-[#c59a4d] drop-shadow-sm transition-transform hover:scale-125 active:scale-90"
          >
            <item.IconComp
              size={item.size}
              strokeWidth={1.6}
              fill="rgba(197,154,77,0.18)"
            />
          </motion.button>
        ))}

        <AnimatePresence>
          {popup && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 top-1/2 z-20 w-[85%] max-w-xs -translate-x-1/2 -translate-y-1/2"
            >
              {popup.type === "text" ? (
                <div className="rounded-3xl border border-white/70 bg-[#fffaf2]/85 px-6 py-5 text-center shadow-2xl backdrop-blur-md">
                  <p className="font-display text-lg text-[#823641]">
                    {popup.content}
                  </p>
                </div>
              ) : (
                <div className="rounded-3xl border border-white/70 bg-[#fffaf2]/85 p-3 text-center shadow-2xl backdrop-blur-md">
                  <div className="relative h-48 w-full overflow-hidden rounded-xl">
                    <Image
                      src={popup.src}
                      alt={popup.caption ?? "A photo"}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {popup.caption && (
                    <p className="mt-3 text-sm text-[#756963]">
                      {popup.caption}
                    </p>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}