import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../components/SiteChrome";
import { Banner } from "../../components/Blocks";
import { RetroQuiz } from "../../components/RetroQuiz";
import { JsonLd, abs, breadcrumbLd } from "../../lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Interactive 90s TV Trivia Quiz: Only True 90s Kids Score 10/12 | 90s TV Memories" },
  description: "Test your 1990s television memory with our interactive 12-question 90s TV Trivia Quiz! Guess theme songs, TGIF catchphrases, Saturday morning cartoons & teen dramas.",
  alternates: { canonical: "/quizzes" },
};

export default function QuizzesPage() {
  return (
    <div className="min-h-screen bg-[#0a0a23] text-white selection:bg-[#FF1493] selection:text-white">
      <Header />
      <main className="relative z-10 w-full max-w-full overflow-x-hidden bg-gradient-to-b from-[#1a0a3a] via-[#10082b] to-[#0a0a23] pb-24">
        <JsonLd
          data={[
            breadcrumbLd([["Home", "/"], ["90s TV Quizzes", "/quizzes"]]),
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Interactive 90s TV Trivia Quiz",
              url: abs("/quizzes"),
              description: "Interactive 12-question 1990s television nostalgia quiz covering TGIF sitcoms, Must-See TV, Saturday morning cartoons, and teen dramas.",
              inLanguage: "en-US",
            },
          ]}
        />
        <Banner title="Interactive 90s TV Quiz" />

        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <div className="text-center">
            <span className="inline-block rounded bg-[#FFD24A] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-black">
              ★ 12-QUESTION NOSTALGIA CHALLENGE ★
            </span>
            <h1 className="mt-4 font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl tracking-wider text-[#FF1493] text-stroke-cyan">
              Only True 90s Kids Can Score 10/12 on This Ultimate 90s TV Quiz
            </h1>
            <p className="mx-auto mt-3 max-w-2xl font-serif text-base sm:text-lg text-[#F5E6C8]">
              From Fresh Prince theme lyrics and Steve Urkel catchphrases to Saturday morning Nicktoons and Sunnydale vampires — prove you ruled the 1990s remote control!
            </p>
          </div>

          <RetroQuiz />

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#140b2b]/80 p-6 sm:p-8 text-center">
            <h2 className="font-[family-name:var(--font-bebas)] text-2xl sm:text-3xl tracking-wider text-[#00D9FF]">
              Want the Full Breakdown &amp; Bonus 90s Trivia?
            </h2>
            <p className="mt-2 text-sm text-[#F5E6C8]/85">
              Read our companion deep-dive guide with answer breakdowns, theme song lyrics, and behind-the-scenes stories!
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/posts/ultimate-90s-tv-trivia-quiz-only-true-90s-kids-can-pass"
                className="rounded-lg border-2 border-black bg-[#FF1493] px-5 py-2.5 font-bold uppercase text-xs tracking-wider text-white shadow-[3px_3px_0px_#000] hover:opacity-90 transition"
              >
                Read Full Quiz Article →
              </Link>
              <Link
                href="/posts/top-20-90s-sitcoms"
                className="rounded-lg border border-[#00D9FF]/40 px-5 py-2.5 font-bold uppercase text-xs tracking-wider text-[#00D9FF] hover:bg-[#00D9FF]/10 transition"
              >
                Top 20 90s Sitcoms →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
