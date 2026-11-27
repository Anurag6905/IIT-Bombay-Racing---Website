import type { Route } from "./+types/alumni";
import { seo } from "~/lib/seo";
import { coreTeams, testimonials } from "~/data/team";
import { Button, Container, PageHero } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Quote } from "lucide-react";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Past teams",
    path: "/team/alumni",
    description: "Every IIT Bombay Racing core team since 2012, plus the founder in 2007. Alumni now work at Tesla, Altair, CMU and their own start-ups.",
  });

export default function Alumni() {
  return (
    <>
      <PageHero
        eyebrow="Alumni"
        title="Everyone who built the ladder"
        outline="LEGACY"
        intro="Core teams season by season. Our alumni have gone on to Tesla and Altair, published at SAE and ASME, and founded deep-tech start-ups."
      />

      <Container className="pb-24">
        <div className="grid gap-4 md:grid-cols-3">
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
      </Container>

      <section className="border-t border-line bg-ink-2 py-24">
        <Container>
          <div className="relative">
            <div className="absolute bottom-0 left-[0.4rem] top-0 w-px bg-gradient-to-b from-magenta via-purple to-transparent md:left-[8.4rem]" />
            {coreTeams.map((s, i) => (
              <Reveal key={s.season} delay={0.02 * (i % 4)}>
                <div className="relative mb-10 grid gap-4 pl-8 md:grid-cols-[8rem_1fr] md:gap-10 md:pl-0">
                  <span className="absolute left-0 top-2 size-3.5 rounded-full border-2 border-magenta bg-ink md:left-[7.95rem]" />
                  <h2 className="font-display text-2xl font-bold">{s.season}</h2>
                  <ul className="flex flex-wrap gap-2 md:pl-6">
                    {s.members.map(([name, role], k) => (
                      <li key={name + k} className="rounded-2xl border border-line bg-ink px-4 py-2.5">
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
          <div className="mt-12 flex flex-wrap gap-3 md:pl-[10rem]">
            <Button to="/contact">Get in touch</Button>
            <Button to="/support" variant="ghost">
              Give back
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
