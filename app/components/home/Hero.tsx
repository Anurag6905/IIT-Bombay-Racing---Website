import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowDown, Trophy } from "lucide-react";
import { Img } from "../Img";
import { Button, Container } from "../ui";
import { Dial } from "../motion";

const ease = [0.16, 1, 0.3, 1] as const;

const dials = [
  { pct: 0.78, value: "7.78", unit: "kWh", label: "Usable energy" },
  { pct: 0.67, value: "403", unit: "Volts", label: "Peak pack" },
  { pct: 0.7, value: "140", unit: "km/h", label: "Max speed" },
  { pct: 0.54, value: "2.7", unit: "L / D", label: "Aero efficiency" },
];

/**
 * Cinematic home hero: the car's name in huge outlined type behind a glowing line drawing
 * of the car, which wipes in on load and drifts with the cursor. Dials read out key numbers.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const carY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const carX = useTransform(sx, (v) => v * 18);
  const carTilt = useTransform(sy, (v) => v * 8);
  const nameX = useTransform(sx, (v) => v * -30);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  return (
    <section ref={ref} className="noise relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Background: night track photo, graded into the brand colours */}
      <motion.div style={{ opacity: fade }} className="absolute inset-0 -z-30">
        <Img name="photos/night-lights" alt="" priority className="h-full w-full opacity-35" position="50% 70%" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-ink/80" />
      </motion.div>
      <div className="grid-bg absolute inset-0 -z-20 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
      <div className="absolute left-1/2 top-[55%] -z-20 h-[38rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/40 blur-[160px]" />
      <div className="absolute right-[10%] top-[60%] -z-20 size-[26rem] rounded-full bg-magenta/30 blur-[140px]" />

      {/* Huge outlined car name */}
      <motion.div
        aria-hidden
        style={{ y: nameY, x: nameX }}
        className="pointer-events-none absolute inset-x-0 top-[46%] -z-10 flex -translate-y-1/2 justify-center"
      >
        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 1.15, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, scale: 1, letterSpacing: "-0.02em" }}
          transition={{ duration: 1.6, ease }}
          className="select-none font-display text-[52vw] font-black leading-none md:text-[30vw]"
          style={{
            color: "transparent",
            WebkitTextStroke: "2px rgb(255 255 255 / 0.13)",
            backgroundImage: "linear-gradient(180deg, rgb(122 99 214 / .22), transparent 70%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          E14
        </motion.span>
      </motion.div>

      <Container className="relative flex flex-1 flex-col pb-10 pt-32 md:pt-40">
        {/* Headline */}
        <div className="max-w-3xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
          >
            <Link
              to="/results"
              className="glass group inline-flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-sm text-white/90 transition hover:border-magenta/60"
            >
              <span className="grid size-7 place-items-center rounded-full bg-magenta">
                <Trophy className="size-3.5" />
              </span>
              FS Portugal 2026 · 1st Electric + 1st Driverless
              <span className="text-magenta-bright transition group-hover:translate-x-0.5">→</span>
            </Link>
          </motion.div>
          <h1 className="mt-6 font-display text-[1.7rem] min-[360px]:text-[clamp(1.9rem,3.6vw,3.4rem)] font-bold leading-[1.02] tracking-tight">
            {["India's pioneering", "Formula Student", "Electric & Driverless team"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={i === 2 ? "text-brand block" : "block"}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease, delay: 0.35 + i * 0.1 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Car line drawing */}
        <motion.div
          style={{ y: carY, x: carX, rotateX: carTilt }}
          className="pointer-events-none relative mx-auto mt-10 w-[112%] max-w-[1040px] [perspective:1200px] md:mt-2 md:w-[78%] lg:-mt-28 lg:ml-[26%] lg:mr-0 lg:w-[66%]"
        >
          <motion.img
            src="/img/brand/car-outline.webp"
            alt="Line drawing of the IIT Bombay Racing car"
            width={1489}
            height={609}
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)", opacity: 0.4 }}
            animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            transition={{ duration: 2.2, ease, delay: 0.6 }}
            className="relative z-10 w-full drop-shadow-[0_0_18px_rgba(202,46,102,.55)]"
          />
          {/* light sweep following the wipe */}
          {!reduce && (
            <motion.div
              aria-hidden
              className="absolute inset-y-0 z-20 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-xl"
              initial={{ left: "-10%", opacity: 1 }}
              animate={{ left: "105%", opacity: 0 }}
              transition={{ duration: 2.2, ease, delay: 0.6 }}
            />
          )}
          {/* ground glow */}
          <div className="absolute inset-x-[10%] bottom-[2%] h-10 rounded-[100%] bg-magenta/40 blur-2xl" />
        </motion.div>

        {/* Bottom row: CTAs and dials */}
        <div className="mt-auto flex flex-col gap-10 pt-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1 }}
          >
            <Button to="/partners">Partner with us</Button>
            <Button to="/join" variant="ghost">
              Join the team
            </Button>
          </motion.div>
          <motion.div
            className="grid grid-cols-4 gap-2 sm:gap-5"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.1 }}
          >
            {dials.map((d, i) => (
              <div key={d.label} className="scale-[0.72] sm:scale-100 origin-bottom">
                <Dial {...d} size={112} delay={1.2 + i * 0.12} />
              </div>
            ))}
          </motion.div>
        </div>
      </Container>

      <motion.a
        href="#story"
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 xl:flex"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="size-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
