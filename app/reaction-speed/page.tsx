"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  History as HistoryIcon,
  Trash2,
  RefreshCcw,
  Activity,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

type State = "idle" | "waiting" | "ready" | "result" | "early";

interface Entry {
  id: string;
  time: number;
  date: string;
}

const HISTORICAL_BENCHMARKS = [
  { ms: 1, label: "Quantum Gate", desc: "Sub-nanosecond scale operational throughput." },
  { ms: 10, label: "L1 Cache Access", desc: "Digital speed. You are basically a CPU." },
  { ms: 50, label: "Fiber Round Trip", desc: "Lightning fast transmission speeds." },
  { ms: 150, label: "Peak Biological", desc: "Top tier professional-grade synaptic speed." },
  { ms: 215, label: "Human Baseline", desc: "Optimal reaction for a healthy biology." },
  { ms: 300, label: "Vintage Mainframe", desc: "Standard interrupt speed of the 1970s." },
  { ms: 500, label: "Old Dial-up", desc: "Connecting... please wait for the carrier." },
  { ms: 1000, label: "Legacy OS", desc: "Significant input delay detected." },
];

export default function ReactionSpeed() {
  const [state, setState] = useState<State>("idle");
  const [time, setTime] = useState<number | null>(null);
  const [history, setHistory] = useState<Entry[]>([]);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  // Load history
  useEffect(() => {
    const saved = localStorage.getItem("reaction_history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // Save history
  useEffect(() => {
    localStorage.setItem("reaction_history", JSON.stringify(history.slice(0, 10)));
  }, [history]);

  const startTest = useCallback(() => {
    setState("waiting");
    setTime(null);

    const delay = Math.floor(Math.random() * 3000) + 2000;

    timeoutRef.current = setTimeout(() => {
      setState("ready");
      startTimeRef.current = performance.now();
    }, delay);
  }, []);

  const handleClick = (e: React.PointerEvent) => {
    // CAPTURE IMMEDIATELY: The very first thing we do is record the current high-res timestamp
    const now = performance.now();

    // Prevent default to avoid any scroll/zoom interference during test
    if (state === "waiting" || state === "ready") {
      e.preventDefault();
    }

    if (state === "idle" || state === "result" || state === "early") {
      startTest();
      return;
    }

    if (state === "waiting") {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setState("early");
      return;
    }

    if (state === "ready") {
      // Calculate delta using the 'now' captured at the start of the function call
      const reactionTime = Math.floor(now - startTimeRef.current);
      setTime(reactionTime);
      setState("result");

      const newEntry: Entry = {
        id: Math.random().toString(36).substr(2, 9),
        time: reactionTime,
        date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setHistory((prev) => [newEntry, ...prev].slice(0, 10));
    }
  };

  const getBenchmark = (ms: number) => {
    return HISTORICAL_BENCHMARKS.find((b) => ms <= b.ms) || HISTORICAL_BENCHMARKS[HISTORICAL_BENCHMARKS.length - 1];
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("reaction_history");
  };

  // Memoized average to avoid recalc
  const averageTime = useMemo(() => {
    if (history.length === 0) return 0;
    return (history.reduce((a, b) => a + b.time, 0) / history.length).toFixed(0);
  }, [history]);

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-primary/10 overflow-x-hidden flex flex-col">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_30%),linear-gradient(180deg,#101114_0%,#0a0b0d_100%)]" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />
      <div className="fixed inset-0 -z-10 bg-[url('/textures/grains.png')] opacity-[0.02] pointer-events-none" />

      {/* --- STANDARDIZED MASTROVIA NAVBAR --- */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Brand Left */}
          <Link href="/" className="flex items-center gap-3 group shrink-0 w-[120px] sm:w-[200px]">
            <div className="relative w-8 h-8 flex items-center justify-center overflow-hidden">
              <Image
                src="/mastrovia-logo.webp"
                alt="Mastrovia Logo"
                width={32}
                height={32}
                className="object-contain transition-transform group-hover:scale-110"
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold tracking-tight text-base uppercase leading-none">
                Mastrovia <span className="text-muted-foreground/40 font-light italic text-xs">Lab</span>
              </span>
              <span className="text-[7px] font-mono text-muted-foreground/60 uppercase tracking-[0.2em] mt-0.5">
                fun.mastrovia.com
              </span>
            </div>
          </Link>

          {/* Title Center */}
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <span className="text-[9px] font-mono text-primary/60 uppercase tracking-[0.3em] leading-none mb-1">
              Experiment_02
            </span>
            <h1 className="text-sm sm:text-lg font-black tracking-tighter uppercase italic leading-none text-foreground whitespace-nowrap">
              Reaction Speed
            </h1>
          </div>

          {/* Exit Right */}
          <div className="flex justify-end w-[120px] sm:w-[200px]">
            <Link
              href="/"
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors bg-secondary/30 hover:bg-secondary/50 px-3 sm:px-4 py-2 border border-border/40 group shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span className="hidden sm:inline">Exit_Lab</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* --- STATS TOOLBAR (15-Puzzle Modular Style) --- */}
      <div className="sticky top-16 z-40 bg-background/50 backdrop-blur-md border-b border-border/40">
        <div className="max-w-lg mx-auto h-14 px-6 flex items-center justify-between">
          <div className="flex items-center flex-1 justify-center gap-12">
            <div className="flex flex-col justify-center items-center min-w-[70px]">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 font-bold leading-none mb-1">
                Avg_Ms
              </span>
              <span className="text-xl font-mono leading-none tracking-tighter tabular-nums text-foreground font-black">
                {averageTime}
              </span>
            </div>
            <div className="w-px h-6 bg-border/20" />
            <div className="flex flex-col justify-center items-center min-w-[60px]">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 font-bold leading-none mb-1">
                Trials
              </span>
              <span className="text-xl font-mono leading-none tracking-tighter tabular-nums text-foreground font-black">
                {history.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN INTERFACE --- */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="w-full flex flex-col gap-3 text-center mb-8 md:mb-10">
          <p className="text-sm text-white/50">Click to start. Wait for the screen to change. Then click as fast as you can.</p>
        </div>

        <motion.div
          onPointerDown={handleClick}
          layout
          className={`relative flex w-full min-h-[360px] sm:min-h-[420px] rounded-[2rem] border p-5 sm:p-6 md:p-8 transition-all duration-500 cursor-pointer overflow-hidden ${
            state === "waiting"
              ? "border-amber-400/30 bg-amber-400/8 shadow-[0_24px_80px_rgba(251,191,36,0.08)]"
              : state === "ready"
              ? "border-emerald-400/40 bg-emerald-400/12 shadow-[0_28px_100px_rgba(52,211,153,0.14)]"
              : state === "early"
              ? "border-destructive/30 bg-destructive/8"
              : "border-white/10 bg-white/[0.045] hover:border-white/20"
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent)] pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-5 rounded-[1.5rem] border border-white/6" />
          </div>

          <div className="relative z-10 flex w-full flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
            {state === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex w-full flex-1 flex-col items-center justify-center gap-6 text-center"
              >
                <div className="flex size-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                  <Zap className="w-9 h-9 text-primary" />
                </div>
                <div className="space-y-3 px-4">
                  <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.05em] text-white">Reaction test</h2>
                  <p className="text-sm sm:text-base text-white/58">Click anywhere to begin.</p>
                  <div className="inline-flex rounded-full border border-white/10 px-4 py-2 text-xs text-white/45">
                    Wait for green, then click immediately.
                  </div>
                </div>
              </motion.div>
            )}

            {state === "waiting" && (
              <motion.div
                key="waiting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex w-full flex-1 flex-col items-center justify-center text-center"
              >
                <div className="flex gap-2 mb-4">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-amber-300/80"
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </div>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-semibold tracking-[-0.06em] text-white">
                  Wait
                </h2>
                <p className="mt-4 text-sm text-white/55">Hold steady until the screen turns green.</p>
              </motion.div>
            )}

            {state === "ready" && (
              <motion.div
                key="ready"
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex w-full flex-1 flex-col items-center justify-center text-center"
              >
                <div className="absolute inset-0 bg-emerald-400/10" />
                <h2 className="text-6xl sm:text-8xl md:text-[9rem] font-semibold text-emerald-300 tracking-[-0.07em]">
                  Click
                </h2>
                <p className="mt-4 text-sm text-emerald-100/80">Now.</p>
              </motion.div>
            )}

            {state === "early" && (
              <motion.div
                key="early"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex w-full flex-1 flex-col items-center justify-center gap-6 text-center"
              >
                <div className="flex size-20 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10">
                  <Activity className="w-9 h-9 text-destructive" />
                </div>
                <div className="space-y-2 px-4">
                  <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.05em] text-white">Too early</h2>
                  <p className="text-sm text-white/55">Click to try again.</p>
                </div>
              </motion.div>
            )}

            {state === "result" && time && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex w-full flex-1 flex-col items-center justify-center p-2 sm:p-4"
              >
                <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-[1fr_320px] md:items-center">
                  <div className="flex flex-col items-center justify-center text-center">
                    <p className="text-sm text-white/45">Your time</p>
                    <div className="mt-3 flex items-baseline justify-center gap-1">
                      <span className="text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-semibold tracking-[-0.07em] leading-none tabular-nums text-white">
                        {time}
                      </span>
                      <span className="text-lg sm:text-2xl text-white/40">ms</span>
                    </div>
                    <button
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        startTest();
                      }}
                      className="mt-6 hidden md:inline-flex items-center gap-3 rounded-full border border-white/10 px-5 py-3 text-sm text-white/72 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <RefreshCcw className="w-4 h-4" />
                      Try again
                    </button>
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 text-center">
                    <p className="text-xs uppercase tracking-[0.24em] text-white/38">Benchmark</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">{getBenchmark(time).label}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/58">{getBenchmark(time).desc}</p>
                  </div>
                </div>
                <button
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    startTest();
                  }}
                  className="md:hidden mt-6 w-full max-w-xs rounded-full bg-white px-5 py-3 text-sm font-semibold text-black active:scale-95 transition-transform"
                >
                  Try again
                </button>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* --- SUPPLEMENTARY DATA --- */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
          {/* Timeline Log */}
          <div className="lg:col-span-7 rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 sm:p-8">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-full border border-white/10 bg-white/[0.04] p-2">
                  <HistoryIcon className="w-4 h-4 text-primary" />
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.03em] text-white">Recent attempts</h3>
              </div>
              <button
                onPointerDown={(e) => {
                  e.stopPropagation();
                  clearHistory();
                }}
                className="w-fit rounded-full border border-white/10 px-4 py-2 text-sm text-white/55 transition-colors hover:bg-white/5 hover:text-white"
              >
                <Trash2 className="w-4 h-4" /> Clear
              </button>
            </div>

            <div className="space-y-4">
              {history.length > 0 ? (
                history.map((entry, idx) => (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={entry.id}
                    className="flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-black/10 p-5 transition-colors hover:border-white/20"
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-[11px] font-mono text-white/28 tracking-widest">
                        LOG.{history.length - idx}
                      </span>
                      <span className="text-3xl font-semibold tabular-nums tracking-[-0.04em] text-white">
                        {entry.time}
                        <span className="ml-1 text-sm text-white/38">ms</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:flex flex-col items-end">
                        <span className="text-[11px] font-mono text-white/34 uppercase tracking-widest">Time</span>
                        <span className="text-[12px] text-white/58 font-medium">{entry.date}</span>
                      </div>
                      <div
                        className={`h-2 w-2 rounded-full ${entry.time < 250 ? "bg-emerald-300" : "bg-white/30"}`}
                      />
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="rounded-[1.5rem] border border-dashed border-white/10 py-16 text-center text-sm text-white/35">
                  No attempts yet.
                </div>
              )}
            </div>
          </div>

          {/* Theoretical Analytics */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 flex flex-col gap-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full border border-white/10 bg-white/[0.04] p-2">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.03em] text-white">Session summary</h3>
              </div>

              <div className="space-y-6">
                {[
                  { label: "Average", value: `${averageTime}ms`, color: "text-white" },
                  { label: "Best score", value: history.length ? `${Math.min(...history.map((entry) => entry.time))}ms` : "--" },
                  { label: "Attempts", value: String(history.length) },
                ].map((stat, i) => (
                  <div key={i} className="flex items-end justify-between border-b border-white/8 pb-4 last:border-b-0 last:pb-0">
                    <span className="text-[11px] text-white/34 uppercase tracking-[0.28em] font-mono">
                      {stat.label}
                    </span>
                    <span className={`text-3xl font-semibold tracking-[-0.05em] ${stat.color ?? "text-white"}`}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-black/10 p-8">
              <h4 className="text-lg font-semibold tracking-[-0.03em] text-white">Tip</h4>
              <p className="mt-3 text-sm leading-7 text-white/58">
                Reaction time changes with focus, fatigue, and repetition. Run a few attempts and compare your average
                instead of judging one score.
              </p>
            </div>
          </div>

          <div className="lg:col-span-12 mt-10 border-t border-white/10 pt-10">
            <div className="max-w-4xl mx-auto">
              <h2 className="mb-10 text-center text-3xl md:text-4xl font-semibold tracking-[-0.05em] text-white">
                What your score means
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8">
                  <div className="mb-4 text-xs font-mono uppercase tracking-widest text-white/35">Baseline</div>
                  <h3 className="mb-3 text-2xl font-semibold text-white">Around 250ms</h3>
                  <p className="text-sm leading-7 text-white/58">
                    This is a typical human reaction time and a good reference point for most players.
                  </p>
                </div>

                <div className="rounded-[1.75rem] border border-primary/20 bg-primary/8 p-8">
                  <div className="mb-4 text-xs font-mono uppercase tracking-widest text-primary">Fast range</div>
                  <h3 className="mb-3 text-2xl font-semibold text-white">150ms to 200ms</h3>
                  <p className="text-sm leading-7 text-white/70">
                    This is strong performance and usually reflects good focus and quick visual response.
                  </p>
                </div>

                <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8">
                  <div className="mb-4 text-xs font-mono uppercase tracking-widest text-white/35">Reference</div>
                  <h3 className="mb-3 text-2xl font-semibold text-white">Faster than a blink</h3>
                  <p className="text-sm leading-7 text-white/58">
                    A typical blink takes about 300ms, so a 200ms reaction is quicker than that.
                  </p>
                </div>
              </div>

              <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-black/10 p-8">
                <h4 className="text-lg font-semibold text-white">Why it changes</h4>
                <p className="mt-3 text-sm leading-7 text-white/58">
                  Sleep, stress, focus, and repetition can all move your score. Compare several attempts for a better
                  picture of your reaction speed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white">Reaction Speed</p>
            <p className="mt-1 text-sm text-white/50">A reaction time game built under Mastrovia.</p>
          </div>

          <Link
            href="https://mastrovia.com"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            Visit mastrovia.com
            <ArrowLeft className="size-4 rotate-180" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
