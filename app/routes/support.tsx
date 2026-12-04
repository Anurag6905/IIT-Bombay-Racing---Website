import type { Route } from "./+types/support";
import { Plus } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { seo } from "~/lib/seo";
import { site } from "~/data/site";
import { Button, Container, PageHero, SectionHeading } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Img } from "~/components/Img";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Support us",
    path: "/support",
    description: "Support IIT Bombay Racing through the official IIT Bombay donation portal. Every contribution goes into parts, testing and travel to compete.",
  });

const impact = [
  { t: "Essential components", d: "Fasteners, bearings, connectors and consumables that keep the car together." },
  { t: "Advanced systems", d: "Sensors, electronics and materials for the accumulator, aero and driverless stack." },
  { t: "A complete subsystem", d: "Fund a whole system, such as a battery segment, a wing set or a set of tyres." },
];

const faq = [
  ["How do I donate?", "Through IIT Bombay's official donation portal, run by the Office of Alumni & Corporate Relations (ACR). Choose IIT Bombay Racing as the fund."],
  ["Is my donation tax-deductible?", "Donations to IIT Bombay are usually eligible for tax benefits in India. The ACR office issues the receipt; check with them for the details that apply to you."],
  ["Can my company give through CSR?", "Yes, companies can support the team through IIT Bombay. Write to us and we'll connect you with the right people at ACR."],
  ["I live outside India. Can I give?", "International giving goes through IIT Bombay's channels for foreign contributions. Contact us and we'll point you to the right route."],
  ["Where does the money go?", "Into the car: parts, materials, testing, and travel to compete abroad. We publish what we build and how we do every season."],
];

export default function Support() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero
        eyebrow="Support us"
        title="Fuel the next season"
        outline="FUEL"
        intro="We're students. We build everything ourselves, but parts, testing and flights to Europe cost money. Your support puts the next car on the grid."
      >
        <div className="mt-10">
          <Button to={site.donateUrl}>Donate via IIT Bombay</Button>
        </div>
      </PageHero>

      <Container className="pb-24">
        <div className="grid gap-4 md:grid-cols-3">
          {impact.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.08}>
              <div className={`h-full rounded-3xl p-6 sm:p-8 ${i === 2 ? "bg-brand" : "card"}`}>
                <span className="font-display text-5xl font-black text-white/15 sm:text-6xl">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold md:text-xl lg:text-2xl">{x.t}</h3>
                <p className="mt-3 text-white/75">{x.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <section className="border-y border-line bg-ink-2 py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Questions" title="Giving, explained" />
            <div className="relative hidden h-80 overflow-hidden rounded-3xl border border-line lg:block">
              <Img name="photos/flag-crew" alt="Team celebrating with the Indian flag" className="h-full w-full" />
            </div>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faq.map(([q, a], i) => (
              <div key={q}>
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {q}
                  <Plus className={`size-5 shrink-0 transition-transform duration-500 ${open === i ? "rotate-45 text-magenta" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="pb-6 leading-relaxed text-muted">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-24 text-center">
        <h2 className="font-display text-4xl font-bold md:text-6xl">
          Every rupee <span className="text-brand">races.</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button to={site.donateUrl}>Donate now</Button>
          <Button to="/contact" variant="ghost">
            Talk to us first
          </Button>
        </div>
      </Container>
    </>
  );
}
