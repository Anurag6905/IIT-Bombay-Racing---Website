import { Link } from "react-router";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode, MouseEvent } from "react";
import { cn } from "~/lib/cn";
import { Reveal, SplitWords } from "./motion";

/** Pill button. Internal links use the router; external ones open in a new tab. */
export function Button({
  to,
  children,
  variant = "primary",
  className,
  icon = true,
  onClick,
  type,
}: {
  to?: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
  icon?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });
  const reduce = useReducedMotion();
  const move = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.18);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  const styles = cn(
    "group/btn relative inline-flex min-h-12 items-center gap-2 whitespace-nowrap overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-300",
    variant === "primary" && "bg-magenta text-white shadow-[0_10px_40px_-10px_rgba(202,46,102,.8)] hover:bg-magenta-bright",
    variant === "ghost" && "border border-white/15 text-white hover:border-white/40 hover:bg-white/5",
    variant === "light" && "bg-white text-ink hover:bg-white/90",
    className,
  );
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="relative z-10 size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      )}
    </>
  );
  const external = to?.startsWith("http") || to?.startsWith("mailto:");
  return (
    <motion.span style={{ x: sx, y: sy }} className="inline-block shrink-0" onMouseMove={move} onMouseLeave={reset}>
      {to ? (
        to.startsWith("#") ? (
          <a
            href={to}
            className={styles}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(to.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {inner}
          </a>
        ) : external ? (
          <a href={to} target={to.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={styles}>
            {inner}
          </a>
        ) : (
          <Link to={to} className={styles} prefetch="intent">
            {inner}
          </Link>
        )
      ) : (
        <button type={type ?? "button"} onClick={onClick} className={styles}>
          {inner}
        </button>
      )}
    </motion.span>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  kicker,
  className,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  kicker?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-10 md:mb-16", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <p className={cn("eyebrow mb-5 flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="h-px w-8 bg-magenta" />
          {eyebrow}
        </p>
      </Reveal>
      <SplitWords
        text={title}
        className={cn(
          "text-[clamp(2rem,5vw,4.25rem)] font-semibold leading-[1.02]",
          align === "center" && "mx-auto max-w-4xl",
        )}
      />
      {kicker && (
        <Reveal delay={0.15}>
          <div className={cn("mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted sm:mt-6 sm:text-lg", align === "center" && "mx-auto")}>{kicker}</div>
        </Reveal>
      )}
    </div>
  );
}

/** Hero used at the top of inner pages: a huge word, an outlined echo behind it, optional photo. */
export function PageHero({
  eyebrow,
  title,
  outline,
  intro,
  children,
  image,
}: {
  eyebrow: string;
  title: string;
  outline?: string;
  intro?: ReactNode;
  children?: ReactNode;
  image?: ReactNode;
}) {
  return (
    <section className="noise relative isolate overflow-hidden pb-24 pt-32 sm:pt-36 md:pb-24 md:pt-48">
      <div className="grid-bg absolute inset-0 -z-20 mask-fade-b" />
      <div className="absolute -left-40 -top-40 -z-10 size-[42rem] rounded-full bg-purple/30 blur-[140px]" />
      <div className="absolute -right-40 top-20 -z-10 size-[30rem] rounded-full bg-magenta/20 blur-[140px]" />
      {image && (
        <div className="absolute inset-0 -z-10 opacity-25 mask-fade-b">
          {image}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/20" />
        </div>
      )}
      {outline && (
        <div
          aria-hidden
          className="text-outline pointer-events-none absolute -bottom-[0.18em] left-0 -z-10 select-none whitespace-nowrap font-display text-[clamp(4.5rem,22vw,22rem)] font-bold leading-none"
        >
          {outline}
        </div>
      )}
      <Container>
        <Reveal immediate>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-magenta" />
            {eyebrow}
          </p>
        </Reveal>
        <SplitWords
          as="h1"
          immediate
          text={title}
          className="max-w-6xl text-[clamp(2.4rem,7.5vw,7rem)] font-bold leading-[0.95] tracking-tight"
          wordClassName={(_, i) => (i === title.split(" ").length - 1 ? "text-brand" : undefined)}
        />
        {intro && (
          <Reveal immediate delay={0.2}>
            <div className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-muted sm:mt-8 sm:text-lg md:text-xl">{intro}</div>
          </Reveal>
        )}
        {children && (
          <Reveal immediate delay={0.3}>
            {children}
          </Reveal>
        )}
      </Container>
    </section>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/80",
        className,
      )}
    >
      {children}
    </span>
  );
}

const paths: Record<string, string> = {
  instagram:
    "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.2 1.2 0 1 0 0 2.3 1.2 1.2 0 0 0 0-2.3Z",
  linkedin:
    "M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.4H3.6V9h3.5v11.4Z",
  youtube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z",
  facebook:
    "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v2.9h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z",
};

export function SocialIcon({ name, className }: { name: keyof typeof paths | string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5 fill-current", className)} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/img/brand/logo-white.webp"
      alt="IIT Bombay Racing"
      width={661}
      height={280}
      className={cn("h-10 w-auto", className)}
    />
  );
}
