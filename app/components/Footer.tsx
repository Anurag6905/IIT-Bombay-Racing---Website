import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "~/data/site";
import { Container, Logo, SocialIcon } from "./ui";

const columns = [
  {
    title: "Team",
    links: [
      ["About", "/about"],
      ["Team", "/team"],
      ["Past teams", "/team#past-teams"],
      ["Join us", "/join"],
    ],
  },
  {
    title: "Machines",
    links: [
      ["All cars", "/cars"],
      ["E14", "/cars/e14"],
      ["Driverless", "/driverless"],
      ["Results", "/results"],
    ],
  },
  {
    title: "Get involved",
    links: [
      ["Partners", "/partners"],
      ["Support us", "/support"],
      ["News", "/news"],
      ["Contact", "/contact"],
    ],
  },
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    <footer ref={ref} className="noise relative overflow-hidden border-t border-line bg-ink-2 pt-16 md:pt-20">
      <div className="absolute inset-x-0 top-0 h-1 bg-brand" />
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-[1.4fr_repeat(3,1fr)] md:gap-12">
          <div className="col-span-2 sm:col-span-3 md:col-span-1">
            <Logo className="h-12 md:h-14" />
            <p className="mt-6 max-w-sm leading-relaxed text-muted">
              {site.tagline}. Designing, building and racing from the Racing Design Lab at IIT Bombay since {site.founded}.
            </p>
            <div className="mt-6 flex gap-3">
              {Object.entries(site.socials).map(([k, href]) => (
                <a
                  key={k}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`IIT Bombay Racing on ${k}`}
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-white/70 transition hover:border-magenta hover:bg-magenta hover:text-white"
                >
                  <SocialIcon name={k} className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow mb-3 font-mono md:mb-5 text-[0.7rem] font-normal tracking-[0.22em]">{col.title}</h3>
              <ul className="md:space-y-1">
                {col.links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="inline-block py-2.5 text-white/80 transition md:py-1.5 hover:translate-x-1 hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 border-t md:mt-16 border-line pt-8 text-sm text-muted md:grid-cols-2">
          <address className="not-italic leading-relaxed">
            {site.address.join(" · ")}
            <br />
            <a href={`mailto:${site.email}`} className="inline-block break-all py-2 text-white/80 hover:text-white md:py-0">
              {site.email}
            </a>
          </address>
          <p className="md:text-right">
            © {new Date().getFullYear()} IIT Bombay Racing · Built by the Web & Tech team
          </p>
        </div>
      </Container>

      <motion.div
        aria-hidden
        style={{ x }}
        className="text-outline mt-10 select-none whitespace-nowrap font-display text-[clamp(4rem,14vw,14rem)] font-bold leading-[0.85] tracking-tighter"
      >
        RACING UP THE LADDER
      </motion.div>
      <div className="checker h-4 w-full text-white/10" />
      <div className="h-[env(safe-area-inset-bottom)]" />
    </footer>
  );
}
