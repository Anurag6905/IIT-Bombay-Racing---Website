import type { Route } from "./+types/car";
import { data, Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { seo } from "~/lib/seo";
import { carBySlug, cars } from "~/data/cars";
import { Button, Container, Tag } from "~/components/ui";
import { Img, imgSrc } from "~/components/Img";
import { Reveal, SplitWords } from "~/components/motion";

export function loader({ params }: Route.LoaderArgs) {
  const car = carBySlug(params.slug);
  if (!car) throw data("Not found", { status: 404 });
  return { slug: car.slug };
}

export const meta: Route.MetaFunction = ({ loaderData }) => {
  const car = loaderData && carBySlug(loaderData.slug);
  if (!car) return seo({ title: "Car not found" });
  return seo({
    title: `${car.name} (${car.year})`,
    path: `/cars/${car.slug}`,
    description: `${car.name}${car.code ? ` (${car.code})` : ""}, ${car.year}. ${car.story}`.slice(0, 158),
    image: imgSrc(car.image, 960),
  });
};

export default function CarPage({ loaderData }: Route.ComponentProps) {
  const car = carBySlug(loaderData.slug)!;
  const i = cars.indexOf(car);
  const prev = cars[i - 1];
  const next = cars[i + 1];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const nameX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <>
      <section ref={ref} className="noise relative isolate flex min-h-[85svh] items-end overflow-hidden pb-12 pt-28 md:min-h-[92svh] md:pb-14 md:pt-32">
        <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
          <Img name={car.heroImage ?? car.image} alt={`${car.name}`} priority className="h-full w-full" />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 to-transparent" />
        <motion.div
          aria-hidden
          style={{ x: nameX }}
          className="text-outline pointer-events-none absolute left-0 top-[22%] -z-10 whitespace-nowrap font-display text-[24vw] font-black leading-none"
        >
          {car.name.toUpperCase()}
        </motion.div>
        <Container>
          <Link to="/cars" className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="size-4" /> All cars
          </Link>
          <div className="flex flex-wrap gap-2">
            <Tag>{car.year}</Tag>
            <Tag>{car.type === "DV" ? "Driverless" : car.type === "BAJA" ? "BAJA off-road" : car.type === "IC" ? "Combustion" : "Electric"}</Tag>
            {car.code && <Tag>{car.code}</Tag>}
          </div>
          <SplitWords as="h1" immediate text={car.name} className="mt-5 font-display text-[clamp(3.5rem,12vw,11rem)] font-black leading-[0.85]" />
          <p className="text-brand mt-4 font-display text-xl font-semibold md:text-2xl">{car.tagline}</p>
        </Container>
      </section>

      {car.headline && (
        <Container className="-mt-2">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
            {car.headline.map((h, k) => (
              <Reveal key={h.label} delay={k * 0.06} className="min-w-0 bg-ink-2 p-5 md:p-8">
                <div className="font-display text-xl font-bold sm:text-2xl md:text-3xl">{h.value}</div>
                <div className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted sm:text-[0.68rem] sm:tracking-[0.18em]">{h.label}</div>
              </Reveal>
            ))}
          </div>
        </Container>
      )}

      <Container className="grid gap-12 py-20 md:gap-16 md:py-24 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Reveal>
            <p className="eyebrow mb-5">The story</p>
            <p className="text-lg leading-relaxed text-white/85 sm:text-xl md:text-2xl">{car.story}</p>
          </Reveal>
          {car.first && (
            <Reveal delay={0.1}>
              <div className="glow-ring mt-10 rounded-3xl bg-surface p-7">
                <Award className="size-6 text-magenta-bright" />
                <p className="mt-4 font-display text-lg font-semibold">{car.first}</p>
              </div>
            </Reveal>
          )}
          {car.competitions && (
            <Reveal delay={0.15}>
              <p className="eyebrow mb-4 mt-12">On track</p>
              <ul className="space-y-3">
                {car.competitions.map((c) => (
                  <li key={c} className="flex gap-3 border-b border-line pb-3 text-white/85">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-magenta" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {car.verify && <p className="mt-8 text-xs text-dim">Some figures on this page are being confirmed with the team.</p>}
        </div>

        <div>
          {car.specs ? (
            <div className="space-y-4">
              {car.specs.map((g, k) => (
                <Reveal key={g.group} delay={k * 0.05}>
                  <div className="card overflow-hidden">
                    <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
                      <h2 className="font-display text-lg font-semibold">{g.group}</h2>
                      <span className="font-mono text-xs text-dim">0{k + 1}</span>
                    </div>
                    <dl>
                      {g.items.map((s) => (
                        <div key={s.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-line/60 px-5 py-3.5 last:border-0 sm:grid-cols-[9rem_1fr] sm:px-6 md:grid-cols-[12rem_1fr]">
                          <dt className="text-sm text-muted">{s.label}</dt>
                          <dd className="text-sm font-medium text-white">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="card grid h-full place-items-center p-10 text-center text-muted">Full specs for {car.name} are on their way.</div>
          )}
        </div>
      </Container>

      <Container className="pb-24">
        <div className="grid gap-4 md:grid-cols-2">
          {[prev, next].map((c, k) =>
            c ? (
              <Link key={c.slug} to={`/cars/${c.slug}`} className="group relative h-44 overflow-hidden rounded-3xl border border-line sm:h-56">
                <Img name={c.image} alt="" sizes="50vw" className="absolute inset-0 h-full w-full" imgClassName="transition duration-[1.2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-ink/70 transition group-hover:bg-ink/50" />
                <div className={`absolute inset-0 flex flex-col justify-center p-6 sm:p-8 ${k ? "items-end text-right" : ""}`}>
                  <span className="eyebrow flex items-center gap-2">
                    {k ? <>Next <ArrowRight className="size-3" /></> : <><ArrowLeft className="size-3" /> Previous</>}
                  </span>
                  <span className="mt-2 font-display text-3xl font-bold sm:text-4xl">{c.name}</span>
                  <span className="font-mono text-sm text-muted">{c.year}</span>
                </div>
              </Link>
            ) : (
              <div key={k} />
            ),
          )}
        </div>
        <div className="mt-12 flex justify-center">
          <Button to="/partners">Put your name on the next car</Button>
        </div>
      </Container>
    </>
  );
}
