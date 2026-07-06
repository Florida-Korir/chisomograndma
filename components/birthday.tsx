"use client";

import { useState } from "react";
import {
  Gift,
  Phone,
  Heart,
  Sparkles,
  Lock,
  CheckCircle2,
  MessageCircle,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PolaroidMemoryWall from "@/components/PolaroidMemoryWall";

const PASS_SCORE = 4;

const gifts = [
  {
    title: "Airtime Gift",
    icon: Phone,
    content:
      "A little airtime gift has been prepared for you. Click the button below to claim it.",
    airtime: true,
  },
  {
    title: "Birthday Challenge",
    icon: Heart,
    content:
      "Score at least 4 points out of 8. If you pass, choose one lucky gift box before going to Gift 3.",
    challenge: true,
  },
  {
    title: "Memory Wall",
    icon: Sparkles,
    content: "A few little memories, moments, and appreciation notes.",
    memories: true,
  },
  {
    title: "Gift of Your Choice",
    icon: MessageCircle,
    content:
      "This gift is your choice. Send Florida what birthday gift or wish you would like.",
    choice: true,
  },
];

const puzzles = [
  {
    title: "Find the Odd One",
    instruction: "One flower is different. Click it.",
    items: ["🌹", "🌹", "🌹", "🌹", "🌷", "🌹", "🌹", "🌹", "🌹"],
    answer: "🌷",
  },
  {
    title: "Pattern Puzzle",
    instruction: "What comes next? 2, 4, 8, 16, ?",
    options: ["24", "32", "64"],
    answer: "32",
  },
  {
    title: "Find the Cake",
    instruction: "Find the birthday cake hidden in the party.",
    items: ["🎈", "⭐", "🎁", "✨", "🎂", "🌹", "🎉", "💫", "🎈"],
    answer: "🎂",
  },
  {
    title: "Unscramble",
    instruction: "Unscramble: A J C O B",
    options: ["Jaboc", "Jacob", "Jocab"],
    answer: "Jacob",
  },
  {
    title: "Memory Match",
    instruction: "What best describes Jacob today?",
    options: ["Celebrated", "Ignored", "Rushed"],
    answer: "Celebrated",
  },
  {
    title: "Birthday Logic",
    instruction: "If Gift 2 unlocks Gift 3, what unlocks Gift 4?",
    options: ["Gift 1", "Gift 3", "Nothing"],
    answer: "Gift 3",
  },
  {
    title: "Appreciation",
    instruction: "Which word best matches appreciation?",
    options: ["Gratitude", "Pressure", "Noise"],
    answer: "Gratitude",
  },
  {
    title: "Final Wish",
    instruction: "Choose the best birthday wish.",
    options: ["Peace, joy, and success", "More stress", "Endless meetings"],
    answer: "Peace, joy, and success",
  },
];

const luckyGifts = [
  {
    title: "One Free Favor",
    description: "One free favor from Florida — you decide what it is.",
    placeholder: "Write the free favor you want...",
  },
  {
    title: "Coffee or Dinner Date",
    description: "Coffee or dinner at your own time, your choice.",
    placeholder: "Write when and where you would like the coffee or dinner...",
  },
  {
    title: "Ask Me Gift",
    description:
      "A surprise gift you want — ask me, and we shall see what birthday magic can happen.",
    placeholder: "Write the surprise gift you want...",
  },
];

function BirthdayChallenge({
  onPass,
}: {
  onPass: (selectedGift: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [selectedLuckyGift, setSelectedLuckyGift] = useState<number | null>(
    null
  );

  const current = puzzles[step];

  function handleAnswer(value: string, index?: number) {
    const correct =
      "items" in current && "answerIndex" in current
        ? index === current.answerIndex
        : value === current.answer;

    const nextScore = correct ? score + 1 : score;

    setScore(nextScore);
    setFeedback(correct ? "Correct ✨" : "Oops 😂");

    setTimeout(() => {
      setFeedback("");
      if (step === puzzles.length - 1) setDone(true);
      else setStep((s) => s + 1);
    }, 850);
  }

  function chooseLuckyGift(index: number) {
    setSelectedLuckyGift(index);
    onPass(luckyGifts[index].title);
  }

  function retry() {
    setStep(0);
    setScore(0);
    setDone(false);
    setFeedback("");
    setSelectedLuckyGift(null);
  }

  if (done) {
    const passed = score >= PASS_SCORE;

    return (
      <div className="mt-8 rounded-[28px] bg-white/60 p-6">
        {passed ? (
          <>
            <div className="text-5xl">🎉</div>

            <h3 className="mt-4 font-display text-3xl text-wine">
              You Passed
            </h3>

            <p className="mt-3 text-ink/75">
              You scored {score}/{puzzles.length}. Choose only one lucky gift
              box.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {luckyGifts.map((gift, index) => {
                const chosen = selectedLuckyGift === index;
                const faded =
                  selectedLuckyGift !== null && selectedLuckyGift !== index;

                return (
                  <button
                    key={gift.title}
                    disabled={selectedLuckyGift !== null}
                    onClick={() => chooseLuckyGift(index)}
                    className={`rounded-[28px] border border-white/70 bg-[#fff8ee] p-5 shadow-lg transition ${
                      chosen
                        ? "scale-105 border-gold bg-white"
                        : "hover:-translate-y-2"
                    } ${faded ? "opacity-30" : ""}`}
                  >
                    <div className="text-5xl">🎁</div>
                    <p className="mt-4 font-display text-xl text-wine">
                      Box {index + 1}
                    </p>
                  </button>
                );
              })}
            </div>

            {selectedLuckyGift !== null && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 rounded-[28px] bg-white/70 p-6"
              >
                <p className="font-display text-2xl text-wine">
                  {luckyGifts[selectedLuckyGift].title}
                </p>
                <p className="mt-3 leading-7 text-ink/75">
                  {luckyGifts[selectedLuckyGift].description}
                </p>
              </motion.div>
            )}
          </>
        ) : (
          <>
            <div className="text-5xl">😂</div>
            <h3 className="mt-4 font-display text-3xl text-wine">
              Oops, No Lucky Gift Yet
            </h3>
            <p className="mt-3 text-ink/75">
              You scored {score}/{puzzles.length}. You need at least{" "}
              {PASS_SCORE}.
            </p>
            <button
              onClick={retry}
              className="mt-5 rounded-full bg-wine px-6 py-3 text-sm text-white"
            >
              Try Again
            </button>
          </>
        )}
      </div>
    );
  }

  const choices = "items" in current ? current.items : current.options;

  return (
    <div className="mt-8 rounded-[28px] bg-white/60 p-6">
      <div className="mb-5 flex justify-between text-sm text-wine">
        <span>
          Puzzle {step + 1}/{puzzles.length}
        </span>
        <span>
          Score: {score}/{PASS_SCORE}
        </span>
      </div>

      <h3 className="font-display text-3xl text-wine">{current.title}</h3>
      <p className="mt-2 text-ink/70">{current.instruction}</p>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {choices.map((choice, index) => (
          <button
            key={`${choice}-${index}`}
            onClick={() => handleAnswer(choice, index)}
            className="rounded-2xl border border-white/70 bg-white/80 px-3 py-5 text-xl shadow-sm transition hover:bg-[#fff8ee] sm:text-2xl"
          >
            {choice}
          </button>
        ))}
      </div>

      {feedback && (
        <p className="mt-5 font-display text-xl text-wine">{feedback}</p>
      )}
    </div>
  );
}

export function BirthdayMessageAndGifts() {
  const [openGift, setOpenGift] = useState<number | null>(null);
  const [gift2Unlocked, setGift2Unlocked] = useState(false);
  const [gift3Unlocked, setGift3Unlocked] = useState(false);
  const [gift4Unlocked, setGift4Unlocked] = useState(false);
  const [completedFinalGift, setCompletedFinalGift] = useState(false);
  const [chosenLuckyGift, setChosenLuckyGift] = useState("");

  const [luckyGiftMessage, setLuckyGiftMessage] = useState("");
  const [sendingLuckyGift, setSendingLuckyGift] = useState(false);
  const [luckyGiftSent, setLuckyGiftSent] = useState(false);
  const [luckyGiftError, setLuckyGiftError] = useState("");

  const [finalGiftMessage, setFinalGiftMessage] = useState("");
  const [sendingFinalGift, setSendingFinalGift] = useState(false);
  const [finalGiftSent, setFinalGiftSent] = useState(false);
  const [finalGiftError, setFinalGiftError] = useState("");

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function sendAirtime() {
    try {
      setSending(true);
      setError("");

      const res = await fetch("/api/send-airtime", { method: "POST" });
      const data = await res.json();

      if (!res.ok || !data.success) throw new Error("Airtime failed");

      setSent(true);
      setGift2Unlocked(true);
    } catch {
      setError("Airtime failed. Please try again until it goes through.");
    } finally {
      setSending(false);
    }
  }

  async function sendLuckyGiftMessage() {
    try {
      setSendingLuckyGift(true);
      setLuckyGiftError("");

      const res = await fetch("/api/send-lucky-gift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selectedGift: chosenLuckyGift, message: luckyGiftMessage }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error("Failed");

      setLuckyGiftSent(true);
    } catch {
      setLuckyGiftError("Message failed. Please try again.");
    } finally {
      setSendingLuckyGift(false);
    }
  }

  async function sendFinalGiftMessage() {
    try {
      setSendingFinalGift(true);
      setFinalGiftError("");

      const res = await fetch("/api/send-lucky-gift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedGift: "Gift 4 - Gift of Your Choice",
          message: finalGiftMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) throw new Error("Failed");

      setFinalGiftSent(true);
      setCompletedFinalGift(true);
    } catch {
      setFinalGiftError("Message failed. Please try again.");
    } finally {
      setSendingFinalGift(false);
    }
  }

  function goToGift(index: number) {
    if (index === 1 && !gift2Unlocked) return;
    if (index === 2 && (!gift3Unlocked || !luckyGiftSent)) return;
    if (index === 3 && !gift4Unlocked) return;
    setOpenGift(index);
  }

  const selectedLuckyGiftData = luckyGifts.find(
    (gift) => gift.title === chosenLuckyGift
  );

  return (
    <section className="relative px-6 py-20 text-center sm:py-28">
      <div className="mx-auto mt-20 max-w-5xl">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">
          Open your gifts
        </p>

        <h2 className="mt-4 font-display text-4xl text-wine sm:text-5xl">
          A few little birthday gifts
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gifts.map((gift, index) => {
            const Icon = gift.icon;
            const locked =
              (index === 1 && !gift2Unlocked) ||
              (index === 2 && (!gift3Unlocked || !luckyGiftSent)) ||
              (index === 3 && !gift4Unlocked);

            const completed =
              (index === 0 && gift2Unlocked) ||
              (index === 1 && gift3Unlocked && luckyGiftSent) ||
              (index === 2 && gift4Unlocked) ||
              (index === 3 && completedFinalGift);

            return (
              <button
                key={gift.title}
                onClick={() => goToGift(index)}
                className={`group rounded-[32px] border border-white/70 bg-white/45 p-6 shadow-[0_24px_70px_rgba(120,76,65,0.12)] backdrop-blur-md transition ${
                  locked
                    ? "cursor-not-allowed opacity-45"
                    : "hover:-translate-y-2 hover:bg-white/65"
                }`}
              >
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#fff8ee] text-gold shadow-inner">
                  <Gift className="absolute opacity-20" size={54} />
                  {locked ? (
                    <Lock size={30} />
                  ) : completed ? (
                    <CheckCircle2 size={30} />
                  ) : (
                    <Icon size={30} />
                  )}
                </div>

                <p className="mt-5 font-display text-xl text-wine">
                  Gift {index + 1}
                </p>
                <p className="mt-2 text-sm text-ink/70">
                  {locked ? "Locked until the previous gift is done" : gift.title}
                </p>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {openGift !== null && (
            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#3b1f24]/55 px-4 py-6 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                key={openGift}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-[30px] border border-white/70 bg-[#fffaf2]/95 p-5 text-center shadow-[0_30px_90px_rgba(60,30,35,0.35)] backdrop-blur-xl sm:rounded-[36px] sm:p-8"
              >
                <button
                  onClick={() => setOpenGift(null)}
                  className="absolute right-4 top-4 rounded-full bg-white/70 p-2 text-wine shadow-md transition hover:bg-white"
                  aria-label="Close gift"
                >
                  <X size={20} />
                </button>

                <p className="pr-10 font-display text-2xl text-wine">
                  {gifts[openGift].title}
                </p>
                <p className="mt-4 text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
                  {gifts[openGift].content}
                </p>

                {gifts[openGift].airtime && (
                  <>
                    <button
                      onClick={sendAirtime}
                      disabled={sending || sent}
                      className="mt-6 rounded-full bg-wine px-7 py-3 text-sm font-medium text-white transition hover:bg-wine/90 disabled:opacity-60"
                    >
                      {sent
                        ? "Airtime Claimed"
                        : sending
                          ? "Sending Airtime..."
                          : "Claim Airtime"}
                    </button>

                    {sent && (
                      <>
                        <p className="mt-4 text-sm text-gold">
                          Airtime has been sent. Gift 2 is now unlocked.
                        </p>
                        <button
                          onClick={() => goToGift(1)}
                          className="mt-6 rounded-full bg-wine px-7 py-3 text-sm font-medium text-white transition hover:bg-wine/90"
                        >
                          Go to Gift 2
                        </button>
                      </>
                    )}

                    {error && <p className="mt-4 text-sm text-wine">{error}</p>}
                  </>
                )}

                {gifts[openGift].challenge && (
                  <>
                    <BirthdayChallenge
                      onPass={(selectedGift) => {
                        setChosenLuckyGift(selectedGift);
                        setGift3Unlocked(true);
                        setLuckyGiftSent(false);
                        setLuckyGiftMessage("");
                      }}
                    />

                    {gift3Unlocked && chosenLuckyGift && (
                      <div className="mt-8 rounded-[28px] bg-white/70 p-6">
                        <p className="font-display text-xl text-wine">
                          Your lucky gift is: {chosenLuckyGift}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-ink/70">
                          Before going to Gift 3, send Florida the details.
                        </p>

                        <textarea
                          value={luckyGiftMessage}
                          onChange={(e) => setLuckyGiftMessage(e.target.value)}
                          placeholder={
                            selectedLuckyGiftData?.placeholder ||
                            "Write the details here..."
                          }
                          className="mt-5 min-h-32 w-full rounded-2xl border border-white/70 bg-white/80 p-4 text-sm text-ink outline-none focus:ring-2 focus:ring-wine/30"
                        />

                        <button
                          onClick={sendLuckyGiftMessage}
                          disabled={
                            !luckyGiftMessage.trim() ||
                            sendingLuckyGift ||
                            luckyGiftSent
                          }
                          className="mt-5 rounded-full bg-wine px-7 py-3 text-sm font-medium text-white transition hover:bg-wine/90 disabled:opacity-60"
                        >
                          {luckyGiftSent
                            ? "Message Sent"
                            : sendingLuckyGift
                              ? "Sending..."
                              : "Send to Florida"}
                        </button>

                        {luckyGiftError && (
                          <p className="mt-3 text-sm text-wine">
                            {luckyGiftError}
                          </p>
                        )}

                        {luckyGiftSent && (
                          <button
                            onClick={() => goToGift(2)}
                            className="mt-6 rounded-full bg-wine px-7 py-3 text-sm font-medium text-white transition hover:bg-wine/90"
                          >
                            Go to Gift 3
                          </button>
                        )}
                      </div>
                    )}
                  </>
                )}

                {gifts[openGift].memories && (
                  <div className="mt-8 overflow-hidden rounded-[32px]">
                    <PolaroidMemoryWall />
                    <button
                      onClick={() => {
                        setGift4Unlocked(true);
                        goToGift(3);
                      }}
                      className="mt-6 rounded-full bg-wine px-7 py-3 text-sm font-medium text-white transition hover:bg-wine/90"
                    >
                      Go to Gift 4
                    </button>
                  </div>
                )}

                {gifts[openGift].choice && (
                  <div className="mt-8 rounded-[28px] bg-white/60 p-6">
                    <div className="text-5xl">🎁</div>
                    <h3 className="mt-4 font-display text-3xl text-wine">
                      Your Gift, Your Choice
                    </h3>

                    <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-ink/75">
                      Write the final birthday gift, wish, or surprise you would
                      like from Florida.
                    </p>

                    <textarea
                      value={finalGiftMessage}
                      onChange={(e) => setFinalGiftMessage(e.target.value)}
                      placeholder="Write the birthday gift or wish you want..."
                      className="mt-5 min-h-32 w-full max-w-xl rounded-2xl border border-white/70 bg-white/80 p-4 text-sm text-ink outline-none focus:ring-2 focus:ring-wine/30"
                    />

                    <button
                      onClick={sendFinalGiftMessage}
                      disabled={
                        !finalGiftMessage.trim() ||
                        sendingFinalGift ||
                        finalGiftSent
                      }
                      className="mt-5 rounded-full bg-wine px-7 py-3 text-sm font-medium text-white transition hover:bg-wine/90 disabled:opacity-60"
                    >
                      {finalGiftSent
                        ? "Final Wish Sent"
                        : sendingFinalGift
                          ? "Sending..."
                          : "Send Final Wish to Florida"}
                    </button>

                    {finalGiftError && (
                      <p className="mt-3 text-sm text-wine">
                        {finalGiftError}
                      </p>
                    )}

                    {completedFinalGift && (
                      <p className="mt-6 font-display text-2xl text-wine">
                        Congratulations on your birthday, Jacob. May this new
                        year be soft, bright, joyful, successful, and full of
                        beautiful surprises. 
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}