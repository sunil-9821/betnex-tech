export interface CategoryMeta {
  slug: string;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  seoTitle: string;
  metric: string;
}

export const SITE = {
  name: "Betnex Tech",
  brand: "Betnex",
  domain: "https://www.betnex.tech",
  parentDomain: "https://www.betnex.co",
  tagline: "iGaming Architecture, API Engineering & Operator Intelligence",
  description:
    "Official engineering & operator intelligence journal for Betnex (betnex.co). Deep guides on Casino Game Aggregator APIs, Single-Wallet Security, Diamond Exchange Feeds, Turnkey Platforms, and GGR Economics.",
  foundedYear: 2024,
  stats: [
    { label: "Aggregated Games", value: "40,000+", note: "Slots, Live, Crash & Tables" },
    { label: "Game Studios", value: "300+", note: "Evolution, Pragmatic, Spribe & more" },
    { label: "Live Operator Sites", value: "150+", note: "Global production deployments" },
    { label: "API Integration", value: "24–72h", note: "Free sandbox to live callbacks" },
  ],
  contact: {
    email: "contact@betnex.co",
    telegramHandle: "@sales_betnex",
    telegramUrl: "https://t.me/sales_betnex",
    phoneDisplay: "+91 78775 43411",
    whatsappUrl: "https://wa.me/917877543411",
    platformUrl: "https://www.betnex.co",
  },
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Insights" },
    { href: "/setup", label: "Setup Routes" },
    { href: "/compare", label: "Compare" },
    { href: "/about", label: "About" },
  ],
  complianceNotice:
    "Betnex operates strictly as a B2B iGaming technology and software infrastructure supplier for licensed and independent operators. Betnex does not provide consumer-facing gambling services.",
} as const;

export const categories: CategoryMeta[] = [
  {
    slug: "api-engineering",
    name: "API Engineering",
    shortLabel: "API",
    tagline: "REST contracts, seamless wallets & AES security",
    description:
      "Production engineering guides covering Betnex single-wallet callbacks, idempotency keys, AES payload encryption, and sub-second settlement loops.",
    seoTitle: "Casino API Engineering & Single-Wallet Architecture Guides",
    metric: "24–72h launch",
  },
  {
    slug: "game-aggregation",
    name: "Game Aggregation",
    shortLabel: "Aggregator",
    tagline: "40,000+ titles across 300+ global studios",
    description:
      "Technical blueprints for unifying live dealer studios, crash titles like Aviator, and high-throughput video slots behind one integration.",
    seoTitle: "iGaming Game Aggregation Guides: 40,000+ Games & 300+ Studios",
    metric: "40,000+ games",
  },
  {
    slug: "sportsbook-exchange",
    name: "Sportsbook & Exchange",
    shortLabel: "Exchange",
    tagline: "Diamond Exchange, cricket fancy & 15+ sportsbooks",
    description:
      "Architectural deep dives into back-and-lay exchange markets, South Asian cricket fancy feeds, sports data APIs, and iframe deployments.",
    seoTitle: "Sportsbook & Diamond Exchange API Guides for Operators",
    metric: "15+ sportsbooks",
  },
  {
    slug: "turnkey-platforms",
    name: "Turnkey & White Label",
    shortLabel: "Platforms",
    tagline: "Dedicated builds, Telegram Mini Apps & PAM",
    description:
      "Deployment playbooks comparing white-label speed against turnkey control, Telegram Mini-App casinos, and back-office orchestration.",
    seoTitle: "Turnkey vs White Label iGaming Platform Guides",
    metric: "14-day turnkey",
  },
  {
    slug: "compliance-seo",
    name: "Economics & SEO",
    shortLabel: "Growth",
    tagline: "GGR models, technical SEO & regional scaling",
    description:
      "Data-backed analyses of 13%–16% GGR revenue share structures, Core Web Vitals for iGaming portals, and regional market architecture.",
    seoTitle: "iGaming GGR Economics, Compliance & Technical SEO Guides",
    metric: "13%–16% GGR",
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return categories.find((c) => c.slug === slug);
}
