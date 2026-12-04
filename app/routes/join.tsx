import type { Route } from "./+types/join";
import { motion } from "motion/react";
import { seo } from "~/lib/seo";
import { site } from "~/data/site";
import { subteams } from "~/data/team";
import { Button, Container, PageHero, SectionHeading, Tag } from "~/components/ui";
import { Marquee, Reveal } from "~/components/motion";
import { Img } from "~/components/Img";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Join the team",
    path: "/join",
    description: "Join IIT Bombay Racing. Students from every branch can apply to our mechanical, electrical, driverless and business sub-teams.",
  });

const steps = [
  { t: "Apply", d: "Fill in the form when inductions open at the start of the semester." },
  { t: "Learn", d: "Sessions and small tasks from your chosen sub-team, to see how you think." },
  { t: "Interview", d: "A conversation with the sub-team leads about your task and what you want to build." },
  { t: "Build", d: "You're in. Start as a trainee and work towards owning a part of the car." },
];

const photos = ["photos/garage", "photos/fsch-work", "photos/scrutineering", "photos/pit-crew", "photos/fb26-crew", "photos/trackside", "photos/team-forest"];

export default function Join() {
  const r = site.recruitment;
  return (
    <>
      <PageHero
        eyebrow="Recruitment"
        title="Build something real"
        outline="JOIN"
        intro="No experience needed. Curiosity and late nights are. Students from every branch and year at IIT Bombay are welcome."
      >
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm">
            <span className={`size-2 rounded-full ${r.open ? "bg-green-400" : "bg-amber-400"} animate-pulse`} />
            {r.open ? "Applications are open" : "Applications are closed for now"}
          </span>
          {r.open && r.formUrl ? <Button to={r.formUrl}>Apply now</Button> : <Button to="/contact">Notify me</Button>}
        </div>
        {!r.open && <p className="mt-4 max-w-xl text-sm text-muted">{r.note}</p>}
      </PageHero>

      <Marquee speed={55} className="pb-24">
        {photos.map((p) => (
          <div key={p} className="mx-1.5 h-52 w-64 shrink-0 overflow-hidden rounded-3xl border border-line sm:mx-2 sm:h-64 sm:w-80 md:h-80 md:w-[26rem]">
            <Img name={p} alt="" sizes="420px" className="h-full w-full" />
          </div>
        ))}
      </Marquee>

      <section className="border-y border-line bg-ink-2 py-24">
        <Container>
          <SectionHeading eyebrow="How it works" title="Four steps to the paddock" />
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.1}>
                <div className="card relative h-full overflow-hidden p-6 sm:p-7">
                  <motion.div
                    className="bg-brand absolute inset-x-0 top-0 h-1 origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.2 }}
                  />
                  <span className="font-display text-5xl font-black text-white/15">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Where you'd fit" title="Pick your sub-team" kicker="Not sure? Apply anyway. Most of us found our place after we joined." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subteams.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 0.05}>
                <div className="card group h-full p-6 transition hover:border-magenta/40">
                  <div className="flex items-center justify-between gap-2">
                    <Tag>{s.division}</Tag>
                    {s.short && <span className="font-mono text-xs text-dim">{s.short}</span>}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm text-muted">{s.does}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
