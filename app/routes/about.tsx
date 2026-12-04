import type { Route } from "./+types/about";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MapPin } from "lucide-react";
import { seo } from "~/lib/seo";
import { firsts, site, timeline } from "~/data/site";
import { Button, Container, PageHero, SectionHeading } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Img } from "~/components/Img";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "About",
    path: "/about",
    description: "IIT Bombay Racing was founded in 2007, went electric in 2012 and won FS Portugal 2026 in both the electric and driverless classes. This is our story.",
  });

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Students who build race cars"
        outline="SINCE 2007"
        intro={site.description}
      />

      <Container className="grid gap-4 pb-24 md:grid-cols-[1.4fr_1fr]">
        <Reveal className="relative h-[460px] overflow-hidden rounded-[2rem] border border-line">
          <Img name="photos/fsch-laptops" alt="Team members working on laptops in the paddock" className="h-full w-full" />
        </Reveal>
        <div className="grid gap-4">
          <Reveal delay={0.1} className="relative h-[222px] overflow-hidden rounded-[2rem] border border-line">
            <Img name="photos/fsch-work" alt="Working on the car" className="h-full w-full" />
          </Reveal>
          <Reveal delay={0.2} className="relative h-[222px] overflow-hidden rounded-[2rem] border border-line">
            <Img name="photos/fsch-driver" alt="Driver in the cockpit" className="h-full w-full" position="50% 35%" />
          </Reveal>
        </div>
      </Container>

      <section className="border-y border-line bg-ink-2 py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow mb-5">Our mission</p>
            <p className="font-display text-[1.6rem] font-semibold leading-tight sm:text-3xl md:text-4xl">{site.mission}</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {[
              ["Build it ourselves", "Monocoques, battery packs, BMS boards and driverless software are designed and made by students."],
              ["Compete abroad", "We test our work against the best university teams in the world, at Silverstone, in Portugal, Switzerland and beyond."],
              ["Go first", "Electric in 2012. Driverless in 2025. We go where Indian teams haven't been yet."],
              ["Pass it on", "Every season trains the next. Knowledge stays in the lab, not just in people's heads."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.06} className="bg-ink-2 p-7">
                <span className="font-mono text-xs text-magenta">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Our story" title="From Powai to the podium" />
          <div ref={ref} className="relative">
            <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2" />
            <motion.div style={{ height: line }} className="bg-brand absolute left-4 top-0 w-[3px] -translate-x-px md:left-1/2" />
            {timeline.map((t, i) => (
              <div key={t.year + t.title} className={`relative mb-14 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"}`}>
                <span className={`absolute left-[0.55rem] top-1.5 size-4 rounded-full border-2 border-magenta bg-ink ${i % 2 ? "md:-left-2" : "md:-right-2 md:left-auto"}`} />
                <Reveal>
                  <div className="text-brand font-display text-5xl font-black md:text-6xl">{t.year}</div>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{t.title}</h3>
                  <p className="mt-2 text-muted">{t.text}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-ink-2 py-24">
        <Container>
          <SectionHeading eyebrow="India's firsts" title="Firsts we're proud of" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {firsts.map((f, i) => (
              <Reveal key={i} delay={(i % 4) * 0.06}>
                <div className="card h-full p-6 transition hover:border-magenta/40">
                  <div className="font-display text-3xl font-black text-white/90">{f.year}</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-5 flex items-center gap-2">
              <MapPin className="size-4 text-magenta" /> Where we work
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">The Racing Design Lab, IIT Bombay</h2>
            <p className="mt-5 text-lg text-muted">{site.address.join(", ")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="https://maps.google.com/?q=Racing+Design+Lab+IIT+Bombay">Open in Maps</Button>
              <Button to="/contact" variant="ghost">
                Contact us
              </Button>
            </div>
          </div>
          <Reveal className="relative h-[380px] overflow-hidden rounded-[2rem] border border-line">
            <Img name="photos/team-lab" alt="The team outside the lab" className="h-full w-full" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
