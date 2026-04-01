import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const games = [
  {
    id: "fifteen-puzzle",
    title: "15-Puzzle",
    description:
      "A tactile sliding puzzle with crisp feedback, focused interaction, and just enough friction to stay satisfying.",
    image: "/fifteen-puzzle/images/fifteen-puzzle-banner.png",
    category: "Logic",
    stack: "React, Zustand, Tailwind",
    href: "/fifteen-puzzle",
  },
  {
    id: "reaction-speed",
    title: "Reaction Speed",
    description:
      "A reaction benchmark stripped back to the essentials, built to feel immediate, readable, and repeatable.",
    image: "/reaction-speed/images/banner.png",
    category: "Timing",
    stack: "React, LocalStorage, CSS",
    href: "/reaction-speed",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.09),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(251,146,60,0.14),transparent_24%),linear-gradient(180deg,#111214_0%,#0a0b0d_100%)]" />
      <div className="fixed inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px] opacity-[0.18]" />

      <nav className="sticky top-0 z-40 border-b border-white/10 bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/mastrovia-logo.webp" alt="Mastrovia" width={34} height={34} className="" />
            <div className="leading-none">
              <p className="text-[11px] uppercase tracking-[0.35em] text-white/50">Mastrovia</p>
              <p className="text-sm font-medium text-white">Playground</p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              className="h-10 rounded-full border border-white/10 px-4 text-xs font-medium text-white/80 hover:bg-white/5 hover:text-white"
            >
              <Link href="https://github.com/mastrovia" target="_blank">
                <Github className="size-4" />
                GitHub
              </Link>
            </Button>
            <Button
              asChild
              className="h-10 rounded-full bg-white px-5 text-xs font-semibold text-black hover:bg-white/90"
            >
              <Link href="#experiments">Explore</Link>
            </Button>
          </div>
        </div>
      </nav>

      <section className="px-6 pb-16 pt-10 sm:pb-24 sm:pt-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-3xl">
            <Badge className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-medium text-white/75">
              <Sparkles className="size-3.5" />
              Mastrovia projects
            </Badge>

            <h1 className="max-w-4xl text-[clamp(2.8rem,10vw,7.2rem)] leading-[0.95] font-semibold tracking-[-0.06em] text-white">
              Mastrovia
              <span className="block text-white/55">projects</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/62 sm:text-base">
              Games and fun builds from the studio.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-11 rounded-full bg-[linear-gradient(135deg,#fff_0%,#f3f3f3_100%)] px-6 text-sm font-semibold text-black hover:opacity-95 sm:h-12"
              >
                <Link href="#experiments">
                  Browse projects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 rounded-full border-white/15 bg-white/5 px-6 text-sm font-medium text-white hover:bg-white/10 sm:h-12"
              >
                <Link href="https://mastrovia.com" target="_blank">
                  Visit studio
                </Link>
              </Button>
            </div>
          </div>

          <aside className="relative mx-auto hidden w-full max-w-xl md:block lg:max-w-none">
            <div className="relative aspect-[4/4.4] sm:aspect-[4/3.7]">
              <div className="absolute inset-x-8 top-0 hidden h-24 rounded-[2rem] border border-white/8 bg-white/[0.03] sm:block" />

              <Link
                href={games[1].href}
                className="absolute right-0 top-6 block w-[78%] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#121316] shadow-[0_28px_80px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={games[1].image}
                    alt={games[1].title}
                    fill
                    className="object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,10,12,0.92),rgba(9,10,12,0.16),transparent)]" />
                </div>
                <div className="p-5">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/35">{games[1].category}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">{games[1].title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/56">Fast, direct, and easy to revisit.</p>
                </div>
              </Link>

              <Link
                href={games[0].href}
                className="absolute bottom-0 left-0 block w-[88%] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#15161a] shadow-[0_28px_80px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={games[0].image}
                    alt={games[0].title}
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,10,12,0.95),rgba(9,10,12,0.2),transparent)]" />
                </div>
                <div className="flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-white/35">{games[0].category}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white">{games[0].title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/58">A classic puzzle with a clean presentation.</p>
                  </div>
                  <span className="hidden rounded-full border border-white/12 px-3 py-1 text-xs text-white/68 sm:inline-flex">
                    02 projects
                  </span>
                </div>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="px-6 pb-24 sm:pb-32" id="experiments">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.28em] text-white/35">Projects</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Games and fun builds from the studio.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/55">
              The homepage stays simple and acts as a clean starting point for the projects published here.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {games.map((game) => (
              <Link
                key={game.id}
                href={game.href}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] transition-transform duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
                  <Image
                    src={game.image}
                    alt={game.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,10,0.82),rgba(8,8,10,0.1),transparent)]" />
                  <div className="absolute left-5 top-5">
                    <Badge className="rounded-full border border-white/12 bg-black/30 px-3 py-1 text-[11px] font-medium text-white/80">
                      {game.category}
                    </Badge>
                  </div>
                </div>

                <div className="grid gap-6 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">{game.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-7 text-white/60">{game.description}</p>
                    </div>
                    <span className="pt-1 text-xs uppercase tracking-[0.24em] text-white/28">{game.id}</span>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/38">{game.stack}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                      Open
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white">Mastrovia Playground</p>
            <p className="mt-1 text-sm text-white/50">Games and fun web projects built under Mastrovia.</p>
          </div>

          <Link
            href="https://mastrovia.com"
            target="_blank"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            Visit mastrovia.com
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </footer>
    </main>
  );
}
