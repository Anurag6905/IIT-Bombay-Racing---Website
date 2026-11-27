import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  layout("routes/_site.tsx", [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("team", "routes/team.tsx"),
    route("team/alumni", "routes/alumni.tsx"),
    route("cars", "routes/cars.tsx"),
    route("cars/:slug", "routes/car.tsx"),
    route("results", "routes/results.tsx"),
    route("driverless", "routes/driverless.tsx"),
    route("partners", "routes/partners.tsx"),
    route("support", "routes/support.tsx"),
    route("join", "routes/join.tsx"),
    route("news", "routes/news.tsx"),
    route("contact", "routes/contact.tsx"),
    route("*", "routes/not-found.tsx"),
  ]),
] satisfies RouteConfig;
