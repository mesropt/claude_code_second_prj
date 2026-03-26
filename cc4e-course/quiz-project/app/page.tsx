"use client";

import { useState } from "react";
import Image from "next/image";

type PersonalityKey = "cozy-classic" | "zen-minimalist" | "indulgent-treat" | "artisan-snob";

const personalities: Record<PersonalityKey, { name: string; tagline: string; coffee: string; image: string }> = {
  "cozy-classic": {
    name: "Cozy Classic",
    tagline: "Comfort in every cup",
    coffee: "Medium Roast Drip",
    image: "/cozy-classic.jpg",
  },
  "zen-minimalist": {
    name: "Zen Minimalist",
    tagline: "Simple. Clean. Perfect.",
    coffee: "Black Coffee, Single Origin",
    image: "/zen-minimalist.jpg",
  },
  "indulgent-treat": {
    name: "Indulgent Treat",
    tagline: "Coffee is dessert",
    coffee: "Mocha with Whip",
    image: "/indulgent-treat.jpg",
  },
  "artisan-snob": {
    name: "Artisan Snob",
    tagline: "You know what you like",
    coffee: "Pour-Over, Single Origin",
    image: "/artisan-snob.jpg",
  },
};

const questions: { question: string; options: { text: string; personality: PersonalityKey }[] }[] = [
  {
    question: "It's Saturday morning. What's the move?",
    options: [
      { text: "Hike somewhere new, no plan", personality: "artisan-snob" },
      { text: "Pajamas, book, do not disturb", personality: "cozy-classic" },
      { text: "Brunch with friends, big table", personality: "indulgent-treat" },
      { text: "Quiet coffee shop with good beans", personality: "zen-minimalist" },
    ],
  },
  {
    question: "Pick a Netflix vibe for tonight:",
    options: [
      { text: "A documentary about something obscure", personality: "artisan-snob" },
      { text: "A cozy comfort rewatch", personality: "cozy-classic" },
      { text: "Reality TV with snacks", personality: "indulgent-treat" },
      { text: "Foreign film with subtitles", personality: "zen-minimalist" },
    ],
  },
  {
    question: "You're at a party. Where are you?",
    options: [
      { text: "Deep in a niche conversation in the corner", personality: "artisan-snob" },
      { text: "On the couch, happy to be included", personality: "cozy-classic" },
      { text: "Everywhere — you know everyone", personality: "indulgent-treat" },
      { text: "Left after an hour, no regrets", personality: "zen-minimalist" },
    ],
  },
  {
    question: "Someone hands you an unfamiliar fruit. You:",
    options: [
      { text: "Look up its origin before eating", personality: "artisan-snob" },
      { text: "Eat it if someone else tries first", personality: "cozy-classic" },
      { text: "Eat it immediately, love surprises", personality: "indulgent-treat" },
      { text: "Try a small bite, assess, decide", personality: "zen-minimalist" },
    ],
  },
  {
    question: "Your ideal vacation is:",
    options: [
      { text: "A remote cabin with no WiFi", personality: "artisan-snob" },
      { text: "A familiar city you've been to before", personality: "cozy-classic" },
      { text: "All-inclusive resort, full send", personality: "indulgent-treat" },
      { text: "A slow train trip through somewhere quiet", personality: "zen-minimalist" },
    ],
  },
];

const initialScores: Record<PersonalityKey, number> = {
  "cozy-classic": 0,
  "zen-minimalist": 0,
  "indulgent-treat": 0,
  "artisan-snob": 0,
};

export default function Home() {
  const [screen, setScreen] = useState<"start" | "quiz" | "result">("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityKey, number>>({ ...initialScores });

  function handleAnswer(personality: PersonalityKey) {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function getResult(): PersonalityKey {
    return (Object.entries(scores) as [PersonalityKey, number][]).reduce(
      (best, [key, val]) => (val > scores[best] ? key : best),
      "cozy-classic" as PersonalityKey
    );
  }

  function reset() {
    setScreen("start");
    setCurrentQuestion(0);
    setScores({ ...initialScores });
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-5"
      style={{ background: "linear-gradient(135deg, #f9a8d4 0%, #fcd34d 50%, #6ee7b7 100%)" }}
      suppressHydrationWarning
    >
      {screen === "start" && (
        <div
          className="bg-white rounded-[32px] p-12 max-w-lg w-full border-2 border-black"
          style={{ boxShadow: "8px 8px 0px #f472b6" }}
        >
          <div className="text-6xl mb-6">☕</div>
          <h1
            className="text-4xl font-black text-gray-900 mb-4 leading-tight"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-lg text-gray-500 font-bold mb-10">
            5 questions. One perfect cup.
          </p>
          <button
            onClick={() => setScreen("quiz")}
            className="w-full bg-yellow-300 border-2 border-black rounded-2xl py-4 text-lg font-black text-gray-900 transition-all hover:-translate-y-1 hover:shadow-lg"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Let&apos;s find out →
          </button>
        </div>
      )}

      {screen === "quiz" && (
        <div
          className="bg-white rounded-[32px] p-10 max-w-lg w-full border-2 border-black"
          style={{ boxShadow: "8px 8px 0px #f472b6" }}
        >
          <div
            className="inline-block bg-yellow-300 border-2 border-black rounded-full px-4 py-1 text-xs font-black uppercase tracking-widest mb-5"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Question {currentQuestion + 1} of {questions.length}
          </div>

          <div className="flex gap-2 mb-8">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`h-2.5 flex-1 rounded-full border-2 border-black ${i <= currentQuestion ? "bg-pink-400" : "bg-gray-200"}`}
              />
            ))}
          </div>

          <h2
            className="text-2xl font-black text-gray-900 mb-8 leading-snug"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            {questions[currentQuestion].question}
          </h2>

          <div className="flex flex-col gap-3">
            {questions[currentQuestion].options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option.personality)}
                className="bg-green-50 border-2 border-black rounded-2xl px-5 py-4 text-left text-base font-bold text-gray-900 transition-all hover:bg-yellow-300 hover:-translate-y-0.5 hover:shadow-md"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {screen === "result" && (() => {
        const result = getResult();
        const p = personalities[result];
        return (
          <div
            className="bg-white rounded-[32px] p-10 max-w-lg w-full border-2 border-black"
            style={{ boxShadow: "8px 8px 0px #f472b6" }}
          >
            <div
              className="inline-block bg-yellow-300 border-2 border-black rounded-full px-4 py-1 text-xs font-black uppercase tracking-widest mb-6"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Your Result
            </div>

            <div className="relative w-full h-52 mb-6 rounded-2xl overflow-hidden border-2 border-black">
              <Image
                src={p.image}
                alt={p.name}
                fill
                className="object-cover"
              />
            </div>

            <h2
              className="text-3xl font-black text-gray-900 mb-2"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              You&apos;re a {p.name}!
            </h2>
            <p className="text-gray-500 font-bold text-lg mb-4">{p.tagline}</p>
            <div className="bg-pink-50 border-2 border-black rounded-2xl px-5 py-4 mb-8">
              <p className="text-sm font-black uppercase tracking-widest text-pink-500 mb-1">
                Your Coffee
              </p>
              <p
                className="text-xl font-black text-gray-900"
                style={{ fontFamily: "var(--font-nunito)" }}
              >
                {p.coffee}
              </p>
            </div>

            <button
              onClick={reset}
              className="w-full border-2 border-black rounded-2xl py-4 text-base font-black text-gray-700 transition-all hover:bg-yellow-300 hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-nunito)" }}
            >
              Take it again ↺
            </button>
          </div>
        );
      })()}
    </div>
  );
}
