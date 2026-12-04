import type { Route } from "./+types/cars";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { seo } from "~/lib/seo";
import { cars, type Car } from "~/data/cars";
import { Container, PageHero, SectionHeading, Tag } from "~/components/ui";
import { Img } from "~/components/Img";
import { Reveal } from "~/components/motion";
import { cn } from "~/lib/cn";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Cars",
    path: "/cars",
    description: "Every IIT Bombay Racing car from Vayu (2008) to E14 and the driverless D1 (2026): India's first electric race car, first monocoque and more.",
  });

const eras = ["All", "Combustion", "Off-road", "EVo series", "E-series"] as const;

export default function Cars() {
  const [era, setEra] = useState<(typeof eras)[number]>("All");
  const list = cars.filter((c) => era === "All" || c.era === era);
  const weights = cars
    .map((c) => ({ c, kg: Number(c.headline?.find((h) => h.label === "Weight")?.value.replace(/\D/g, "")) }))
    .filter((x) => x.kg);
  const max = Math.max(...weights.map((w) => w.kg));

  return (
    <>
      <PageHero
        eyebrow="The machines"
        title="Nineteen years of going faster"
        outline="LINEAGE"
        intro="From a petrol single-seater in 2008 to an electric car that drives itself. Every car taught the next one something."
      />

      <Container className="pb-24">
        <div className="sticky top-20 z-20 mb-8 flex justify-center md:top-24 md:mb-10">
          <div className="glass no-scrollbar flex max-w-full gap-0.5 overflow-x-auto rounded-full p-1 sm:gap-1 sm:p-1.5" role="tablist" aria-label="Filter by era">
            {eras.map((e) => (
              <button
                key={e}
                role="tab"
                aria-selected={era === e}
                onClick={() => setEra(e)}
                className={cn("relative min-h-10 shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[0.8rem] font-medium transition sm:px-4 sm:text-sm", era === e ? "text-white" : "text-white/60 hover:text-white")}
              >
                {era === e && <motion.span layoutId="era-pill" className="absolute inset-0 rounded-full bg-magenta" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className="relative">{e}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((car, i) => (
              <CarCard key={car.slug} car={car} index={cars.indexOf(car)} delay={i * 0.04} />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <section className="border-t border-line bg-ink-2 py-24">
        <Container>
          <SectionHeading eyebrow="Getting lighter" title="Weight, car by car" kicker="Every kilogram counts. Here is how the cars changed as we moved from steel frames to carbon tubs." />
          <div className="space-y-3">
            {weights.map(({ c, kg }, i) => (
              <Reveal key={c.slug} delay={i * 0.04}>
                <Link to={`/cars/${c.slug}`} className="group grid grid-cols-[5.75rem_1fr_3.75rem] items-center gap-3 md:grid-cols-[9rem_1fr_5rem] md:gap-4">
                  <span className="font-display text-sm font-semibold md:text-base">
                    {c.name} <span className="font-mono text-xs text-dim">{c.year}</span>
                  </span>
                  <div className="h-3 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="bg-brand h-full rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(kg / max) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                    />
                  </div>
                  <span className="text-right font-mono text-sm tabular-nums text-muted group-hover:text-white">{kg} kg</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

function CarCard({ car, index, delay }: { car: Car; index: number; delay: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
    >
      <Link to={`/cars/${car.slug}`} className="group block overflow-hidden rounded-3xl border border-line bg-surface transition hover:border-magenta/40">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Img name={car.image} alt={`${car.name} (${car.year})`} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-full w-full" imgClassName="transition-transform duration-[1.2s] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent" />
          <span className="absolute right-4 top-2 font-display text-6xl font-black text-white/15">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2">
            <Tag>{car.year}</Tag>
            <Tag>{car.type === "DV" ? "Driverless" : car.type}</Tag>
            {car.code && <Tag>{car.code}</Tag>}
          </div>
          <div className="mt-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold">{car.name}</h2>
              <p className="mt-1.5 text-sm text-muted">{car.first ?? car.tagline}</p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 transition group-hover:border-magenta group-hover:bg-magenta">
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
