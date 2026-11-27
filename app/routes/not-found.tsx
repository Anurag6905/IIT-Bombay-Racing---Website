import type { Route } from "./+types/not-found";
import { motion } from "motion/react";
import { seo } from "~/lib/seo";
import { Button, Container } from "~/components/ui";

export const meta: Route.MetaFunction = () => seo({ title: "Off track" });

export default function NotFound() {
  return (
    <section className="noise relative grid min-h-[90svh] place-items-center overflow-hidden pt-24">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <motion.div
        aria-hidden
        className="text-outline absolute font-display text-[38vw] font-black leading-none"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        404
      </motion.div>
      <Container className="relative text-center">
        <p className="eyebrow mb-4">Red flag</p>
        <h1 className="font-display text-5xl font-bold md:text-7xl">
          You've gone <span className="text-brand">off track</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">This page doesn't exist, or it moved when we rebuilt the site.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button to="/">Back to the pits</Button>
          <Button to="/cars" variant="ghost">
            See the cars
          </Button>
        </div>
      </Container>
    </section>
  );
}
