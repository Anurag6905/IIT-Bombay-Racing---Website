import { Outlet, useLocation } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { Navbar } from "~/components/Navbar";
import { Footer } from "~/components/Footer";

export default function SiteLayout() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  // Don't fade the very first page in: it's already in the pre-rendered HTML.
  const first = useRef(true);
  useEffect(() => {
    first.current = false;
  }, [pathname]);

  // Smooth inertial scrolling on desktop (skipped for reduced motion and touch)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let lenis: { raf: (t: number) => void; destroy: () => void } | undefined;
    let id = 0;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      const loop = (t: number) => {
        lenis?.raf(t);
        id = requestAnimationFrame(loop);
      };
      id = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-white px-4 py-2 font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <motion.div className="bg-brand fixed inset-x-0 top-0 z-[60] h-[3px] origin-left" style={{ scaleX: progress }} />
      <Navbar />
      <motion.main
        id="main"
        key={pathname}
        initial={first.current ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </>
  );
}
