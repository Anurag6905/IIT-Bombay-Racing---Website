import type { Route } from "./+types/team";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { seo } from "~/lib/seo";
import { currentSeason, initials, leadership, managers, subteams, type Division } from "~/data/team";
import { Button, Container, PageHero, SectionHeading, Tag } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Img } from "~/components/Img";
import { cn } from "~/lib/cn";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Team",
    path: "/team",
    description: `Meet the ${currentSeason} IIT Bombay Racing team: more than 120 students across mechanical, electrical, driverless and business divisions.`,
  });

const divisions: Exclude<Division, "Leadership">[] = ["Mechanical", "Electrical", "Driverless", "Business"];

export default function Team() {
  const [div, setDiv] = useState<(typeof divisions)[number]>("Mechanical");
  return (
    <>
      <PageHero
        eyebrow={`Team ${currentSeason}`}
        title="The people behind the car"
        outline="TEAM"
        intro="More than 120 students from every branch at IIT Bombay, organised into four divisions and fourteen sub-teams. Nobody is paid, and everybody gets their hands dirty."
      />

      <Container>
        <Reveal>
          <div className="relative h-[60vh] min-h-[420px] overflow-hidden rounded-[2rem] border border-line">
            <Img name="photos/team-switzerland-wide" alt="The IIT Bombay Racing team with E14 in Switzerland, 2026" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
            <p className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[0.2em] text-white/70">FS Switzerland · July 2026</p>
          </div>
        </Reveal>
      </Container>

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Leadership" title="Core team" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...leadership, ...managers].map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.06}>
                <div className="card group relative h-full overflow-hidden p-6 transition duration-500 hover:-translate-y-1 hover:border-magenta/40">
                  <div className="absolute -right-10 -top-10 size-40 rounded-full bg-purple/20 blur-3xl transition group-hover:bg-magenta/30" />
                  <div className="relative grid size-16 place-items-center rounded-2xl bg-brand font-display text-xl font-bold">{initials(p.name)}</div>
                  <h3 className="relative mt-6 font-display text-lg font-semibold">{p.name}</h3>
                  <p className="relative mt-1.5 text-sm leading-snug text-muted">{p.role}</p>
                  <Tag className="relative mt-5">{p.division}</Tag>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-dim">Headshots for the {currentSeason} team are coming soon.</p>
        </Container>
      </section>

      <section className="border-t border-line bg-ink-2 py-24">
        <Container>
          <SectionHeading eyebrow="How we're organised" title="Fourteen sub-teams" kicker="Pick a division to see what each sub-team works on." />
          <div className="mb-10 flex flex-wrap gap-2">
            {divisions.map((d) => (
              <button
                key={d}
                onClick={() => setDiv(d)}
                aria-pressed={div === d}
                className={cn("relative rounded-full border px-5 py-2.5 text-sm font-medium transition", div === d ? "border-transparent" : "border-white/10 text-white/60 hover:text-white")}
              >
                {div === d && <motion.span layoutId="div-pill" className="absolute inset-0 rounded-full bg-magenta" />}
                <span className="relative">{d}</span>
              </button>
            ))}
          </div>
          <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {subteams
                .filter((s) => s.division === div)
                .map((s, i) => (
                  <motion.div
                    key={s.name}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="card p-7"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold">{s.name}</h3>
                      {s.short && <Tag>{s.short}</Tag>}
                    </div>
                    <p className="mt-4 leading-relaxed text-muted">{s.does}</p>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {s.skills.map((k) => (
                        <span key={k} className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/75">
                          {k}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>
          <div className="mt-14 flex flex-wrap gap-3">
            <Button to="/join">Join a sub-team</Button>
            <Button to="/team/alumni" variant="ghost">
              Past core teams
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
