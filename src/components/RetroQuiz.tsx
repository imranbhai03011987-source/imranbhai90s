"use client";

import { useState } from "react";
import Link from "next/link";

interface Question {
  q: string;
  category: string;
  options: string[];
  answer: number;
  fact: string;
}

const QUESTIONS: Question[] = [
  {
    q: "Which 90s sitcom opened with the lyrics: 'Whatever happened to predictability? The milkman, the paperboy, evening TV?'",
    category: "Theme Songs",
    options: ["Family Matters", "Full House", "Step by Step", "Boy Meets World"],
    answer: 1,
    fact: "Full House's iconic theme 'Everywhere You Look' was performed by Jesse Frederick and ran across all 8 seasons on ABC's TGIF!",
  },
  {
    q: "On Saved by the Bell, what was the name of the Bayside High gang's favorite burger hangout?",
    category: "Teen TV",
    options: ["Chubbie's", "The Peach Pit", "The Max", "Central Perk"],
    answer: 2,
    fact: "The Max was owned by magician Max (Ed Alonzo) in Season 1 and remained Bayside's neon-lit hangout for all 4 seasons.",
  },
  {
    q: "Which Family Matters character famously shouted 'Did I do that?!' after every disaster?",
    category: "Catchphrases",
    options: ["Eddie Winslow", "Steve Urkel", "Waldo Geraldo Faldo", "Carl Winslow"],
    answer: 1,
    fact: "Jaleel White was originally hired for a single guest appearance in Episode 12, and his catchphrase turned Steve Urkel into a global icon.",
  },
  {
    q: "On Friends, what was the name of Ross Geller's pet capuchin monkey?",
    category: "Must-See TV",
    options: ["Marcel", "Gunther", "Hugsy", "Smelly Cat"],
    answer: 0,
    fact: "Marcel was actually played by two capuchin monkeys named Monkey and Katie during Season 1 of Friends.",
  },
  {
    q: "Which Saturday morning cartoon introduced Harley Quinn to the DC Universe in 1992?",
    category: "90s Cartoons",
    options: ["X-Men: The Animated Series", "Animaniacs", "Batman: The Animated Series", "Spider-Man"],
    answer: 2,
    fact: "Paul Dini and Bruce Timm created Harley Quinn specifically for the episode 'Joker's Favor' before she ever appeared in comics!",
  },
  {
    q: "In The Fresh Prince of Bel-Air, what city did Will Smith move FROM before arriving in Bel-Air?",
    category: "Theme Songs",
    options: ["Chicago", "West Philadelphia", "Brooklyn", "Detroit"],
    answer: 1,
    fact: "'In West Philadelphia, born and raised, on the playground is where I spent most of my days!'",
  },
  {
    q: "Who was Cory Matthews' wise next-door neighbor, teacher, principal, and college professor on Boy Meets World?",
    category: "TGIF Legends",
    options: ["Mr. Belding", "Mr. Turner", "Mr. George Feeny", "Uncle Jesse"],
    answer: 2,
    fact: "William Daniels played Mr. Feeny across all 7 seasons of Boy Meets World — and Will Friedle improvised the famous 'Feeny Call!'",
  },
  {
    q: "On Home Improvement, why was neighbor Wilson's full face never shown?",
    category: "Behind the Scenes",
    options: [
      "The actor was shy of cameras",
      "It was inspired by Tim Allen's childhood view over a fence",
      "Contract dispute with ABC",
      "He wore a prosthetic mask",
    ],
    answer: 1,
    fact: "Tim Allen remembered being too short as a kid to see over his neighbor's fence, turning Wilson into an iconic mystery.",
  },
  {
    q: "Which 90s Nickelodeon show featured Tommy Pickles, Chuckie Finster, and Angelica?",
    category: "90s Cartoons",
    options: ["Hey Arnold!", "Doug", "Rugrats", "Rocko's Modern Life"],
    answer: 2,
    fact: "Rugrats premiered on August 11, 1991, alongside Doug and Ren & Stimpy as the original three Nicktoons.",
  },
  {
    q: "What was the name of the famous teen diner in Beverly Hills, 90210?",
    category: "Teen Drama",
    options: ["The Bronze", "The Peach Pit", "Monk's Cafe", "The Max"],
    answer: 1,
    fact: "Owned by Nat Bussichio (Joe E. Tata), The Peach Pit was the heart of West Beverly Hills.",
  },
  {
    q: "On Seinfeld, what holiday did Frank Costanza invent for 'the rest of us'?",
    category: "Must-See TV",
    options: ["Kramerica Day", "Serenity Day", "Festivus", "Shrinkage Day"],
    answer: 2,
    fact: "Complete with an unadorned aluminum pole and the 'Airing of Grievances,' Festivus was based on writer Dan O'Keefe's real family tradition!",
  },
  {
    q: "On Buffy the Vampire Slayer, what was the name of Buffy's hometown?",
    category: "90s Cult Classics",
    options: ["Capeside", "Sunnydale", "Smallville", "Mystic Falls"],
    answer: 1,
    fact: "Sunnydale, California sat directly on top of the Hellmouth — making Sunnydale High the most dangerous school of the 90s.",
  },
];

export function RetroQuiz() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const cur = QUESTIONS[idx];

  function pick(optIdx: number) {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === cur.answer) setScore((s) => s + 1);
  }

  function next() {
    if (idx + 1 >= QUESTIONS.length) {
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  }

  function reset() {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  const rank =
    score >= 10
      ? { title: "🏆 90s TV ELITE LEGEND", color: "text-[#39FF14]", msg: "You lived and breathed TGIF, Nicktoons, and Must-See TV. Pure VHS royalty!" }
      : score >= 7
      ? { title: "📼 SOLID TGIF REGULAR", color: "text-[#FFD24A]", msg: "Great score! You definitely rushed home after school for cartoons and sitcom reruns." }
      : { title: "📺 DIAL-UP ROOKIE", color: "text-[#00D9FF]", msg: "Time for a weekend 90s marathon! Browse our VHS Vault below to brush up on your classics." };

  return (
    <div className="my-8 overflow-hidden rounded-2xl border-2 border-black bg-[#10082b] text-white shadow-[6px_6px_0px_#FF1493]">
      {/* VCR Top Bar */}
      <div className="flex items-center justify-between border-b-2 border-black bg-black px-4 py-2.5 font-mono text-xs font-bold tracking-widest">
        <span className="text-[#39FF14]">▶ QUIZ • CH 03</span>
        <span className="text-[#FFD24A]">
          {done ? `FINAL: ${score}/${QUESTIONS.length}` : `Q ${idx + 1} / ${QUESTIONS.length} · SCORE: ${score}`}
        </span>
      </div>

      {!done ? (
        <div className="p-5 sm:p-8">
          <span className="inline-block rounded bg-[#FF1493] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            {cur.category}
          </span>
          <h3 className="mt-3 font-head text-xl sm:text-2xl font-bold leading-snug text-[#F5E6C8]">
            {cur.q}
          </h3>

          <div className="mt-5 grid gap-3">
            {cur.options.map((opt, oIdx) => {
              const isPicked = selected === oIdx;
              const isCorrect = oIdx === cur.answer;
              let btnStyle = "border-white/20 bg-[#1a0d3a] text-[#F5E6C8] hover:border-[#00D9FF] hover:bg-[#00D9FF]/10";
              if (selected !== null) {
                if (isCorrect) {
                  btnStyle = "border-[#39FF14] bg-[#39FF14]/20 text-[#39FF14] font-bold";
                } else if (isPicked) {
                  btnStyle = "border-[#FF1493] bg-[#FF1493]/25 text-[#FF1493]";
                } else {
                  btnStyle = "border-white/10 bg-[#140b2b] text-white/45";
                }
              }
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => pick(oIdx)}
                  disabled={selected !== null}
                  className={`flex w-full items-center justify-between rounded-xl border-2 px-4 py-3 text-left font-sans text-sm sm:text-base transition ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {selected !== null && isCorrect && <span className="text-xs font-mono">✓ CORRECT</span>}
                  {selected !== null && isPicked && !isCorrect && <span className="text-xs font-mono">✕ WRONG</span>}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="mt-5 rounded-xl border border-[#00D9FF]/40 bg-black/40 p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#00D9FF]">
                📼 90s Retro Fact:
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#F5E6C8]">{cur.fact}</p>
              <button
                type="button"
                onClick={next}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border-2 border-black bg-[#FFD24A] px-5 py-2 font-bold uppercase text-xs tracking-wider text-black shadow-[3px_3px_0px_#000] hover:bg-[#ffd966] transition"
              >
                {idx + 1 >= QUESTIONS.length ? "See My 90s Score →" : "Next Question →"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="p-6 sm:p-10 text-center">
          <p className={`font-[family-name:var(--font-bebas)] text-3xl sm:text-5xl tracking-wider ${rank.color}`}>
            {rank.title}
          </p>
          <p className="mt-2 font-mono text-xl font-bold text-white">
            You scored {score} out of {QUESTIONS.length}!
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#F5E6C8]/90">
            {rank.msg}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border-2 border-black bg-[#00D9FF] px-5 py-2.5 font-bold uppercase text-xs tracking-wider text-black shadow-[3px_3px_0px_#000] hover:opacity-90 transition"
            >
              Play Again ↻
            </button>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://www.90stvmemories.com/quizzes")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-black bg-[#1877F2] px-5 py-2.5 font-bold uppercase text-xs tracking-wider text-white shadow-[3px_3px_0px_#000] hover:opacity-90 transition"
            >
              Challenge Friends on Facebook →
            </a>
            <Link
              href="/blog"
              className="rounded-lg border border-white/25 px-5 py-2.5 font-bold uppercase text-xs tracking-wider text-[#F5E6C8] hover:border-[#FF1493] transition"
            >
              Explore All 90s Stories
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
