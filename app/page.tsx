import Link from "next/link";
import { ArrowRight, BarChart3, Brain, Play } from "lucide-react";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="hero-grid absolute inset-0 opacity-50" />
      <nav className="relative z-10 flex h-20 items-center justify-between px-6 lg:px-12">
        <Link href="/" className="flex items-center gap-3 font-bold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 text-lg text-white">♞</span>
          <span>CHECKMATE <span className="text-emerald-400">ACADEMY</span></span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="button-secondary hidden sm:inline-flex">Log in</Link>
          <Link href="/signup" className="button-primary">Get started</Link>
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Your chess journey starts here
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Learn. Play.<br /><span className="text-emerald-400">Analyze. Master.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            A complete chess academy built to help every player—from first move to tournament level—improve with purpose.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="button-primary h-12 px-6"><Play size={18} fill="currentColor" /> Start learning free</Link>
            <Link href="/login" className="button-secondary h-12 px-6">Explore the academy <ArrowRight size={18} /></Link>
          </div>
          <div className="mt-10 flex gap-8 text-sm text-slate-400">
            <span><strong className="block text-xl text-white">3</strong> skill levels</span>
            <span><strong className="block text-xl text-white">10+</strong> learning modules</span>
            <span><strong class="block text-xl text-white">∞</strong> opportunities</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-8 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#11151a] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div><p className="text-xs text-slate-500">DAILY LESSON</p><p className="mt-1 font-bold">Knight patterns</p></div>
              <Brain className="text-emerald-400" />
            </div>
            <div className="grid aspect-square grid-cols-8 overflow-hidden rounded-xl border border-white/5">
              {Array.from({ length: 64 }, (_, i) => {
                const row = Math.floor(i / 8); const col = i % 8;
                const isLight = (row + col) % 2 === 0;
                return <div key={i} className={isLight ? "bg-[#dce8d4]" : "bg-[#3e7d5a]"}><span className="flex h-full items-center justify-center text-2xl sm:text-4xl">{i === 27 ? "♞" : i === 36 ? "♟" : i === 28 ? "♙" : i === 44 ? "♜" : ""}</span></div>;
              })}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-black/20 p-3">
              <div className="flex items-center gap-3"><BarChart3 size={18} className="text-emerald-400" /><div><p class="text-xs text-slate-500">Lesson progress</p><p className="text-sm font-semibold">Intermediate · 68%</p></div></div>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-emerald-400" /></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
