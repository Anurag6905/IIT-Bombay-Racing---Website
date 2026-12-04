import type { Route } from "./+types/driverless";
import { motion } from "motion/react";
import { Camera, Cpu, Map as MapIcon, Navigation, Radar, Route as RouteIcon, ShieldAlert, Gauge } from "lucide-react";
import { seo } from "~/lib/seo";
import { Button, Container, PageHero, SectionHeading, Tag } from "~/components/ui";
import { Reveal } from "~/components/motion";
import { Img } from "~/components/Img";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Driverless",
    path: "/driverless",
    description: "IIT Bombay Racing Driverless: India's first team to win a driverless Formula Student category abroad, at FS Portugal 2026.",
  });

const stack = [
  { icon: Radar, name: "Perception", text: "LiDAR and stereo cameras find every cone. Detection accuracy is around 98–99%." },
  { icon: MapIcon, name: "SLAM", text: "Builds the track map while working out exactly where the car is on it." },
  { icon: RouteIcon, name: "Planning", text: "Turns the map into a racing line the car can actually follow at speed." },
  { icon: Navigation, name: "Control", text: "Steers, accelerates and brakes to stay on that line, lap after lap." },
];

const hardware = [
  { icon: Cpu, name: "NVIDIA Jetson AGX Orin", spec: "64 GB compute", does: "Runs perception, mapping and planning on board, in real time." },
  { icon: Radar, name: "Ouster OS1-128", spec: "128-channel LiDAR", does: "Measures the distance to every cone around the car in 3D." },
  { icon: Camera, name: "ZED 2i", spec: "Stereo cameras", does: "Sees cone colours, so the car knows the left edge from the right." },
  { icon: Gauge, name: "SBG Ellipse-N", spec: "GNSS / INS", does: "Tracks the car's position, speed and heading many times a second." },
  { icon: ShieldAlert, name: "Pneumatic EBS", spec: "Emergency braking", does: "Stops the car safely on its own if anything goes wrong." },
  { icon: Navigation, name: "Bevel-gear actuator", spec: "Autonomous steering", does: "Turns the steering wheel with no driver in the seat." },
];

const milestones = [
  { year: "2025", title: "FS AI, Silverstone", text: "4th of 26. The first Indian team to run a dynamic event: 10 laps, zero cones." },
  { year: "Jan 2026", title: "Formula Bharat", text: "The first driverless platform presented by an Indian team at FS India." },
  { year: "2026", title: "FS Portugal", text: "1st overall in the Driverless Cup, and 1st in Engineering Design." },
];

export default function Driverless() {
  return (
    <>
      <PageHero
        eyebrow="IIT Bombay Racing Driverless"
        title="No driver. Still winning."
        outline="AUTONOMOUS"
        intro="Our driverless division builds the software and hardware that let a race car see the track, decide and drive. In 2026 it won the Driverless Cup at FS Portugal."
        image={<Img name="photos/d1-crowd" alt="" priority className="h-full w-full" />}
      />

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="The stack" title="From photons to steering angle" />
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <motion.div
              aria-hidden
              className="bg-brand absolute left-0 top-12 hidden h-px lg:block"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            />
            {stack.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.12}>
                <div className="card relative h-full p-6">
                  <div className="relative z-10 grid size-14 place-items-center rounded-2xl bg-brand">
                    <s.icon className="size-6" />
                  </div>
                  <span className="absolute right-6 top-6 font-mono text-xs text-dim">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-xl font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <p className="mt-6 rounded-2xl border border-dashed border-white/15 p-5 text-sm text-muted">
              <span className="font-semibold text-white">SIM-DEV</span> runs the whole stack in a CARLA-based simulator and IPG
              CarMaker before it ever touches tarmac.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-ink-2 py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Hardware" title="What D1 sees with" className="mb-8" />
            <div className="relative h-80 overflow-hidden rounded-3xl border border-line">
              <Img name="cars/d1" alt="D1 driverless car on track at Formula Bharat 2026" className="h-full w-full" />
            </div>
          </div>
          <div className="grid auto-rows-fr gap-3 self-center sm:grid-cols-2">
            {hardware.map((h, i) => (
              <Reveal key={h.name} delay={i * 0.06} className="h-full">
                <div className="card group flex h-full flex-col gap-4 p-6 transition hover:border-magenta/40">
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 transition group-hover:bg-magenta">
                      <h.icon className="size-5 text-magenta-bright transition group-hover:text-white" />
                    </span>
                    <div>
                      <div className="font-semibold leading-tight">{h.name}</div>
                      <div className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">{h.spec}</div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-white/75">{h.does}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Milestones" title="Three seasons to the top" />
          <div className="grid gap-4 md:grid-cols-3">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.1}>
                <div className={`h-full rounded-3xl p-6 sm:p-8 ${i === 2 ? "bg-brand" : "card"}`}>
                  <Tag>{m.year}</Tag>
                  <h3 className="mt-6 font-display text-2xl font-bold md:text-xl lg:text-2xl">{m.title}</h3>
                  <p className="mt-3 text-white/80">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap gap-3">
            <Button to="/join">Join Driverless</Button>
            <Button to="/cars/d1" variant="ghost">
              D1 specs
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
