import type { Route } from "./+types/news";
import { Download, Wrench } from "lucide-react";
import { seo } from "~/lib/seo";
import { site, goals2027 } from "~/data/site";
import { results } from "~/data/results";
import { Button, Container, PageHero, SectionHeading, Tag } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Img } from "~/components/Img";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "News & newsletters",
    path: "/news",
    description: "IIT Bombay Racing newsletter, November 2026: a landmark season with a double win at FS Portugal, a podium at Formula Bharat and FS Switzerland.",
  });

export default function News() {
  const season = results.filter((r) => r.season === "2025-26");
  return (
    <>
      <PageHero
        eyebrow="Newsletter · November 2026"
        title="A landmark season"
        outline="2026"
        intro="Two titles in Portugal, a podium at Formula Bharat, a top-15 finish in Switzerland, and a car rebuilt overseas in the days between."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to={site.newsletterPdf}>
            <span className="inline-flex items-center gap-2">
              <Download className="size-4" /> Download the PDF
            </span>
          </Button>
        </div>
      </PageHero>

      <Container className="pb-24">
        <div className="relative h-[60vh] min-h-[420px] overflow-hidden rounded-[2rem] border border-line">
          <Img name="photos/fb26-grid" alt="Cars lined up on the grid at Formula Bharat 2026" className="h-full w-full" />
        </div>
      </Container>

      <section className="pb-24">
        <Container>
          <SectionHeading eyebrow="Season recap" title="Three events, one summer" />
          <div className="grid gap-4 lg:grid-cols-2">
            {season.map((r, i) => (
              <Reveal key={r.competition + r.cls} delay={(i % 2) * 0.08}>
                <div className={`card h-full p-7 ${r.rank === 1 ? "glow-ring" : ""}`}>
                  <div className="flex gap-2">
                    <Tag>{r.competition}</Tag>
                    <Tag>{r.cls === "DV" ? "Driverless" : "Electric"}</Tag>
                  </div>
                  <p className={`mt-5 font-display text-3xl font-bold ${r.rank === 1 ? "text-brand" : ""}`}>{r.headline}</p>
                  <table className="mt-6 w-full text-sm">
                    <tbody>
                      {r.events.map((e) => (
                        <tr key={e} className="border-t border-line">
                          <td className="py-2.5 text-white/80">{e}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-ink-2 py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-5 flex items-center gap-2">
              <Wrench className="size-4 text-magenta" /> Engineering under pressure
            </p>
            <h2 className="font-display text-4xl font-bold leading-tight">A steering failure in Austria</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              During pre-event testing in Leoben, a steering fault took the car off the road. With competition days away, the team
              diagnosed it, re-made the parts and rebuilt the car overseas, then went on to win in Portugal.
            </p>
          </div>
          <Reveal className="relative h-96 overflow-hidden rounded-3xl border border-line">
            <Img name="photos/fsch-paddock" alt="The car in the paddock" className="h-full w-full" />
          </Reveal>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="2026–27" title="What's next" />
          <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {goals2027.map((g, i) => (
              <Reveal key={g} as="li" delay={(i % 3) * 0.06}>
                <div className="card flex h-full items-start gap-4 p-6">
                  <span className="font-display text-2xl font-black text-magenta">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pt-1 text-white/85">{g}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
