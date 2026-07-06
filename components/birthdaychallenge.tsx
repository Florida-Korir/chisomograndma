"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const challenges = [
  {
    title: "Spot the Odd One",
    instruction: "Find the different flower.",
    items: ["🌹", "🌹", "🌹", "🌹", "🌹", "🌷", "🌹", "🌹", "🌹"],
    answer: "🌷",
  },
  {
    title: "Find the Heart",
    instruction: "Only one heart is hiding here.",
    items: ["⭐", "⭐", "⭐", "✨", "⭐", "❤️", "✨", "⭐", "⭐"],
    answer: "❤️",
  },
  {
    title: "Lucky Gift",
    instruction: "Pick the gift with the star.",
    items: ["🎁", "🎁", "🎁"],
    answerIndex: 1,
  },
  {
    title: "Birthday Word",
    instruction: "Choose the correct word.",
    items: ["Happpy", "Happy", "Hapi"],
    answer: "Happy",
  },
  {
    title: "Jacob’s Day",
    instruction: "What are we celebrating?",
    items: ["Meeting", "Birthday", "Monday"],
    answer: "Birthday",
  },
  {
    title: "Best Wish",
    instruction: "Choose the warmest wish.",
    items: ["Peace and joy", "More emails", "Busy days"],
    answer: "Peace and joy",
  },
  {
    title: "Appreciation",
    instruction: "What is Jacob today?",
    items: ["Ignored", "Celebrated", "Forgotten"],
    answer: "Celebrated",
  },
  {
    title: "Final Question",
    instruction: "Ready for your birthday gift?",
    items: ["Yes", "Absolutely", "Of course"],
    answer: "any",
  },
];

export default function BirthdayChallenge() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState("");

  const current = challenges[step];

  function handleClick(item: string, index: number) {
    let correct = false;

    if (current.answer === "any") correct = true;
    else if ("answerIndex" in current) correct = index === current.answerIndex;
    else correct = item === current.answer;

    if (correct) {
      setScore((s) => s + 1);
      setFeedback("Correct ✨");
    } else {
      setFeedback("Oops, not this one 😂");
    }

    setTimeout(() => {
      setFeedback("");

      if (step === challenges.length - 1) {
        setDone(true);
      } else {
        setStep((s) => s + 1);
      }
    }, 900);
  }

  function restart() {
    setStep(0);
    setScore(0);
    setDone(false);
    setFeedback("");
  }

  return (
    <section className="relative overflow-hidden bg-[#fbf6ee] px-6 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#fff3cf_0%,#fbf6ee_45%,#f1d8d1_100%)]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#c79a3b]">
          Birthday Challenge
        </p>

        <h2 className="font-serif text-4xl text-[#8b2f3c] md:text-6xl">
          Unlock Your Gift
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-[#74685f]">
          Score at least 7 points to unlock your birthday surprise.
        </p>

        {!done ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 rounded-[2rem] border border-[#ead7aa] bg-[#fffaf2]/85 p-6 shadow-2xl shadow-[#8b2f3c]/10 backdrop-blur-md"
          >
            <div className="mb-6 flex items-center justify-between text-sm text-[#8b2f3c]">
              <span>
                Question {step + 1} / {challenges.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="mb-6 h-3 overflow-hidden rounded-full bg-[#ead7aa]/50">
              <div
                className="h-full rounded-full bg-[#8b2f3c]"
                style={{ width: `${(score / 7) * 100}%` }}
              />
            </div>

            <h3 className="font-serif text-3xl text-[#8b2f3c]">
              {current.title}
            </h3>

            <p className="mt-3 text-[#74685f]">{current.instruction}</p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {current.items.map((item, index) => (
                <motion.button
                  key={`${item}-${index}`}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => handleClick(item, index)}
                  className="rounded-2xl border border-[#ead7aa] bg-white/80 px-4 py-6 text-3xl shadow-md transition hover:bg-[#fff2d8]"
                >
                  {item}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {feedback && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 font-serif text-xl text-[#8b2f3c]"
                >
                  {feedback}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mt-12 rounded-[2rem] border border-[#ead7aa] bg-[#fffaf2]/90 p-8 shadow-2xl shadow-[#8b2f3c]/10"
          >
            {score >= 7 ? (
              <>
                <div className="text-6xl">🎁</div>
                <h3 className="mt-5 font-serif text-4xl text-[#8b2f3c]">
                  Gift Unlocked
                </h3>
                <p className="mt-4 text-lg leading-8 text-[#74685f]">
                  Congratulations Jacob. You unlocked your birthday gift. May
                  this year bring you peace, joy, success, good health, and many
                  reasons to smile.
                </p>
              </>
            ) : (
              <>
                <div className="text-6xl">😂</div>
                <h3 className="mt-5 font-serif text-4xl text-[#8b2f3c]">
                  Oops, Not Yet
                </h3>
                <p className="mt-4 text-lg text-[#74685f]">
                  The birthday elves say you need at least 7 points. Try again.
                </p>
              </>
            )}

            <button
              onClick={restart}
              className="mt-8 rounded-full bg-[#8b2f3c] px-8 py-3 text-white"
            >
              Play Again
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}