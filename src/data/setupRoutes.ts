export interface SetupWaypoint {
  code: string;
  title: string;
  duration: string;
  summary: string;
  endpointOrDeliverable: string;
  checklist: string[];
  samplePayload: string;
}

export interface SetupRouteBlueprint {
  id: string;
  name: string;
  badge: string;
  timeline: string;
  commercialModel: string;
  description: string;
  idealFor: string;
  svgPath: string;
  stops: number[];
  waypoints: SetupWaypoint[];
}

export const setupRoutes: SetupRouteBlueprint[] = [
  {
    id: "casino-api",
    name: "Casino Aggregator API Route",
    badge: "Fastest API Path",
    timeline: "24–72 Hours",
    commercialModel: "13% GGR (Asia) · 16% GGR (Global)",
    description:
      "Integrate 40,000+ slots, live dealer tables, and crash games from 300+ studios through one RESTful endpoint and a seamless single wallet.",
    idealFor: "Operators with an existing player frontend or wallet ledger seeking instant game catalog expansion.",
    svgPath:
      "M 60 64 C 210 64, 210 154, 360 154 C 510 154, 510 64, 660 64 C 810 64, 810 154, 940 154",
    stops: [0.02, 0.34, 0.67, 0.98],
    waypoints: [
      {
        code: "01",
        title: "Provision Free Sandbox Keys",
        duration: "Hour 0–2",
        summary:
          "Request staging credentials via Betnex sales (@sales_betnex or contact@betnex.co) to unlock the mock wallet simulator and studio catalog.",
        endpointOrDeliverable: "Header: x-betnex-key",
        checklist: [
          "Issue sandbox operator_id & x-betnex-key",
          "Select V1 (single callback) or V2 (granular callbacks)",
          "Whitelist staging webhook URL",
        ],
        samplePayload: `POST /api/v2/games/launch
x-betnex-key: bnx_sand_9f41a8c2...
{
  "player_id": "op_user_8421",
  "game_uid": "spribe_aviator",
  "currency": "INR",
  "locale": "en"
}`,
      },
      {
        code: "02",
        title: "Implement Single-Wallet Callbacks",
        duration: "Hour 2–24",
        summary:
          "Wire your balance, debit/bet, credit/win, and rollback handlers using idempotency keys so network retries never double-charge a player.",
        endpointOrDeliverable: "POST /wallet/v2/{action}",
        checklist: [
          "Enforce idempotent transaction_id checks",
          "Handle atomic balance + bet/win updates",
          "Optional AES-256 payload encryption toggle",
        ],
        samplePayload: `POST https://operator.example/wallet/v2/bet-win
x-betnex-signature: sha256=4b3fff...
{
  "idempotency_key": "tx_9918273645",
  "player_id": "op_user_8421",
  "bet_amount": 250.00,
  "win_amount": 625.00,
  "round_id": "rnd_aviator_8812"
}`,
      },
      {
        code: "03",
        title: "Certify Rollbacks & Catalog Filters",
        duration: "Hour 24–48",
        summary:
          "Run automated timeout, insufficient-funds, and duplicate-callback test suites against the Betnex staging verifier.",
        endpointOrDeliverable: "POST /wallet/v2/rollback",
        checklist: [
          "Verify rollback on interrupted game rounds",
          "Cache studio metadata for 300+ studios",
          "Validate multi-currency decimal precision",
        ],
        samplePayload: `{
  "status": "OK",
  "idempotency_key": "tx_9918273645",
  "balance_after": 4875.00,
  "latency_ms": 38
}`,
      },
      {
        code: "04",
        title: "Production Cutover & GGR Telemetry",
        duration: "Hour 48–72",
        summary:
          "Swap to production x-betnex-key credentials, activate all 40,000+ titles, and stream real-time round logs for transparent GGR reporting.",
        endpointOrDeliverable: "GET /api/v2/reports/ggr",
        checklist: [
          "Activate production AES keys & IP allowlist",
          "Enable Evolution, Pragmatic Play & Spribe lobbies",
          "Monitor live GGR dashboards with zero monthly minimums",
        ],
        samplePayload: `{
  "environment": "production",
  "active_studios": 312,
  "active_games": 40480,
  "ggr_tier": "13%_asia",
  "wallet_health": "99.98%"
}`,
      },
    ],
  },
  {
    id: "diamond-exchange",
    name: "Diamond Exchange & Sportsbook Route",
    badge: "Cricket & P2P Odds",
    timeline: "48–72 Hours",
    commercialModel: "Shared Wallet · Zero Fund Transfers",
    description:
      "Deploy back-and-lay exchange markets, South Asian cricket fancy/session feeds, and 15+ fixed-odds sportsbook iframes on one shared player balance.",
    idealFor: "India, Bangladesh, and South Asia sports operators needing cricket fancy markets alongside casino games.",
    svgPath:
      "M 60 154 C 210 154, 210 64, 360 64 C 510 64, 510 154, 660 154 C 810 154, 810 64, 940 64",
    stops: [0.02, 0.34, 0.67, 0.98],
    waypoints: [
      {
        code: "01",
        title: "Select Iframe vs. Sports Data API",
        duration: "Day 1 AM",
        summary:
          "Choose rapid deployment via 15+ ready-made sportsbook iframes or subscribe directly to real-time odds & fixture streams.",
        endpointOrDeliverable: "GET /api/v2/sports/feeds",
        checklist: [
          "Compare turnkey iframe vs. custom UI Sports Data API",
          "Enable Diamond Exchange back/lay liquidity",
          "Configure regional match priority (IPL, T20, EPL)",
        ],
        samplePayload: `{
  "feed": "diamond_exchange",
  "markets": ["MATCH_ODDS", "FANCY_SESSION", "LAMBI"],
  "sportsbook_iframes": 15,
  "settlement_currency": "INR"
}`,
      },
      {
        code: "02",
        title: "Bind Shared Wallet Exposure",
        duration: "Day 1–2",
        summary:
          "Connect exchange liability locking and cash-out callbacks to your existing casino single wallet without sub-wallet transfers.",
        endpointOrDeliverable: "POST /wallet/v2/exposure",
        checklist: [
          "Atomic stake & liability reservation for lay bets",
          "Instant cricket fancy ball-by-ball settlement",
          "Zero manual wallet transfers across casino/sports",
        ],
        samplePayload: `{
  "market_type": "CRICKET_FANCY",
  "runner": "6_OVER_RUNS_YES",
  "side": "LAY",
  "odds": 1.92,
  "liability": 920.00
}`,
      },
      {
        code: "03",
        title: "Low-Latency Live Odds Sync",
        duration: "Day 2–3",
        summary:
          "Tune pre-match and in-play streaming tolerances, market suspension checks, and odds change validation on bet placement.",
        endpointOrDeliverable: "WSS /stream/exchange/odds",
        checklist: [
          "Sub-second market suspension guards",
          "Test void/abandoned over rollback logic",
          "Validate mobile responsive betslip flow",
        ],
        samplePayload: `{
  "event_id": "ind_vs_aus_t20",
  "fancy_line": 52,
  "status": "OPEN",
  "updated_ms": 140
}`,
      },
      {
        code: "04",
        title: "Multi-Vertical Go-Live",
        duration: "Hour 72",
        summary:
          "Launch cricket exchange, fixed-odds sportsbook, and 40,000+ casino games simultaneously under one operator dashboard.",
        endpointOrDeliverable: "Unified Back-Office",
        checklist: [
          "Cross-vertical GGR & exposure monitoring",
          "Automated risk limits per market tier",
          "Live player transition between Aviator & Match Odds",
        ],
        samplePayload: `{
  "unified_wallet": true,
  "verticals_active": ["casino", "sportsbook", "diamond_exchange"],
  "transfer_friction": 0
}`,
      },
    ],
  },
  {
    id: "turnkey-platform",
    name: "Turnkey Operator Launch Route",
    badge: "Full Brand Ownership",
    timeline: "~14 Days",
    commercialModel: "From ~$7,500 Setup + GGR Share",
    description:
      "Launch a dedicated iGaming platform environment under your own gaming license with full back-office controls, cashier gateways, and VIP tooling.",
    idealFor: "Funded operator groups building a sovereign multi-market brand with full operational control.",
    svgPath:
      "M 60 110 C 180 38, 280 182, 390 110 C 500 38, 600 182, 710 110 C 810 48, 880 110, 940 110",
    stops: [0.02, 0.35, 0.68, 0.98],
    waypoints: [
      {
        code: "01",
        title: "Dedicated Environment & License Mapping",
        duration: "Days 1–3",
        summary:
          "Spin up an isolated Turnkey infrastructure stack aligned to your target jurisdiction, domain architecture, and operator license.",
        endpointOrDeliverable: "Dedicated Cloud Cluster",
        checklist: [
          "Provision isolated DB & PAM core",
          "Bind custom domain & SSL edge routing",
          "Configure jurisdictional compliance rules",
        ],
        samplePayload: `{
  "deployment": "turnkey_dedicated",
  "setup_tier": "standard_7500_plus",
  "license_ownership": "operator",
  "white_label_alternative": "shared_infra"
}`,
      },
      {
        code: "02",
        title: "Localized Cashier & Payment Rails",
        duration: "Days 4–7",
        summary:
          "Connect regional fiat PSPs, local bank rails, and crypto gateways alongside multi-tier KYC and withdrawal approval workflows.",
        endpointOrDeliverable: "Cashier Orchestration",
        checklist: [
          "Integrate regional fiat & USDT rails",
          "Configure automated deposit limits & AML rules",
          "Enable multi-currency player wallets",
        ],
        samplePayload: `{
  "cashier_mode": "multi_rail",
  "currencies": ["INR", "BDT", "USD", "USDT"],
  "fraud_checks": "enabled"
}`,
      },
      {
        code: "03",
        title: "Frontend Storefront & Studio Curations",
        duration: "Days 8–11",
        summary:
          "Customize lobby layouts, bonus engines, affiliate tracking, and pre-integrated 40,000+ casino & Diamond Exchange modules.",
        endpointOrDeliverable: "PAM + CMS + Bonus Engine",
        checklist: [
          "Custom brand UI & mobile-first lobby",
          "Pre-load 300+ studios via single aggregator",
          "Configure VIP cashback & free-spin campaigns",
        ],
        samplePayload: `{
  "catalog_preloaded": 40000,
  "sports_module": "sportsbook_plus_exchange",
  "affiliate_postback": "active"
}`,
      },
      {
        code: "04",
        title: "UAT Sign-off & Public Launch",
        duration: "Day 14",
        summary:
          "Execute end-to-end deposit, wager, bonus rollover, and withdrawal audits before opening traffic to live players.",
        endpointOrDeliverable: "Production Handover",
        checklist: [
          "Full load & failover verification",
          "24/7 Betnex engineering escalation channel",
          "Join 150+ live operator deployments",
        ],
        samplePayload: `{
  "launch_status": "LIVE",
  "days_to_market": 14,
  "uptime_target": "99.95%"
}`,
      },
    ],
  },
  {
    id: "telegram-casino",
    name: "Telegram Mini-App Casino Route",
    badge: "Messenger-Native",
    timeline: "3–5 Days",
    commercialModel: "Unified Aggregator + Zero App-Store Friction",
    description:
      "Deploy a fast WebApp casino inside Telegram bots where players authenticate seamlessly via Telegram identity and launch crash, slots, and live tables.",
    idealFor: "Crypto-native and mobile-first operators acquiring traffic directly through Telegram communities and channels.",
    svgPath:
      "M 60 148 C 190 48, 300 48, 380 110 C 460 172, 580 172, 660 110 C 740 48, 840 60, 940 110",
    stops: [0.02, 0.34, 0.67, 0.98],
    waypoints: [
      {
        code: "01",
        title: "BotFather & WebApp InitData Auth",
        duration: "Day 1",
        summary:
          "Register your branded Telegram bot and verify signed Telegram WebApp initData payloads on the backend for instant one-tap onboarding.",
        endpointOrDeliverable: "POST /auth/telegram/verify",
        checklist: [
          "HMAC-SHA256 validation of Telegram initData",
          "Zero password signup friction",
          "Deep-link referral & affiliate attribution",
        ],
        samplePayload: `{
  "channel": "telegram_mini_app",
  "auth_method": "webapp_init_data_hmac",
  "onboarding_steps": 1
}`,
      },
      {
        code: "02",
        title: "Mobile-First Crash & Slot Lobby",
        duration: "Day 2",
        summary:
          "Render lightweight mobile game launch cards tailored for portrait Telegram webviews, spotlighting Spribe Aviator and fast-loading slots.",
        endpointOrDeliverable: "GET /api/v2/games?mobile=true",
        checklist: [
          "Portrait-first card layout inside Telegram WebView",
          "Instant game-launch token generation",
          "Safe exit-bar navigation back to Mini App",
        ],
        samplePayload: `{
  "featured": ["Spribe Aviator", "Pragmatic Slots", "Evolution Live"],
  "viewport": "telegram_webview_portrait"
}`,
      },
      {
        code: "03",
        title: "Instant Cashier & Bot Alerts",
        duration: "Days 3–4",
        summary:
          "Connect crypto/fiat deposit flows and automated Telegram bot notifications for deposits, tournament drops, and withdrawal confirmations.",
        endpointOrDeliverable: "Webhook: /bot/notify",
        checklist: [
          "In-chat deposit confirmation alerts",
          "Same single wallet shared with web mirror",
          "Optional AES-encrypted wallet callbacks",
        ],
        samplePayload: `{
  "wallet_sync": ["telegram_mini_app", "web_domain"],
  "notifications": ["deposit_confirmed", "cashout_processed"]
}`,
      },
      {
        code: "04",
        title: "Community Scale & Retention",
        duration: "Day 5",
        summary:
          "Launch inline referral sharing links, leaderboard drops, and unified GGR analytics inside the Betnex operator portal.",
        endpointOrDeliverable: "Live Mini-App Storefront",
        checklist: [
          "Viral inline share links for group traffic",
          "Unified GGR reporting with web portal",
          "Full 40,000+ game catalog accessibility",
        ],
        samplePayload: `{
  "status": "READY",
  "channels": ["telegram_bot", "mini_app", "web"],
  "ggr_tracking": "unified"
}`,
      },
    ],
  },
];
