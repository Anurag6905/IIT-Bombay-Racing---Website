import type { Route } from "./+types/results";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Trophy } from "lucide-react";
import { seo } from "~/lib/seo";
import { results, podiums, type ResultClass } from "~/data/results";
import { carBySlug } from "~/data/cars";
import { Container, PageHero, Tag } from "~/components/ui";
import { Counter, Reveal } from "~/components/motion";
import { Img } from "~/components/Img";
import { cn } from "~/lib/cn";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Results",
    path: "/results",
    description: "Every IIT Bombay Racing result since 2008, including the FS Portugal 2026 double win and the Formula Bharat 2024 championship.",
  });

const filters: { key: "all" | ResultClass; label: string }[] = [
  { key: "all", label: "All" },
  { key: "EV", label: "Electric" },
  { key: "DV", label: "Driverless" },
  { key: "Concept", label: "Concept" },
  { key: "IC", label: "Combustion" },
  { key: "BAJA", label: "BAJA" },
];

export default function Results() {
  const [f, setF] = useState<(typeof filters)[number]["key"]>("all");
  const list = useMemo(() => results.filter((r) => f === "all" || r.cls === f), [f]);
  const bySeason = useMemo(() => {
    const m = new Map<string, typeof list>();
    list.forEach((r) => m.set(r.season, [...(m.get(r.season) ?? []), r]));
    return [...m.entries()];
  }, [list]);
  const wins = results.filter((r) => r.rank === 1).length;

  return (
    <>
      <PageHero
        eyebrow="Results & achievements"
        title="Racing up the ladder"
        outline="P1"
        intro="Two overall titles in Portugal, a national championship, five Formula Student Awards at Silverstone, and a list of India's firsts."
        image={<Img name="photos/fsch-flag" alt="" priority className="h-full w-full" />}
      >
        <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 sm:mt-10 sm:flex sm:max-w-none sm:flex-wrap sm:gap-10">
          {[
            { v: results.length, l: "Results on record" },
            { v: wins, l: "Overall wins" },
            { v: podiums.length, l: "Podiums & titles" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-4xl font-bold sm:text-5xl">
                <Counter value={s.v} />
              </div>
              <div className="mt-1 font-mono text-[0.65rem] uppercase leading-snug tracking-[0.12em] text-muted sm:text-xs sm:tracking-[0.2em]">{s.l}</div>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Highlight cards */}
      <Container className="pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {podiums.slice(0, 3).map((r, i) => (
            <Reveal key={r.competition + r.cls} delay={i * 0.08}>
              <div className={cn("relative h-full overflow-hidden rounded-3xl p-6 sm:p-8", i === 0 ? "bg-brand" : "card")}>
                <Trophy className="size-7" />
                <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-white/70 sm:mt-10 sm:tracking-[0.2em]">
                  {r.competition} · {r.year}
                </p>
                <p className="mt-2 font-display text-[1.75rem] font-bold leading-tight md:text-2xl lg:text-3xl">{r.headline}</p>
                <div className="absolute -bottom-8 -right-2 font-display text-[8rem] font-black leading-none text-white/10">P{r.rank}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <section className="border-t border-line bg-ink-2 py-20">
        <Container>
          <div className="mb-14 flex flex-wrap gap-2" role="tablist" aria-label="Filter by class">
            {filters.map((x) => (
              <button
                key={x.key}
                role="tab"
                aria-selected={f === x.key}
                onClick={() => setF(x.key)}
                className={cn(
                  "relative rounded-full border px-5 py-2.5 text-sm font-medium transition",
                  f === x.key ? "border-transparent text-white" : "border-white/10 text-white/60 hover:text-white",
                )}
              >
                {f === x.key && <motion.span layoutId="res-pill" className="absolute inset-0 rounded-full bg-magenta" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className="relative">{x.label}</span>
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="absolute bottom-0 left-[5.5rem] top-0 hidden w-px bg-gradient-to-b from-magenta via-purple to-transparent md:block" />
            <AnimatePresence mode="popLayout">
              {bySeason.map(([season, rs]) => (
                <motion.div
                  key={season}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative mb-12 grid gap-6 md:grid-cols-[11rem_1fr]"
                >
                  <div className="md:sticky md:top-28 md:self-start">
                    <span className="font-display text-2xl font-bold">{season}</span>
                    <span className="absolute left-[5.2rem] top-3 hidden size-3 rounded-full border-2 border-magenta bg-ink md:block" />
                  </div>
                  <div className="grid gap-4 lg:grid-cols-2">
                    {rs.map((r) => {
                      const car = r.car ? carBySlug(r.car) : undefined;
                      return (
                        <div key={r.competition + r.cls + r.year} className={cn("card p-6 transition hover:border-white/20", r.podium && "glow-ring")}>
                          <div className="flex flex-wrap items-center gap-2">
                            <Tag>{r.year}</Tag>
                            <Tag className={r.cls === "DV" ? "border-magenta/60 bg-magenta/25" : ""}>{filters.find((x) => x.key === r.cls)?.label}</Tag>
                            {car && (
                              <Link to={`/cars/${car.slug}`} className="ml-auto text-xs text-muted underline-offset-4 hover:text-white hover:underline">
                                {car.name} →
                              </Link>
                            )}
                          </div>
                          <h3 className="mt-5 font-display text-xl font-semibold">{r.competition}</h3>
                          <p className="text-xs text-dim">{r.location}</p>
                          <p className={cn("mt-3 font-display text-lg font-semibold", r.podium ? "text-brand" : "text-white")}>{r.headline}</p>
                          <ul className="mt-4 flex flex-wrap gap-1.5">
                            {r.events.map((e) => (
                              <li key={e} className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/75">
                                {e}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Container>
      </section>
    </>
  );
}
