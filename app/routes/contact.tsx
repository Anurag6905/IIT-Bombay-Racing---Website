import type { Route } from "./+types/contact";
import { Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { seo } from "~/lib/seo";
import { site } from "~/data/site";
import { Container, PageHero, SocialIcon } from "~/components/ui";
import { ContactForm } from "~/components/ContactForm";

export const meta: Route.MetaFunction = () =>
  seo({ title: "Contact", path: "/contact", description: "Get in touch with IIT Bombay Racing about sponsorship, joining the team, media or anything else." });

export default function Contact() {
  const [map, setMap] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact" title="Say hello" outline="CONTACT" intro="Sponsorship, recruitment, media or a question about the car. Pick a topic and we'll route it to the right people." />
      <Container className="grid gap-6 pb-24 md:gap-10 lg:grid-cols-[1fr_1.3fr] [&>*]:min-w-0">
        <div className="space-y-4">
          <a href={`mailto:${site.email}`} className="card flex min-w-0 items-center gap-4 p-5 transition sm:p-6 hover:border-magenta/50">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-magenta">
              <Mail className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted">Email</span>
              <span className="block break-words font-semibold [overflow-wrap:anywhere]">{site.email}</span>
            </span>
          </a>
          <div className="card p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/10">
                <MapPin className="size-5" />
              </span>
              <address className="not-italic">
                {site.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <div className="mt-6 h-56 overflow-hidden sm:h-64 rounded-2xl border border-line">
              {map ? (
                <iframe
                  title="Map to the Racing Design Lab"
                  src="https://www.google.com/maps?q=IIT+Bombay+Powai&output=embed"
                  className="h-full w-full grayscale invert-[.9]"
                  loading="lazy"
                />
              ) : (
                <button onClick={() => setMap(true)} className="grid-bg grid h-full w-full place-items-center text-sm text-muted hover:text-white">
                  Load map (Google Maps)
                </button>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            {Object.entries(site.socials).map(([k, href]) => (
              <a key={k} href={href} target="_blank" rel="noreferrer" aria-label={k} className="grid size-12 place-items-center rounded-full border border-white/10 transition hover:bg-magenta">
                <SocialIcon name={k} />
              </a>
            ))}
          </div>
        </div>
        <ContactForm />
      </Container>
    </>
  );
}
