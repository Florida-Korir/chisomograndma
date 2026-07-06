"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const memories = [
  { image: "/1.jpg", caption: "A moment worth keeping." },
  { image: "/2.jpg", caption: "A calm presence." },
  { image: "/3.jfif", caption: "A smile worth celebrating." },
  { image: "/4.jfif", caption: "A person deeply appreciated." },
  { image: "/5.jfif", caption: "Another reason to be thankful." },
  { image: "/6.jfif", caption: "Wishing you joy and peace." },
];

export default function PolaroidMemoryWall() {
  const [selected, setSelected] = useState<(typeof memories)[0] | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#fbf6ee] px-6 py-20">
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 22 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-[6px] bg-[#ead7aa]/50"
            style={{
              width: 14 + (i % 3) * 5,
              height: 14 + (i % 3) * 5,
              left: `${(i * 17) % 100}%`,
              top: `${(i * 29) % 100}%`,
            }}
            animate={{ rotate: [0, 12, -8, 0], y: [0, -10, 0] }}
            transition={{ duration: 5 + (i % 4), repeat: Infinity }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#c79a3b]">
          Memories & Moments
        </p>

        <h2 className="font-serif text-4xl text-[#8b2f3c] md:text-6xl">
          Polaroid Memory Wall
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#74685f] md:text-lg">
          A few moments, a lot of gratitude. Click any memory to see it closer.
        </p>

        <div className="relative mt-12 overflow-hidden py-10">
          <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-20 bg-gradient-to-r from-[#fbf6ee] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-20 bg-gradient-to-l from-[#fbf6ee] to-transparent" />

          <motion.div
            className="absolute left-0 top-16 h-[2px] w-[300vw] bg-[#c9a46a] shadow-sm"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 36,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <motion.div
            className="flex w-max gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 36,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...memories, ...memories, ...memories].map((memory, index) => (
              <motion.button
                key={`${memory.image}-${index}`}
                onClick={() => setSelected(memory)}
                whileHover={{ scale: 1.04, rotate: 0, y: -6 }}
                className="relative w-[180px] shrink-0 bg-[#fffaf2] p-3 pb-5 shadow-xl shadow-[#8b2f3c]/10 md:w-[210px]"
                style={{ rotate: index % 2 === 0 ? "-2deg" : "2deg" }}
              >
                <div className="absolute -top-6 left-1/2 z-20 h-9 w-3 -translate-x-1/2 rounded-sm bg-[#c89454] shadow-md" />

                <div className="relative h-36 w-full overflow-hidden bg-[#efe3d1] md:h-44">
                  <Image
                    src={memory.image}
                    alt={memory.caption}
                    fill
                    className="object-cover"
                  />
                </div>

                <p className="mt-3 font-serif text-sm text-[#8b2f3c] md:text-base">
                  {memory.caption}
                </p>

                <p className="mt-1 text-sm text-[#c79a3b]">✦</p>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3b1f24]/60 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 30, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-[#fffaf2] p-4 shadow-2xl"
            >
              <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#efe3d1]">
                <Image
                  src={selected.image}
                  alt={selected.caption}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-center font-serif text-xl text-[#8b2f3c]">
                {selected.caption}
              </p>

              <button
                onClick={() => setSelected(null)}
                className="mt-6 w-full rounded-full bg-[#8b2f3c] px-6 py-3 text-white"
              >
                Close memory
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}