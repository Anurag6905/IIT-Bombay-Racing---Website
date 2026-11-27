import type { Config } from "@react-router/dev/config";
import { cars } from "./app/data/cars";

// Static site: every route is pre-rendered to real HTML at build time,
// then React hydrates it in the browser. Hosts anywhere static (Vercel).
export default {
  ssr: false,
  async prerender() {
    return [
      "/",
      "/about",
      "/team",
      "/team/alumni",
      "/cars",
      ...cars.map((c) => `/cars/${c.slug}`),
      "/results",
      "/driverless",
      "/partners",
      "/support",
      "/join",
      "/news",
      "/contact",
    ];
  },
} satisfies Config;
