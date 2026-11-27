import type { Route } from "./+types/partners";
import { Beaker, Megaphone, Users, Wrench } from "lucide-react";
import { seo } from "~/lib/seo";
import { partners, partnerLogo, tiers } from "~/data/partners";
import { testimonials } from "~/data/team";
import { site } from "~/data/site";
import { Button, Container, PageHero, SectionHeading } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Img } from "~/components/Img";
import { ContactForm } from "~/components/ContactForm";
import { cn } from "~/lib/cn";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Partners",
    path: "/partners",
    description: "Partner with IIT Bombay Racing: real-world R&D, product testing, access to engineering talent and visibility on the world stage.",
  });

const why = [
  { icon: Beaker, t: "Real-world R&D", d: "Your products tested in a race car, with engineering feedback from the people who built it." },
  { icon: Wrench, t: "Early adoption", d: "We trial new materials, electronics and software under the hardest conditions there are." },
  { icon: Users, t: "Talent", d: "Meet 120+ of IIT Bombay's most hands-on engineers before anyone else does." },
  { icon: Megaphone, t: "Visibility", d: "Your brand on the car, in the paddock, and across our channels at events in India and Europe." },
];

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Build the next winner with us"
        outline="PARTNERS"
        intro="Every car we build carries the work of the companies behind us. Here's who they are, what they make possible, and how you can join them."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="#enquire">Partner with us</Button>
          <Button to={`mailto:${site.email}?subject=Sponsorship%20deck`} variant="ghost">
            Request the deck
          </Button>
        </div>
      </PageHero>

      <Container className="pb-24">
        {tiers.map(({ tier, blurb }) => {
          const list = partners.filter((p) => p.tier === tier);
          if (!list.length) return null;
          return (
            <section key={tier} className="mb-16">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                <h2 className={cn("font-display text-3xl font-bold", tier === "Title" && "text-brand")}>{tier === "Partner" ? "Partners" : `${tier}`}</h2>
                <p className="text-sm text-muted">{blurb}</p>
              </div>
              <div className={cn("grid gap-4", tier === "Title" ? "" : "sm:grid-cols-2 lg:grid-cols-4")}>
                {list.map((p, i) => (
                  <Reveal key={p.name} delay={(i % 4) * 0.05}>
                    <a
                      href={p.url}
                      target={p.url ? "_blank" : undefined}
                      rel="noreferrer"
                      className={cn(
                        "card group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:border-white/25",
                        tier === "Title" && "glow-ring md:flex-row",
                      )}
                    >
                      <div className={cn("relative grid place-items-center bg-white/[0.02] p-8", tier === "Title" ? "min-h-56 md:w-1/2" : "h-36")}>
                        {tier === "Title" && <div className="stripes absolute inset-0 opacity-40" />}
                        {partnerLogo(p) ? (
                          <img src={partnerLogo(p)} alt={p.name} loading="lazy" className={cn("relative w-auto max-w-full opacity-85 transition group-hover:opacity-100 group-hover:scale-105", tier === "Title" ? "max-h-28" : "max-h-14")} />
                        ) : (
                          <span className="font-display text-xl font-semibold">{p.name}</span>
                        )}
                      </div>
                      <div className={cn("border-t border-line p-5", tier === "Title" && "flex flex-col justify-center md:w-1/2 md:border-l md:border-t-0 md:p-10")}>
                        <div className={cn("font-semibold", tier === "Title" && "font-display text-3xl")}>{p.name}</div>
                        <div className="mt-1 text-sm text-muted">{p.supplies}</div>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </Container>

      <section className="border-y border-line bg-ink-2 py-24">
        <Container>
          <SectionHeading eyebrow="Why partner" title="What you get from the paddock" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.07}>
                <div className="card h-full p-7">
                  <w.icon className="size-7 text-magenta-bright" />
                  <h3 className="mt-6 font-display text-xl font-semibold">{w.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <figure className="mt-16 grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
              <div className="relative h-80 overflow-hidden rounded-3xl border border-line">
                <Img name="photos/night-team" alt="The team at night with the car and partner standee" className="h-full w-full" />
              </div>
              <div>
                <blockquote className="font-display text-2xl font-semibold leading-snug md:text-3xl">“{testimonials[0].quote}”</blockquote>
                <figcaption className="mt-6 text-muted">
                  {testimonials[0].name} · {testimonials[0].role}
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </Container>
      </section>

      <section id="enquire" className="scroll-mt-24 py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Sponsorship enquiry" title="Let's talk" kicker="Tell us a little about your company and what you'd like to achieve. We reply within a few working days." />
          </div>
          <ContactForm defaultTopic="Sponsorship" />
        </Container>
      </section>
    </>
  );
}
