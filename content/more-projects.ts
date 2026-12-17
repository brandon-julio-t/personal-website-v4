export interface Project {
  /** Names the page in `content/projects/`, when there is one. */
  slug?: string;
  title: string;
  summary: string;
  role?: string;
  stack?: string;
  result?: string;
  /** An illustrated cover for a project with no page, in `public/work/`. */
  cover?: string;
  coverAlt?: string;
}

/** Projects beyond the case studies, newest era first. */
export const moreProjects: {
  era: string;
  period: string;
  projects: Project[];
}[] = [
  {
    era: "Staff Software Engineer at Farmio",
    period: "2025 - now",
    projects: [
      {
        slug: "ai-complaint-handling",
        title: "AI complaint handling",
        summary:
          "Taught the AI to look for an open case before creating a new one, so one problem stays in one place.",
        role: "Built, on earlier work shared with a colleague",
        stack: "TypeScript, AI SDK, PostgreSQL",
        result:
          "Repeat complaint records fell by 51%. SGD 10K+ a year, modeled.",
      },
      {
        slug: "shipment-arrival-tracking",
        title: "Shipment arrival tracking",
        summary:
          "Added sea and air arrival dates to an outside client's workspace, showing the original date beside the latest one.",
        role: "Built, with a product colleague on the proposal",
        stack: "Next.js, Convex",
      },
      {
        slug: "assistant-inside-the-page",
        title: "Assistant inside the page",
        summary:
          "An assistant that could read and operate the screen a person already had open, inside their own browser.",
        role: "Built",
        stack: "React, AI SDK, TypeScript",
      },
      {
        slug: "supplier-operations-agent",
        title: "Supplier operations agent",
        summary:
          "Staff asked in one sentence, and the agent entered the order, purchase or price and checked the result. Its abilities now live in Reflex.",
        role: "Built",
        stack: "TypeScript, React, AI agents",
      },
      {
        slug: "hong-kong-market-build",
        title: "Hong Kong market build",
        summary:
          "Adapted payments, invoices, addresses, currency, delivery days and documents for a second market.",
        role: "Led and built much of it, with requirements from the local team",
        stack: "Next.js, Node.js, PostgreSQL",
        result: "Live since December 2025.",
      },
      {
        slug: "portal-in-five-languages",
        title: "A portal in five languages",
        summary:
          "Made the portal available in English, Indonesian, Simplified and Traditional Chinese, and Japanese, with a check for missing text.",
        role: "Built",
        stack: "React, React Intl",
      },
      {
        slug: "location-map-for-planning",
        title: "Location map for planning",
        summary:
          "A fast map of restaurants and market coverage, with filters for planning new areas.",
        role: "Built",
        stack: "MapLibre, deck.gl, Next.js",
      },
      {
        slug: "credit-score-and-limits",
        title: "Credit score and limit suggestions",
        summary:
          "Turned payment history into an explained grade and a suggested limit for a person to review.",
        role: "Built",
        stack: "React, Effect, PostgreSQL",
      },
      {
        slug: "profit-by-order",
        title: "Profit by order",
        summary:
          "Traced each order back to what its stock cost, so finance can see what each order really earned.",
        role: "Built, with finance and operations input",
        stack: "TypeScript, PostgreSQL",
        result:
          "Orders with complete product costs rose from under 1% to 60%+ in November 2026. SGD 35K+ a year, modeled.",
      },
      {
        slug: "expenses-and-approvals",
        title: "Expenses and approvals",
        summary:
          "Put claims, receipts, approvals, petty cash and recurring costs into one workflow.",
        role: "Built",
        stack: "React, Effect, PostgreSQL",
      },
      {
        slug: "exchanges-replacements-and-swaps",
        title: "Exchanges, replacements and swaps",
        summary:
          "Let staff change the product supplied while keeping the customer's original order and price intact.",
        role: "Built",
        stack: "React, Node.js, PostgreSQL",
      },
      {
        slug: "customer-groups-and-analytics",
        title: "Customer groups and analytics",
        summary:
          "Helped teams sort customers into groups, compare them and see where information was missing.",
        role: "Built, with business teams classifying customers",
        stack: "React, Effect, PostgreSQL",
      },
      {
        slug: "market-price-dashboard",
        title: "Market price dashboard",
        summary:
          "Put price history from public retail sources beside our own, so the business could discuss prices with context.",
        role: "Led and built",
        stack: "Metabase, SQL",
      },
      {
        slug: "transport-trips-and-freight-costs",
        title: "Transport trips and freight costs",
        summary:
          "Traced a shared truckload and its cost across purchases, stock transfers and customer orders.",
        role: "Built",
        stack: "React, Effect, PostgreSQL",
      },
      {
        slug: "from-sales-lead-to-customer",
        title: "From sales lead to customer",
        summary:
          "Carried a won lead into a customer account without retyping it, and stopped the same event from creating two.",
        role: "Co-built. A colleague built the lead portal, and I built the handover",
        stack: "TypeScript, PostgreSQL",
      },
      {
        slug: "account-ownership-and-commission-history",
        title: "Account ownership and commission history",
        summary:
          "Kept the history when a customer moves between salespeople, including why it moved and who started the relationship.",
        role: "Built on a colleague's earlier module",
        stack: "React, PostgreSQL",
      },
      {
        slug: "shared-document-design",
        title: "Shared document design",
        summary:
          "One system for invoices, statements, purchase orders and route sheets, with full support for Chinese text.",
        role: "Built",
        stack: "HTML, Tailwind CSS, PDF generation",
      },
      {
        slug: "dashboards-and-reporting-database",
        title: "Dashboards and a reporting database",
        summary:
          "Moved business reports to a separate database, so that heavy reports no longer compete with daily work.",
        role: "Led",
        stack: "Metabase, AWS, Amazon Redshift",
      },
      {
        slug: "safe-product-demo",
        title: "Safe product demo",
        summary:
          "A separate copy of the portal filled with invented data, so people can explore it without touching a real business.",
        role: "Built",
        stack: "AWS, Next.js, PostgreSQL",
      },
      {
        slug: "backend-rebuild",
        title: "Backend rebuild",
        summary:
          "Replaced older services step by step with typed interfaces and background jobs that can recover after a restart.",
        role: "Led and built",
        stack: "Effect, Drizzle, PostgreSQL, Bun",
        result:
          "Retired the separate queue servers, along with three older portals.",
      },
      {
        slug: "ai-quality-and-cost-testing",
        title: "AI quality and cost testing",
        summary:
          "Ran the same saved tasks on different models to compare answers, reliability and cost before changing anything.",
        role: "Led",
        stack: "TypeScript, AI evaluation, prompt caching",
      },
      {
        slug: "monitoring-ai-assistants",
        title: "Monitoring AI assistants",
        summary:
          "Checks whether each assistant's scheduled work really finished, since one can look online while its jobs fail.",
        role: "Led",
        stack: "OpenClaw, AWS, OpenTofu",
      },
      {
        slug: "ai-assisted-engineering",
        title: "AI-assisted engineering",
        summary:
          "Shared instructions, specialist guides, reviews and proof checks that help coding agents avoid repeating mistakes.",
        role: "Led",
        stack: "Claude Code, Codex, GitHub",
      },
      {
        slug: "open-source-fixes",
        title: "Open-source fixes",
        summary:
          "Fixed problems at the source in the tools I rely on, including OpenClaw, Effect, T3 Code, PostHog and deck.gl.",
        role: "Individual contributor",
        stack: "TypeScript, open source",
        result:
          "{{contributions}} contributions across {{projects}} projects, counting fixes, reports and tests. SGD 9K+ a year in patch upkeep saved by the OpenClaw fixes, modeled.",
      },
    ],
  },
  {
    era: "Senior Software Engineer at Farmio",
    period: "2024 - 2025",
    projects: [
      {
        slug: "payment-terms-and-statements",
        title: "Payment terms and statements of account",
        summary:
          "Moved credit terms, balances and monthly customer statements out of spreadsheets and into the portal.",
        role: "Built, with contributions from the CTO",
        stack: "Next.js, PostgreSQL, React PDF",
      },
      {
        slug: "credit-notes",
        title: "Credit notes from issue to use",
        summary:
          "Tracked refunds and goodwill credit from the moment they are issued until they are used on an invoice.",
        role: "Built",
        stack: "Next.js, Prisma, PostgreSQL",
      },
      {
        slug: "payment-reversals",
        title: "Payment reversals and customer notices",
        summary:
          "Let finance undo a payment mistake with balances restored, and told customers when their payment had arrived.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        slug: "whatsapp-connection-rebuild",
        title: "WhatsApp connection rebuild",
        summary:
          "Moved WhatsApp ordering off fragile browser automation, then simplified the AI layer behind it.",
        role: "Built, with colleagues contributing to the AI move",
        stack: "Node.js, AI SDK, PostgreSQL",
        result:
          "Removed 2,500+ lines of code. SGD 3K+ a year in upkeep, modeled.",
      },
      {
        slug: "order-scheduling-and-reminders",
        title: "Order scheduling and reminders",
        summary:
          "Confirmed routine orders each night and reminded customers before the cut-off time.",
        role: "Built the scheduler and reminders, alongside a colleague's standing-order feature",
        stack: "Node.js, job queues",
      },
      {
        slug: "inventory-first-version",
        title: "Inventory, first version",
        summary:
          "Brought purchases, sales, spoiled stock and unit conversions into one place.",
        role: "Built the first version, later co-built",
        stack: "Next.js, PostgreSQL",
      },
      {
        slug: "multiple-warehouses",
        title: "Multiple warehouses",
        summary:
          "Connected stock, purchases and delivery routes to the right warehouse, with combined or per-site views.",
        role: "Built",
        stack: "Next.js, PostgreSQL",
      },
      {
        slug: "complaints-linked-to-credits",
        title: "Complaints linked to credits",
        summary:
          "Joined a customer complaint, its photos, the order and the resulting credit in a single record.",
        role: "Built the first version, later co-built",
        stack: "Next.js, PostgreSQL",
      },
      {
        slug: "changes-at-the-door",
        title: "Changes requested at the door",
        summary:
          "Let drivers request a quantity change during delivery, with office approval before the order and invoice are updated.",
        role: "Built",
        stack: "React, Node.js, PostgreSQL",
      },
      {
        slug: "credit-limits",
        title: "Credit limits",
        summary:
          "Checked limits every day and warned staff before a new order took a customer over theirs.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        slug: "purchase-orders-first-version",
        title: "Purchase orders, first version",
        summary:
          "Brought buying into the portal with purchase order records, pages and exports.",
        role: "Co-built, with a colleague writing most of it",
        stack: "Next.js, PostgreSQL",
      },
      {
        slug: "automatic-customer-statements",
        title: "Automatic customer statements",
        summary:
          "Prepared and sent statements on schedule, based on each customer's payment terms and time zone.",
        role: "Built",
        stack: "Node.js, email, WhatsApp",
      },
      {
        slug: "customer-broadcasts",
        title: "Customer broadcasts",
        summary:
          "Sent service notices to a chosen group of customers, showed who received them and resent the ones that failed.",
        role: "Built, with contributions from the CTO",
        stack: "Next.js, Node.js, SMS",
      },
      {
        slug: "one-platform-many-suppliers",
        title: "One platform for many suppliers",
        summary:
          "Moved settings, message routing and time zones out of shared assumptions so that each supplier has its own.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        slug: "login-and-access-control",
        title: "Login and access control",
        summary:
          "Added passwords alongside SMS codes and made access end immediately when a staff account is disabled.",
        role: "Built",
        stack: "Node.js, Next.js",
      },
      {
        slug: "customer-app-rewrite",
        title: "Customer app rewrite",
        summary:
          "Rebuilt the ordering app with a simpler structure, smoother screens, notifications and crash reporting.",
        role: "Co-built equally with a colleague",
        stack: "React Native, Expo Router",
      },
      {
        slug: "customer-portfolio-view",
        title: "Customer portfolio view",
        summary:
          "Gave sales a view of which customers were growing or slowing down, with a demand forecast built alongside it.",
        role: "Built",
        stack: "React, PostgreSQL",
      },
      {
        slug: "usage-and-error-monitoring",
        title: "Usage and error monitoring",
        summary:
          "Connected product usage, errors and AI activity, so the team could find failures without waiting for a complaint.",
        role: "Led",
        stack: "PostHog",
      },
      {
        slug: "framework-and-build-upgrades",
        title: "Framework and build upgrades",
        summary:
          "Upgraded the main frameworks and build tools one release at a time, alongside normal product work.",
        role: "Led",
        stack: "Bun, Nx, Prisma, Express, Tailwind CSS",
      },
      {
        slug: "ai-back-office",
        title: "AI back office",
        summary:
          "One chat window where a supplier updates stock, checks payments, sends invoices and plans deliveries.",
        role: "Built",
        stack: "T3 Stack, AI SDK, Prisma, n8n",
      },
      {
        slug: "web-page-to-price-table",
        title: "Web page to price table",
        summary:
          "Turns a public product page into a searchable table of products, brands and prices.",
        role: "Built",
        stack: "Effect, Firecrawl, AI",
      },
      {
        slug: "storefront-and-shop-admin",
        title: "Storefront and shop admin",
        summary:
          "An online shop for a small seller, with guest checkout, live order updates and an admin side, built in two weeks.",
        role: "Built",
        stack: "Next.js, Convex",
      },
      {
        slug: "invoice-export-for-e-invoicing",
        title: "Invoice export for e-invoicing",
        summary:
          "Prepared invoices for the accounting system ahead of Singapore's e-invoicing rules.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        slug: "hong-kong-launch-planning",
        title: "Hong Kong launch planning",
        summary:
          "Listed what had to change before one Singapore platform could serve a second market, from tax and currency to payments and delivery.",
        role: "Led the technical plan",
        stack: "Architecture, planning",
        result:
          "Mapped 10+ areas before the launch. SGD 5K+ in rework avoided, modeled.",
      },
      {
        slug: "real-time-apps-and-team-coaching",
        title: "Real-time apps and team coaching",
        summary:
          "Championed Convex for new live-updating products, with examples and coaching for a teammate.",
        role: "Championed",
        stack: "Convex, Next.js, TypeScript",
        result:
          "Became the base for 3 new products within 3 months. SGD 10K+ in engineering time, modeled.",
      },
    ],
  },
  {
    era: "Software Engineer at Farmio",
    period: "2023 - 2024",
    projects: [
      {
        slug: "company-website-and-enquiry-form",
        title: "Company website and enquiry form",
        summary:
          "A multilingual public website with protected enquiry forms that send each lead to the right people.",
        role: "Built, with copy and design from colleagues",
        stack: "Next.js, Tailwind CSS, AWS Lambda",
        result: "Live at farmio.io.",
      },
      {
        slug: "supplier-api-prototype",
        title: "Supplier API prototype",
        summary:
          "A three-day first draft of the backend for suppliers, products, orders and invoices, which showed us what the real system needed.",
        role: "Built",
        stack: "NestJS, Prisma",
      },
      {
        slug: "subscription-plans-and-billing",
        title: "Subscription plans and billing",
        summary:
          "Plans, customer limits and scheduled invoices, built to support charging suppliers for the platform.",
        role: "Built",
        stack: "Next.js, Node.js, PostgreSQL",
      },
      {
        slug: "customer-ordering-app",
        title: "Customer ordering app",
        summary:
          "An iOS and Android app where restaurants could browse products, place an order and repeat an old one.",
        role: "Co-built, largest contributor",
        stack: "React Native, Expo, React Query",
      },
      {
        slug: "bulk-order-review-and-checkout",
        title: "Bulk order review and new checkout",
        summary:
          "Let staff review, accept or cancel many orders in one table, and gave web and mobile the same checkout rules.",
        role: "Built",
        stack: "React, Node.js, PostgreSQL",
      },
      {
        slug: "tax-and-service-charges",
        title: "Tax and service charges in every channel",
        summary:
          "One calculation shared by checkout, order edits, invoices, mobile and AI orders, so that totals agree everywhere.",
        role: "Built",
        stack: "TypeScript, Node.js",
      },
      {
        slug: "code-quality-and-build-speed",
        title: "Code quality and build speed",
        summary:
          "Stricter types, automated checks, tests and build caching, introduced in small steps so the team could keep shipping.",
        role: "Led",
        stack: "TypeScript, Nx, GitHub Actions",
      },
      {
        slug: "closing-an-access-flaw",
        title: "Closing an access flaw",
        summary:
          "Found and reproduced a flaw that let supplier logins reach admin areas, then reviewed the fix a colleague wrote.",
        role: "Found and reviewed",
        stack: "Node.js, access control",
        result:
          "Closed across 3 portals and 4 sensitive areas. SGD 4K+ at bug-bounty value, modeled.",
      },
      {
        slug: "staff-roles-and-driver-view",
        title: "Staff roles and the first driver view",
        summary:
          "Gave each person the part of the portal they need, with drivers landing directly on the day's deliveries.",
        role: "Built",
        stack: "Next.js, Node.js",
      },
      {
        slug: "invoice-bundles-and-delivery-sheets",
        title: "Invoice bundles and delivery sheets",
        summary:
          "Replaced one-by-one downloads with combined invoice files and printable delivery schedules.",
        role: "Built",
        stack: "React, Node.js, PDF generation",
      },
    ],
  },
  {
    era: "Full-Stack Engineer at BINUS University",
    period: "2021 - 2023",
    projects: [
      {
        slug: "bee-chase",
        title: "Bee-chase",
        summary:
          "Treasure hunt platform for student orientation, with QR codes and location check-ins.",
      },
      {
        title: "Tourist Destination Ticket War",
        cover: "/work/tourist-destination-ticket-war/cover.webp",
        coverAlt:
          "Illustration of a vote on three holiday destinations, with a ticket confirming one counted vote.",
        summary:
          "Internal app where employees raced to pick their company holiday destination. Built to carry 100 people at once and count every vote exactly once.",
        stack: "React, TypeScript, Laravel, database locking",
      },
      {
        title: "Messier",
        cover: "/work/messier/cover.webp",
        coverAlt:
          "Illustration of a lab teaching dashboard with a class schedule, assistant tasks and student results.",
        summary:
          "The platform behind BINUS lab classes. Maintained and optimized it, and added features for teaching assistant tasks, schedules, KPIs, student results and course information.",
        stack: "C#, .NET, SQL Server",
      },
    ],
  },
  {
    era: "Junior Laboratory Assistant at BINUS University",
    period: "2020 - 2021",
    projects: [
      {
        title: "Steam clone",
        cover: "/work/steam-clone/cover.webp",
        coverAlt:
          "Illustration of a game store with a featured game, a grid of games and a cart.",
        summary:
          "A web app modelled on Steam, with an Angular front end, a Go back end and automated builds.",
        stack: "Angular, Go, CI/CD",
      },
      {
        title: "Reddit clone for Android",
        cover: "/work/reddit-clone-for-android/cover.webp",
        coverAlt:
          "Illustration of a phone app with voted threads beside a comment thread.",
        summary:
          "A mobile app with profiles, threads, votes and comments, backed by Firebase.",
        stack: "Kotlin, Android Studio, Firebase",
      },
      {
        title: "Banking desktop app",
        cover: "/work/banking-desktop-app/cover.webp",
        coverAlt:
          "Illustration of a ledger window, a queue ticket and a transfer form.",
        summary:
          "Queue tickets, money transfers and ledger accounting, designed in UML first.",
        stack: "C#, .NET, UML",
      },
      {
        title: "Souls-like tower defense",
        cover: "/work/souls-like-tower-defense/cover.webp",
        coverAlt:
          "Illustration of a 3D game scene with towers, enemies on a path and a boss health bar.",
        summary: "A 3D game that mixes tower defense with souls-like combat.",
        stack: "Unity, C#",
      },
    ],
  },
];
