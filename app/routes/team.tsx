import type { Route } from "./+types/team";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { seo } from "~/lib/seo";
import { coreTeams, currentSeason, initials, leadership, subteams, testimonials, type Division } from "~/data/team";
import { Quote } from "lucide-react";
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
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#past-teams") {
      const t = setTimeout(() => document.getElementById("past-teams")?.scrollIntoView({ behavior: "smooth" }), 300);
      return () => clearTimeout(t);
    }
  }, [hash]);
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
            {leadership.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.06}>
                <div className="card group relative flex h-full items-start gap-4 overflow-hidden p-5 transition duration-500 hover:-translate-y-1 hover:border-magenta/40 sm:block sm:p-6">
                  <div className="absolute -right-10 -top-10 size-40 rounded-full bg-purple/20 blur-3xl transition group-hover:bg-magenta/30" />
                  <div className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-brand font-display text-lg font-bold sm:size-16 sm:text-xl">{initials(p.name)}</div>
                  <div className="relative min-w-0">
                    <h3 className="font-display text-lg font-semibold sm:mt-6">{p.name}</h3>
                    <p className="mt-1.5 text-sm leading-snug text-muted">{p.role}</p>
                    <Tag className="mt-3 sm:mt-5">{p.division}</Tag>
                  </div>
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
            <Button to="#past-teams" variant="ghost">
              Past core teams
            </Button>
          </div>
        </Container>
      </section>

      <section id="past-teams" className="scroll-mt-24 py-24">
        <Container>
          <SectionHeading
            eyebrow="Alumni"
            title="Everyone who built the ladder"
            kicker="Core teams season by season. Our alumni have gone on to Tesla and Altair, published at SAE and ASME, and founded deep-tech start-ups."
          />
          <div className="mb-20 grid gap-4 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="card flex h-full flex-col p-8">
                  <Quote className="size-7 text-magenta" />
                  <blockquote className="mt-5 flex-1 leading-relaxed text-white/85">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <div className="font-display font-semibold">{t.name}</div>
                    <div className="text-sm text-muted">{t.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="relative">
            <div className="absolute bottom-0 left-[0.4rem] top-0 w-px bg-gradient-to-b from-magenta via-purple to-transparent md:left-[8.4rem]" />
            {coreTeams.map((s, i) => (
              <Reveal key={s.season} delay={0.02 * (i % 4)}>
                <div className="relative mb-10 grid gap-4 pl-8 md:grid-cols-[8rem_1fr] md:gap-10 md:pl-0">
                  <span className="absolute left-0 top-2 size-3.5 rounded-full border-2 border-magenta bg-ink md:left-[7.95rem]" />
                  <h3 className="font-display text-2xl font-bold">{s.season}</h3>
                  <ul className="flex flex-wrap gap-2 md:pl-6">
                    {s.members.map(([name, role], k) => (
                      <li key={name + k} className="rounded-2xl border border-line bg-ink-2 px-4 py-2.5">
                        <span className="font-medium">{name}</span>
                        {role && <span className="ml-2 text-xs text-muted">{role}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
            <p className="pl-8 text-sm text-dim md:pl-[10rem]">
              We don't have records of the 2008-09 to 2011-12 core teams. If you were part of them, we'd love to hear from you.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
