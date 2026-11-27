/**
 * Prototype entry used only for the shareable preview: the same pages and components,
 * wired to a hash router so the whole site runs from a single static folder.
 * The real site is built with `npm run build` (React Router framework mode, pre-rendered).
 */
import "~/app.css";
import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { createMemoryRouter, RouterProvider, useLocation, useParams, Outlet } from "react-router";
import SiteLayout from "~/routes/_site";
import Home from "~/routes/home";
import About from "~/routes/about";
import Team from "~/routes/team";
import Alumni from "~/routes/alumni";
import Cars from "~/routes/cars";
import CarPage from "~/routes/car";
import Results from "~/routes/results";
import Driverless from "~/routes/driverless";
import Partners from "~/routes/partners";
import Support from "~/routes/support";
import Join from "~/routes/join";
import News from "~/routes/news";
import Contact from "~/routes/contact";
import NotFound from "~/routes/not-found";
import { carBySlug } from "~/data/cars";

/**
 * The preview host only passes plain #names through its address bar (no "#/path"),
 * so routing happens in memory and the current page is mirrored as a simple hash:
 * /cars/e14 <-> #cars-e14, /team/alumni <-> #team-alumni, / <-> no hash.
 */
const toHash = (path: string) => path.replace(/^\/|\/$/g, "").replace(/\//g, "-");
function fromHash(hash: string) {
  const h = hash.replace(/^#/, "");
  if (!h) return "/";
  if (h.startsWith("cars-")) return `/cars/${h.slice(5)}`;
  if (h === "team-alumni") return "/team/alumni";
  return `/${h}`;
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const h = toHash(pathname);
      const url = h ? `#${h}` : window.location.pathname + window.location.search;
      if (window.location.hash !== (h ? `#${h}` : "")) history.replaceState(null, "", url);
    } catch {
      /* the preview may block history updates; navigation still works */
    }
  }, [pathname]);
  return <Outlet />;
}

function Car() {
  const { slug = "" } = useParams();
  if (!carBySlug(slug)) return <NotFound {...({} as any)} />;
  return <CarPage key={slug} {...({ loaderData: { slug }, params: { slug } } as any)} />;
}

const P = (C: any) => <C {...({} as any)} />;

const router = createMemoryRouter([
  {
    element: <ScrollTop />,
    children: [
      {
        element: <SiteLayout />,
        children: [
          { index: true, element: P(Home) },
          { path: "about", element: P(About) },
          { path: "team", element: P(Team) },
          { path: "team/alumni", element: P(Alumni) },
          { path: "cars", element: P(Cars) },
          { path: "cars/:slug", element: <Car /> },
          { path: "results", element: P(Results) },
          { path: "driverless", element: P(Driverless) },
          { path: "partners", element: P(Partners) },
          { path: "support", element: P(Support) },
          { path: "join", element: P(Join) },
          { path: "news", element: P(News) },
          { path: "contact", element: P(Contact) },
          { path: "*", element: P(NotFound) },
        ],
      },
    ],
  },
], { initialEntries: [fromHash(window.location.hash)] });

window.addEventListener("hashchange", () => {
  const target = fromHash(window.location.hash);
  if (target !== router.state.location.pathname) router.navigate(target);
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
