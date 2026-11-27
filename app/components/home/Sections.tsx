import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Cpu, Zap, Wrench, Briefcase } from "lucide-react";
import { Img } from "../Img";
import { Button, Container, SectionHeading, Tag } from "../ui";
import { Counter, Marquee, Reveal } from "../motion";
import { cars, currentCar } from "~/data/cars";
import { podiums } from "~/data/results";
import { firsts, stats } from "~/data/site";
import { partners, partnerLogo } from "~/data/partners";
import { cn } from "~/lib/cn";

/* ─── 1. Ticker band ─────────────────────────────────────────── */
export function TickerBand() {
  const items = [
    "1st overall Electric · FS Portugal 2026",
    "1st overall Driverless Cup · FS Portugal 2026",
    "3rd overall · Formula Bharat 2026",
    "1st Statics · Formula Bharat 2026",
    "Formula Bharat 2024 Champions",
    "Since 2007",
  ];
  return (
    <div className="relative z-10 -my-6 overflow-hidden py-6">
      <div className="bg-brand -rotate-2 scale-105 py-4 shadow-[0_20px_60px_-15px_rgba(202,46,102,.6)]">
        <Marquee speed={45}>
          {items.map((t) => (
            <span key={t} className="flex items-center gap-8 px-8 font-display text-lg font-semibold uppercase tracking-wide md:text-2xl">
              {t}
              <span className="checker inline-block size-6 text-white/80" aria-hidden />
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}

/* ─── 2. Big-word manifesto with scroll-lit words + stats ───── */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const text =
    "Since 2007 we have taken students from the Racing Design Lab to the world's toughest engineering competitions. We went electric before anyone else in India, then taught our car to drive itself. In 2026 it won.";
  const words = text.split(" ");
  return (
    <section id="story" className="relative py-28 md:py-40">
      <Container>
        <p className="eyebrow mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-magenta" /> Who we are
        </p>
        <div ref={ref}>
          <p className="max-w-6xl font-display text-[clamp(1.7rem,4vw,3.6rem)] font-semibold leading-[1.12] tracking-tight">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="bg-ink p-6 md:p-10">
              <div className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-bold leading-none">
                <Counter value={s.value} suffix={s.suffix} format={s.value < 1900} />
              </div>
              <div className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─── 3. Current car feature ─────────────────────────────────── */
export function CurrentCar() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.25, 1]);
  const clip = useTransform(scrollYProgress, [0, 0.4], ["inset(12% 8% 12% 8% round 48px)", "inset(0% 0% 0% 0% round 32px)"]);
  return (
    <section ref={ref} className="relative py-10">
      <Container>
        <motion.div style={{ clipPath: clip }} className="relative h-[80svh] min-h-[560px] overflow-hidden rounded-[2rem]">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Img name="photos/e14-pitlane" alt="E14 in the pit lane at FS Portugal 2026" className="h-full w-full" position="40% 60%" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-8 p-6 md:p-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <Tag className="mb-5 border-magenta/50 bg-magenta/20">2025-26 car</Tag>
              <h2 className="font-display text-[clamp(3.5rem,10vw,9rem)] font-black leading-[0.85]">{currentCar.name}</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">{currentCar.story}</p>
              <div className="mt-7">
                <Button to={`/cars/${currentCar.slug}`}>Explore E14</Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:w-[26rem]">
              {currentCar.headline?.map((h, i) => (
                <Reveal key={h.label} delay={i * 0.08} className="glass rounded-2xl p-5">
                  <div className="font-display text-2xl font-semibold">{h.value}</div>
                  <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">{h.label}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ─── 4. Expanding hover panels: what we do ─────────────────── */
const pillars = [
  { title: "Electric", icon: Zap, img: "photos/fsch-laptops", to: "/cars/e14", text: "A 403 V pack, an in-house BMS, torque vectoring and live LTE telemetry, all designed by students." },
  { title: "Driverless", icon: Cpu, img: "photos/d1-crowd", to: "/driverless", text: "LiDAR, stereo vision and a Jetson Orin. D1 finds the cones, maps the track and drives itself." },
  { title: "Mechanical", icon: Wrench, img: "photos/e14-suspension", to: "/cars", text: "Carbon monocoque, planetary gearbox, wings validated in CFD and the wind tunnel." },
  { title: "Business", icon: Briefcase, img: "photos/business-team", to: "/partners", text: "Business plans, partnerships, finance and the story we tell the world." },
];

export function Pillars() {
  const [active, setActive] = useState(0);
  return (
    <section className="py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Four divisions. One car."
          kicker="More than 120 students across engineering and business build every part of the car, from the first sketch to the last lap."
        />
        <div className="flex h-[640px] flex-col gap-3 md:h-[560px] md:flex-row">
          {pillars.map((p, i) => {
            const on = active === i;
            return (
              <motion.div
                key={p.title}
                layout
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-3xl border border-line transition-[flex] duration-700 ease-[cubic-bezier(.16,1,.3,1)]",
                  on ? "flex-[4]" : "flex-1",
                )}
              >
                <Img
                  name={p.img}
                  alt=""
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="absolute inset-0 h-full w-full"
                  imgClassName={cn("transition-transform duration-[1.2s]", on ? "scale-100 grayscale-0" : "scale-110 grayscale")}
                />
                <div className={cn("absolute inset-0 transition-colors duration-700", on ? "bg-gradient-to-t from-ink via-ink/40 to-transparent" : "bg-ink/70")} />
                <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-full border border-white/20 bg-white/5 backdrop-blur">
                      <p.icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-white/60">0{i + 1}</span>
                  </div>
                  <div>
                    <h3
                      className={cn(
                        "font-display font-bold transition-all duration-700",
                        on ? "text-4xl md:text-6xl" : "text-2xl md:[writing-mode:vertical-rl] md:rotate-180 md:text-3xl",
                      )}
                    >
                      {p.title}
                    </h3>
                    <motion.div
                      initial={false}
                      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 20, height: on ? "auto" : 0 }}
                      transition={{ duration: 0.5, delay: on ? 0.2 : 0 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 max-w-md leading-relaxed text-white/80">{p.text}</p>
                      <Link to={p.to} className="mt-5 inline-flex items-center gap-2 font-semibold text-magenta-bright">
                        Learn more <ArrowUpRight className="size-4" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ─── 5. Lineage: horizontal scroll-driven card track ───────── */
export function Lineage() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [distance, setDistance] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", () => {
    const el = trackRef.current;
    if (el) setDistance(el.scrollWidth - window.innerWidth + 64);
  });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const list = [...cars].reverse();
  return (
    <section ref={ref} className={cn("relative", reduce ? "" : "h-[420vh]")}>
      <div className={cn("overflow-hidden", reduce ? "" : "sticky top-0 flex h-screen flex-col justify-center")}>
        <Container className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-magenta" /> The lineage
            </p>
            <h2 className="font-display text-[clamp(2rem,5vw,4.25rem)] font-semibold leading-none">
              {cars.length} cars. <span className="text-outline">One ladder.</span>
            </h2>
          </div>
          <Button to="/cars" variant="ghost" className="hidden md:inline-flex">
            All cars
          </Button>
        </Container>
        <motion.div
          ref={trackRef}
          style={reduce ? undefined : { x }}
          className={cn("flex gap-5 pl-5 sm:pl-8 lg:pl-12", reduce && "overflow-x-auto pb-6")}
        >
          {list.map((car, i) => (
            <Link
              key={car.slug}
              to={`/cars/${car.slug}`}
              className="group relative h-[58vh] max-h-[560px] w-[78vw] shrink-0 overflow-hidden rounded-3xl border border-line bg-surface sm:w-[46vw] lg:w-[30vw]"
            >
              <Img
                name={car.image}
                alt={`${car.name}, ${car.year}`}
                sizes="(min-width: 1024px) 30vw, 80vw"
                className="absolute inset-0 h-full w-full"
                imgClassName="transition-transform duration-[1.2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute left-5 top-5 flex gap-2">
                <Tag>{car.year}</Tag>
                <Tag className={car.type === "DV" ? "border-magenta/60 bg-magenta/30" : ""}>{car.type}</Tag>
              </div>
              <span className="absolute right-5 top-4 font-display text-5xl font-black text-white/10">
                {String(list.length - i).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-3xl font-bold md:text-4xl">{car.name}</h3>
                <p className="mt-2 text-sm text-white/70">{car.first ?? car.tagline}</p>
              </div>
              <span className="absolute bottom-6 right-6 grid size-10 place-items-center rounded-full bg-white text-ink opacity-0 transition group-hover:opacity-100">
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── 6. Results highlights ───────────────────────────────────── */
export function ResultsHighlights() {
  return (
    <section className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="Results"
          title="Podiums at home and abroad"
          kicker={
            <>
              From a Best New Entrant award in Michigan in 2008 to a double win in Portugal in 2026.{" "}
              <Link to="/results" className="text-white underline decoration-magenta underline-offset-4">
                See every result
              </Link>
            </>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {podiums.slice(0, 6).map((r, i) => (
            <Reveal key={r.competition + r.cls + r.year} delay={(i % 3) * 0.08}>
              <div className="card group relative h-full overflow-hidden p-7 transition duration-500 hover:-translate-y-1 hover:border-magenta/50">
                <div className="absolute -right-6 -top-10 font-display text-[9rem] font-black leading-none text-white/[0.04] transition group-hover:text-magenta/10">
                  {r.rank ? `P${r.rank}` : "★"}
                </div>
                <div className="flex items-center gap-2">
                  <Tag>{r.year}</Tag>
                  <Tag className={r.cls === "DV" ? "border-magenta/60 bg-magenta/25" : ""}>{r.cls === "DV" ? "Driverless" : r.cls}</Tag>
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold leading-tight">{r.competition}</h3>
                <p className="text-brand mt-2 font-display text-xl font-semibold">{r.headline}</p>
                <ul className="mt-6 space-y-1.5 text-sm text-muted">
                  {r.events.slice(0, 3).map((e) => (
                    <li key={e} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-magenta" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─── 7. India's firsts ───────────────────────────────────────── */
export function Firsts() {
  return (
    <section className="relative overflow-hidden border-y border-line bg-ink-2 py-24">
      <Container className="mb-12">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-magenta" /> India's firsts
        </p>
      </Container>
      <Marquee speed={60}>
        {firsts.map((f, i) => (
          <div key={i} className="mx-3 w-[22rem] shrink-0 rounded-3xl border border-line bg-ink p-7">
            <div className="text-brand font-display text-5xl font-black">{f.year}</div>
            <p className="mt-4 leading-relaxed text-white/85">{f.text}</p>
          </div>
        ))}
      </Marquee>
    </section>
  );
}

/* ─── 8. Partner wall ─────────────────────────────────────────── */
export function PartnerWall() {
  const title = partners.find((p) => p.tier === "Title")!;
  const rest = partners.filter((p) => p.tier !== "Title" && p.logo);
  const half = Math.ceil(rest.length / 2);
  return (
    <section className="py-28 md:py-36">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading
            className="mb-0 md:mb-0"
            eyebrow="Partners"
            title="Powered by people who believe"
            kicker="Our partners give us parts, tools, expertise and funding. We give them engineers, R&D and a car on the world stage."
          />
          <Reveal>
            <a
              href={title.url}
              target="_blank"
              rel="noreferrer"
              className="glow-ring group relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-[2rem] bg-surface p-12"
            >
              <div className="stripes absolute inset-0 opacity-40" />
              <span className="eyebrow relative">Title sponsor</span>
              <img src={partnerLogo(title)} alt={title.name} className="relative h-20 w-auto transition duration-500 group-hover:scale-105 md:h-28" loading="lazy" />
            </a>
          </Reveal>
        </div>
      </Container>
      <div className="mt-16 space-y-4">
        {[rest.slice(0, half), rest.slice(half)].map((row, r) => (
          <Marquee key={r} reverse={r === 1} speed={50}>
            {row.map((p) => (
              <div key={p.name} className="mx-2 grid h-24 w-52 shrink-0 place-items-center rounded-2xl border border-line bg-white/[0.02] px-6 transition hover:border-white/25 hover:bg-white/[0.05]">
                <img src={partnerLogo(p)} alt={p.name} loading="lazy" className="max-h-11 w-auto max-w-full opacity-75 transition hover:opacity-100" />
              </div>
            ))}
          </Marquee>
        ))}
      </div>
      <Container className="mt-12 flex justify-center">
        <Button to="/partners">Become a partner</Button>
      </Container>
    </section>
  );
}

/* ─── 9. Closing CTA band ─────────────────────────────────────── */
export function JoinBand() {
  return (
    <section className="pb-28">
      <Container>
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            {
              img: "photos/team-switzerland",
              eyebrow: "Students at IIT Bombay",
              title: "Build the next one with us",
              text: "Mechanical, electrical, driverless or business. If you want to build something real, there's a seat for you.",
              cta: "Join the team",
              to: "/join",
            },
            {
              img: "photos/celebration",
              eyebrow: "Alumni, fans and friends",
              title: "Fuel the next season",
              text: "Every contribution goes into parts, testing and travel to compete abroad. Give through the IIT Bombay donation portal.",
              cta: "Support us",
              to: "/support",
            },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <Link to={b.to} className="group relative block h-[520px] overflow-hidden rounded-[2rem] border border-line">
                <Img name={b.img} alt="" sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full" imgClassName="transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                  <p className="eyebrow mb-3">{b.eyebrow}</p>
                  <h3 className="font-display text-4xl font-bold leading-tight md:text-5xl">{b.title}</h3>
                  <p className="mt-4 max-w-md text-white/80">{b.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-ink transition group-hover:bg-magenta group-hover:text-white">
                    {b.cta} <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
