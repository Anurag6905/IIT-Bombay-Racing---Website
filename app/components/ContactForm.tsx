import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Send } from "lucide-react";
import { site } from "~/data/site";
import { cn } from "~/lib/cn";

const topics = ["Sponsorship", "Joining the team", "Media", "Alumni", "General"] as const;

/**
 * Contact form. Until a form service (Web3Forms or Formspree) is connected,
 * it opens the visitor's email app with the message filled in.
 * To connect a service, set FORM_ENDPOINT and it will POST instead.
 */
const FORM_ENDPOINT = "";

export function ContactForm({ defaultTopic = "General" }: { defaultTopic?: (typeof topics)[number] }) {
  const [topic, setTopic] = useState<string>(defaultTopic);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company_website")) return; // honeypot
    if (FORM_ENDPOINT) {
      await fetch(FORM_ENDPOINT, { method: "POST", body: fd });
    } else {
      const body = `${fd.get("message")}\n\n${fd.get("name")}${fd.get("org") ? `, ${fd.get("org")}` : ""}\n${fd.get("email")}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[${topic}] Website enquiry`)}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  }

  const field =
    "w-full min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 sm:px-5 sm:py-4 text-white placeholder:text-dim outline-none transition focus:border-magenta focus:bg-white/[0.05]";

  return (
    <div className="card relative overflow-hidden p-5 sm:p-6 md:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid min-h-[420px] place-items-center text-center">
            <div>
              <div className="mx-auto grid size-16 place-items-center rounded-full bg-magenta">
                <Check className="size-8" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">Thanks, message ready</h3>
              <p className="mt-2 text-muted">If your email app didn't open, write to us at {site.email}.</p>
              <button onClick={() => setSent(false)} className="mt-4 min-h-11 px-2 text-sm text-magenta-bright underline underline-offset-4">
                Send another
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-4">
            <fieldset className="min-w-0">
              <legend className="eyebrow mb-3">What's it about?</legend>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTopic(t)}
                    aria-pressed={topic === t}
                    className={cn("min-h-10 rounded-full border px-4 py-2 text-sm transition", topic === t ? "border-magenta bg-magenta text-white" : "border-white/10 text-white/70 hover:text-white")}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input required name="name" placeholder="Your name" className={field} autoComplete="name" />
              </label>
              <label className="block">
                <span className="sr-only">Email</span>
                <input required type="email" name="email" placeholder="Email" className={field} autoComplete="email" />
              </label>
            </div>
            <label className="block">
              <span className="sr-only">Company or organisation</span>
              <input name="org" placeholder="Organisation (optional)" className={field} autoComplete="organization" />
            </label>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea required name="message" rows={5} placeholder="How can we work together?" className={cn(field, "resize-none")} />
            </label>
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button type="submit" className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-magenta px-7 py-3 font-semibold sm:w-auto transition hover:bg-magenta-bright">
              Send message <Send className="size-4 transition group-hover:translate-x-1" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
