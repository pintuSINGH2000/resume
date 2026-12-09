// Professional (client) work shown in the "Featured Work" section.
// To add a screenshot, put the file in public/images/featured/ and set `image`.
export const FeaturedWork = [
  {
    _id: 1,
    title: "SQUAN VECTOR",
    tagline: "Enterprise GIS program-management platform for telecom construction",
    company: "DevScript (Fusion Code)",
    role: "Full-Stack Engineer · Top contributor",
    date: "May 2026 - Present",
    image: "",
    logo: "/images/featured/squan-logo.png",
    gradient: "linear-gradient(160deg, #0b1a4f 0%, #1a3a9c 55%, #2f6be0 100%)",
    bannerText: "#ffffff",
    link: "https://squan-vector-client.onrender.com/",
    description:
      "One map-centric web app that unifies Salesforce SiteTracker, Esri ArcGIS and Katapult Pro for fiber builds, permitting and field crews, with internal, customer and contractor portals.",
    stats: [
      { value: "~1,100", label: "commits" },
      { value: "315", label: "DB models" },
      { value: "76", label: "API modules" },
      { value: "14", label: "bg workers" },
    ],
    highlights: [
      "Map workflows where work orders, permits, QC/safety, check-ins, redlines and as-builts are drawn, validated against Turf.js geofences, saved in Postgres and written back to ArcGIS.",
      "Dual-engine Leaflet / Google Maps view: browsing costs nothing in Google billing; viewport + scope loading, bbox cache reuse, AbortSignal cancellation.",
      "Scaled to thousands of features: single Data-layer rendering (fixed tab freezes at 3.4k poles), O(1) feature registry and a collision-aware label engine.",
      "Incremental ArcGIS → Postgres sync: in-database ID diffs, EditDate change capture, lease-fenced writes, chunking for 35k+ feature purges.",
      "Offline-first as-built capture with route tracing, an IndexedDB outbox (with photos) and fail-closed, idempotent ArcGIS write-back.",
      "Removed production 503s with a single Postgres rollup, 170 s stalls with parallel time-boxed calls, and a 16 s × 5 dashboard bottleneck with durable report caching.",
      "Claude API extracts permit fields and locates drawings in permit PDFs, published as map features.",
    ],
    tech: [
      "React 19", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma",
      "ArcGIS", "Google Maps", "Leaflet", "Turf.js", "Salesforce", "Claude API",
    ],
  },
  {
    _id: 2,
    title: "JustLiv",
    tagline: "Family activity discovery, scheduling & booking marketplace",
    company: "DevScript (Fusion Code)",
    role: "Full-Stack Engineer · Main developer",
    date: "Feb 2025 - Apr 2026",
    image: "",
    logo: "/images/featured/justliv-logo.png",
    gradient: "linear-gradient(135deg, #ffffff 0%, #fff1f4 100%)",
    bannerText: "#36486b",
    link: "https://justliv.org/",
    description:
      "A two-sided marketplace connecting parents with local camps, classes and events: a parent app, a provider dashboard, an internal data tool and a partner REST API in one codebase.",
    stats: [
      { value: "89%", label: "of commits (406/457)" },
      { value: "~40", label: "Edge Functions" },
      { value: "30+", label: "DB tables" },
      { value: "100+", label: "PRs merged" },
    ],
    highlights: [
      "Multi-activity checkout on Stripe Connect with a 97.5% provider payout split, signed and de-duplicated webhooks, partial refunds and session-expiry recovery; idempotent confirmation prevents double charges and transfers.",
      "Real-time capacity holds and waitlists with Supabase Realtime and Postgres RPCs, so seat counts stay correct across concurrent shoppers.",
      "Personalised suggestion engine and RPC-backed search (age, budget, distance, time, interests) with fallback results and infinite scroll.",
      "Family calendar with month, week, day and list views, drag and drop, and an ICS feed for Google and Apple Calendar.",
      "Provider dashboard: onboarding, Stripe Connect setup, bookings, customers, team invites and SendGrid email outreach with daily limits and open/click tracking.",
      "GPT-4o scrapers that turn provider websites and school-calendar PDFs into structured, geocoded, categorised events, with batch CSV import and rate-limit backoff.",
      "Token-secured partner REST API with field-level validation and OpenAPI / Swagger docs.",
    ],
    tech: [
      "React", "Redux Toolkit", "Tailwind CSS", "Supabase", "PostgreSQL",
      "Edge Functions", "Stripe Connect", "OpenAI", "SendGrid", "FCM", "Google Maps",
    ],
  },
];
