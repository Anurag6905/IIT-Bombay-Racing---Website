import type { Route } from "./+types/home";
import { Link } from "react-router";
import { ArrowUpRight, FileText } from "lucide-react";
import { seo } from "~/lib/seo";
import { Hero } from "~/components/home/Hero";
import {
  CurrentCar,
  Firsts,
  JoinBand,
  Lineage,
  Manifesto,
  PartnerWall,
  Pillars,
  ResultsHighlights,
  TickerBand,
} from "~/components/home/Sections";
import { Container } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Img } from "~/components/Img";

export const meta: Route.MetaFunction = () => seo({ path: "/" });

export default function Home() {
  return (
    <>
      <Hero />
      <TickerBand />
      <Manifesto />
      <CurrentCar />
      <Pillars />
      <Lineage />
      <ResultsHighlights />
      <Firsts />
      <PartnerWall />
      <NewsTeaser />
      <JoinBand />
    </>
  );
}

function NewsTeaser() {
  return (
    <section className="pb-16">
      <Container>
        <Reveal>
          <Link
            to="/news"
            className="group grid overflow-hidden rounded-[2rem] border border-line bg-surface md:grid-cols-[1fr_1.1fr]"
          >
            <div className="relative h-72 md:h-auto">
              <Img name="photos/fb26-podium" alt="The team on stage at Formula Bharat 2026" className="absolute inset-0 h-full w-full" imgClassName="transition-transform duration-[1.4s] group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center gap-5 p-8 md:p-14">
              <p className="eyebrow flex items-center gap-2">
                <FileText className="size-4 text-magenta" /> Newsletter · November 2026
              </p>
              <h3 className="font-display text-3xl font-bold leading-tight md:text-5xl">A landmark season. The inside story.</h3>
              <p className="text-muted">
                Two titles in Portugal, a podium at Formula Bharat, and how the team rebuilt the car overseas after a steering
                failure in Austria.
              </p>
              <span className="inline-flex items-center gap-2 font-semibold text-magenta-bright">
                Read the newsletter <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
