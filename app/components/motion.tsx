import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "~/lib/cn";

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children into place when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
  as = "div",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
  /** animate on mount instead of waiting to scroll into view (use above the fold) */
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" } })}
      transition={{ duration: immediate ? 0.7 : 0.9, ease, delay }}
    >
      {children}
    </Comp>
  );
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/** Big headline that slides in word by word from behind a mask. */
export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  as = "h2",
  immediate = false,
}: {
  text: string;
  className?: string;
  wordClassName?: (word: string, i: number) => string | undefined;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const words = text.split(" ");
  return (
    <Comp
      className={className}
      initial={reduce ? false : "hidden"}
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } })}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
          <motion.span
            className={cn("inline-block will-change-transform", wordClassName?.(w, i))}
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } },
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}

/**
 * Number that counts up when it comes into view.
 * The final value is in the HTML, so search engines and no-JS visitors never see "0".
 */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  duration = 1.6,
  format = true,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
  format?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const reduce = useReducedMotion();
  const fmt = (n: number) =>
    format ? n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : n.toFixed(decimals);
  const [display, setDisplay] = useState(fmt(value));
  useEffect(() => {
    if (!inView || reduce) return;
    const from = value > 1900 && value < 2100 ? value - 40 : 0;
    const controls = animate(from, value, {
      duration,
      ease,
      onUpdate: (v) => setDisplay(fmt(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/** Circular gauge, like a dashboard dial. `pct` is 0–1. */
export function Dial({
  pct,
  value,
  unit,
  label,
  size = 132,
  delay = 0,
}: {
  pct: number;
  value: ReactNode;
  unit?: string;
  label: string;
  size?: number;
  delay?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const r = 52;
  const C = 2 * Math.PI * r;
  const sweep = 0.75; // 270° gauge
  const progress = useMotionValue(reduce ? pct : 0);
  const dash = useTransform(progress, (p) => `${C * sweep * p} ${C}`);
  const needle = useTransform(progress, (p) => -135 + 270 * p);
  useEffect(() => {
    if (inView && !reduce) animate(progress, pct, { duration: 1.8, ease, delay });
  }, [inView, pct, delay, reduce, progress]);
  const id = `dial-${label.replace(/\W/g, "")}`;
  return (
    <div className="flex flex-col items-center gap-2" style={{ width: size }}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg ref={ref} viewBox="0 0 120 120" className="h-full w-full -rotate-[225deg]" aria-hidden>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4c3689" />
              <stop offset="60%" stopColor="#923381" />
              <stop offset="100%" stopColor="#ff4f8b" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgb(255 255 255 / .08)" strokeWidth="6" strokeDasharray={`${C * sweep} ${C}`} strokeLinecap="round" />
          {/* tick marks */}
          {Array.from({ length: 28 }).map((_, i) => {
            const a = (i / 27) * 270 * (Math.PI / 180);
            const r2 = (n: number) => Math.round(n * 100) / 100;
            const x1 = r2(60 + Math.cos(a) * 43);
            const y1 = r2(60 + Math.sin(a) * 43);
            const x2 = r2(60 + Math.cos(a) * (i % 3 === 0 ? 38 : 40.5));
            const y2 = r2(60 + Math.sin(a) * (i % 3 === 0 ? 38 : 40.5));
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgb(255 255 255 / .25)" strokeWidth={i % 3 === 0 ? 1.2 : 0.6} />;
          })}
          <motion.circle cx="60" cy="60" r={r} fill="none" stroke={`url(#${id})`} strokeWidth="6" strokeLinecap="round" style={{ strokeDasharray: dash }} />
        </svg>
        <motion.div className="absolute inset-0" style={{ rotate: needle }} aria-hidden>
          <div className="absolute left-1/2 top-[14%] h-[20%] w-[2px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,79,139,.9)]" />
        </motion.div>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-[1.35rem] font-semibold leading-none tabular-nums">{value}</span>
          {unit && <span className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">{unit}</span>}
        </div>
      </div>
      <span className="text-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">{label}</span>
    </div>
  );
}

/** Infinite horizontal ticker. Duplicates its children for a seamless loop. */
export function Marquee({
  children,
  reverse,
  className,
  speed = 40,
}: {
  children: ReactNode;
  reverse?: boolean;
  className?: string;
  speed?: number;
}) {
  return (
    <div className={cn("group flex overflow-hidden mask-fade-x", className)}>
      <div
        className="flex w-max shrink-0 items-center group-hover:[animation-play-state:paused]"
        style={{ animation: `marquee ${speed}s linear infinite${reverse ? " reverse" : ""}` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
