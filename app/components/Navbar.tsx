import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "~/lib/cn";
import { Logo, SocialIcon } from "./ui";
import { site } from "~/data/site";

export const primaryNav = [
  { to: "/about", label: "About" },
  { to: "/team", label: "Team" },
  { to: "/cars", label: "Cars" },
  { to: "/results", label: "Results" },
  { to: "/driverless", label: "Driverless" },
  { to: "/partners", label: "Partners" },
  { to: "/join", label: "Join" },
];

/** Floating pill navbar. Hides on scroll down, returns on scroll up. */
export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
    setScrolled(y > 24);
  });

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 mx-auto max-w-[1400px] px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 md:pt-5 lg:px-12"
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label="Main"
          className={cn(
            "flex w-full items-center justify-between gap-4 rounded-full border px-2 py-1.5 transition-all duration-500 sm:px-2 md:px-4 md:py-2 lg:border-transparent lg:bg-transparent lg:backdrop-blur-none",
            // On phones and tablets the bar comes back on scroll-up over content, so give it a backdrop
            scrolled && !open ? "border-white/10 bg-ink/75 backdrop-blur-xl" : "border-transparent bg-transparent",
          )}
        >
          <Link to="/" aria-label="IIT Bombay Racing home" className="shrink-0">
            <Logo className="h-9 sm:h-10 md:h-12" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
            {primaryNav.map((item) => (
              <li key={item.to} onMouseEnter={() => setHover(item.to)}>
                <NavLink
                  to={item.to}
                  prefetch="intent"
                  className={({ isActive }) =>
                    cn(
                      "relative block rounded-full px-3 py-2 text-[0.95rem] font-normal xl:px-4 tracking-normal transition-colors",
                      isActive ? "text-white" : "text-white/65 hover:text-white",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {(hover === item.to || (!hover && isActive)) && (
                        <motion.span
                          layoutId="nav-pill"
                          className={cn("absolute inset-0 -z-0 rounded-full", isActive ? "bg-white/12" : "bg-white/8")}
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                      {isActive && (
                        <span className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-magenta" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              to="/support"
              className="hidden rounded-full bg-magenta px-5 py-2.5 text-[0.82rem] font-semibold text-white shadow-[0_8px_30px_-8px_rgba(202,46,102,.9)] transition-colors hover:bg-magenta-bright sm:inline-flex"
            >
              Support us
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-white/15 bg-ink/40 text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="no-scrollbar fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink/95 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 backdrop-blur-xl sm:px-8 sm:pt-28 lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.ul
              className="grid grid-cols-1 gap-x-8 [@media(orientation:landscape)_and_(max-height:540px)]:grid-flow-col [@media(orientation:landscape)_and_(max-height:540px)]:grid-cols-2 [@media(orientation:landscape)_and_(max-height:540px)]:grid-rows-5"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
            >
              {[{ to: "/", label: "Home" }, ...primaryNav, { to: "/news", label: "News" }, { to: "/contact", label: "Contact" }].map(
                (item, i) => (
                  <motion.li
                    key={item.to}
                    variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0 } }}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          "flex items-baseline gap-4 py-1.5 font-display text-[clamp(1.5rem,7.5vw,2rem)] font-semibold leading-tight [@media(max-height:540px)]:text-2xl",
                          isActive ? "text-brand" : "text-white",
                        )
                      }
                    >
                      <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-dim">{String(i + 1).padStart(2, "0")}</span>
                      {item.label}
                    </NavLink>
                  </motion.li>
                ),
              )}
            </motion.ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
              <Link to="/support" className="rounded-full bg-magenta px-6 py-3 font-semibold">
                Support us
              </Link>
              <div className="-mr-2 flex text-white/70">
                {Object.entries(site.socials).map(([k, href]) => (
                  <a key={k} href={href} target="_blank" rel="noreferrer" aria-label={k} className="grid size-10 place-items-center rounded-full hover:text-white">
                    <SocialIcon name={k} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
