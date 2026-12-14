interface Project {
  title: string;
  summary: string;
  role?: string;
  stack?: string;
  result?: string;
}

/** Projects without a case study, newest era first. */
export const moreProjects: {
  era: string;
  period: string;
  projects: Project[];
}[] = [
  {
    era: "Tech Lead at Farmio",
    period: "2025 - now",
    projects: [
      {
        title: "AI complaint handling",
        summary:
          "Taught the AI to look for an open case before creating a new one, so one problem stays in one place.",
        role: "Built, on earlier work shared with a colleague",
        stack: "TypeScript, AI SDK, PostgreSQL",
        result:
          "Repeat complaint records fell by about half. Later fixes helped too.",
      },
      {
        title: "Shipment arrival tracking",
        summary:
          "Added sea and air arrival dates to an outside client's workspace, showing the original date beside the latest one.",
        role: "Built, with a product colleague on the proposal",
        stack: "Next.js, Convex",
      },
      {
        title: "Assistant inside the page",
        summary:
          "Tested an assistant that could act on the screen a person already had open. I removed it after the experiment.",
        role: "Built",
        stack: "React, AI SDK, TypeScript",
      },
      {
        title: "Supplier operations agent",
        summary:
          "A portal assistant for routine orders, purchasing and payments that asked for confirmation before acting. Later replaced by Reflex.",
        role: "Built",
        stack: "TypeScript, React, AI agents",
      },
      {
        title: "Hong Kong market build",
        summary:
          "Adapted payments, invoices, addresses, currency, delivery days and documents for a second market.",
        role: "Led and built much of it, with requirements from the local team",
        stack: "Next.js, Node.js, PostgreSQL",
        result: "Live since December 2025.",
      },
      {
        title: "A portal in five languages",
        summary:
          "Made the portal available in English, Indonesian, Simplified and Traditional Chinese, and Japanese, with a check for missing text.",
        role: "Built",
        stack: "React, React Intl",
      },
      {
        title: "Location map for planning",
        summary:
          "A fast map of restaurants and market coverage, with filters for planning new areas.",
        role: "Built",
        stack: "MapLibre, deck.gl, Next.js",
      },
      {
        title: "Credit score and limit suggestions",
        summary:
          "Turned payment history into an explained grade and a suggested limit for a person to review.",
        role: "Built",
        stack: "React, Effect, PostgreSQL",
      },
      {
        title: "Profit by order",
        summary:
          "Traced each order back to what its stock cost and warned when that cost was incomplete. Also part of the operations portal story.",
        role: "Built, with finance and operations input",
        stack: "TypeScript, PostgreSQL",
        result:
          "Orders with complete product costs rose from under 1% to 60%+ for a month. Costs aren't audited.",
      },
      {
        title: "Expenses and approvals",
        summary:
          "Put claims, receipts, approvals, petty cash and recurring costs into one workflow.",
        role: "Built",
        stack: "React, Effect, PostgreSQL",
      },
      {
        title: "Exchanges, replacements and swaps",
        summary:
          "Let staff change the product supplied while keeping the customer's original order and price intact.",
        role: "Built",
        stack: "React, Node.js, PostgreSQL",
      },
      {
        title: "Customer groups and analytics",
        summary:
          "Helped teams sort customers into groups, compare them and see where information was missing.",
        role: "Built, with business teams classifying customers",
        stack: "React, Effect, PostgreSQL",
      },
      {
        title: "Market price dashboard",
        summary:
          "Put price history from public retail sources beside our own, so the business could discuss prices with context.",
        role: "Led and built",
        stack: "Metabase, SQL",
      },
      {
        title: "Transport trips and freight costs",
        summary:
          "Traced a shared truckload and its cost across purchases, stock transfers and customer orders.",
        role: "Built",
        stack: "React, Effect, PostgreSQL",
      },
      {
        title: "From sales lead to customer",
        summary:
          "Carried a won lead into a customer account without retyping it, and stopped the same event from creating two.",
        role: "Co-built. A colleague built the lead portal, and I built the handover",
        stack: "TypeScript, PostgreSQL",
      },
      {
        title: "Account ownership and commission history",
        summary:
          "Kept the history when a customer moves between salespeople, including why it moved and who started the relationship.",
        role: "Built on a colleague's earlier module",
        stack: "React, PostgreSQL",
      },
      {
        title: "Shared document design",
        summary:
          "One system for invoices, statements, purchase orders and route sheets, with full support for Chinese text.",
        role: "Built",
        stack: "HTML, Tailwind CSS, PDF generation",
      },
      {
        title: "Dashboards and a reporting database",
        summary:
          "Moved business reports to a separate database, so that heavy reports no longer compete with daily work.",
        role: "Led",
        stack: "Metabase, AWS, Amazon Redshift",
      },
      {
        title: "Safe product demo",
        summary:
          "A separate copy of the portal filled with invented data, so people can explore it without touching a real business.",
        role: "Built",
        stack: "AWS, Next.js, PostgreSQL",
      },
      {
        title: "Backend rebuild",
        summary:
          "Replaced older services step by step with typed interfaces and background jobs that can recover after a restart.",
        role: "Led and built",
        stack: "Effect, Drizzle, PostgreSQL, Bun",
        result:
          "Retired the separate queue servers, along with three older portals.",
      },
      {
        title: "AI quality and cost testing",
        summary:
          "Ran the same saved tasks on different models to compare answers, reliability and cost before changing anything.",
        role: "Led",
        stack: "TypeScript, AI evaluation, prompt caching",
      },
      {
        title: "Monitoring AI assistants",
        summary:
          "Checks whether each assistant's scheduled work really finished, since one can look online while its jobs fail.",
        role: "Led",
        stack: "OpenClaw, AWS, OpenTofu",
      },
      {
        title: "AI-assisted engineering",
        summary:
          "Shared instructions, specialist guides, reviews and proof checks that help coding agents avoid repeating mistakes.",
        role: "Led",
        stack: "Claude Code, Codex, GitHub",
      },
      {
        title: "Open-source fixes",
        summary:
          "Fixed problems at the source in the tools I rely on, including OpenClaw, Effect, T3 Code, PostHog and deck.gl.",
        role: "Individual contributor",
        stack: "TypeScript, open source",
        result:
          "90+ contributions across 20+ projects, counting fixes, reports and tests. See my GitHub profile.",
      },
    ],
  },
  {
    era: "Senior Software Engineer at Farmio",
    period: "2024 - 2025",
    projects: [
      {
        title: "Payment terms and statements of account",
        summary:
          "Moved credit terms, balances and monthly customer statements out of spreadsheets and into the portal.",
        role: "Built, with contributions from the CTO",
        stack: "Next.js, PostgreSQL, React PDF",
      },
      {
        title: "Credit notes from issue to use",
        summary:
          "Tracked refunds and goodwill credit from the moment they are issued until they are used on an invoice.",
        role: "Built",
        stack: "Next.js, Prisma, PostgreSQL",
      },
      {
        title: "Payment reversals and customer notices",
        summary:
          "Let finance undo a payment mistake with balances restored, and told customers when their payment had arrived.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        title: "WhatsApp connection rebuild",
        summary:
          "Moved WhatsApp ordering off fragile browser automation, then simplified the AI layer behind it.",
        role: "Built, with colleagues contributing to the AI move",
        stack: "Node.js, AI SDK, PostgreSQL",
        result: "Removed 2,500+ lines of code.",
      },
      {
        title: "Order scheduling and reminders",
        summary:
          "Confirmed routine orders each night and reminded customers before the cut-off time.",
        role: "Built the scheduler and reminders, alongside a colleague's standing-order feature",
        stack: "Node.js, job queues",
      },
      {
        title: "Inventory, first version",
        summary:
          "Brought purchases, sales, spoiled stock and unit conversions into one place.",
        role: "Built the first version, later co-built",
        stack: "Next.js, PostgreSQL, OpenAI",
      },
      {
        title: "Multiple warehouses",
        summary:
          "Connected stock, purchases and delivery routes to the right warehouse, with combined or per-site views.",
        role: "Built",
        stack: "Next.js, PostgreSQL",
      },
      {
        title: "Complaints linked to credits",
        summary:
          "Joined a customer complaint, its photos, the order and the resulting credit in a single record.",
        role: "Built the first version, later co-built",
        stack: "Next.js, PostgreSQL",
      },
      {
        title: "Changes requested at the door",
        summary:
          "Let drivers request a quantity change during delivery, with office approval before the order and invoice are updated.",
        role: "Built",
        stack: "React, Node.js, PostgreSQL",
      },
      {
        title: "Credit limits",
        summary:
          "Checked limits every day and warned staff before a new order took a customer over theirs.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        title: "Purchase orders, first version",
        summary:
          "Brought buying into the portal with purchase order records, pages and exports.",
        role: "Co-built, with a colleague writing most of it",
        stack: "Next.js, PostgreSQL",
      },
      {
        title: "Automatic customer statements",
        summary:
          "Prepared and sent statements on schedule, based on each customer's payment terms and time zone.",
        role: "Built",
        stack: "Node.js, email, WhatsApp",
      },
      {
        title: "Customer broadcasts",
        summary:
          "Sent service notices to a chosen group of customers and tracked delivery. Later removed as needs changed.",
        role: "Built, with contributions from the CTO",
        stack: "Next.js, Node.js, SMS",
      },
      {
        title: "One platform for many suppliers",
        summary:
          "Moved settings, message routing and time zones out of shared assumptions so that each supplier has its own.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        title: "Login and access control",
        summary:
          "Added passwords alongside SMS codes and made access end immediately when a staff account is disabled.",
        role: "Built",
        stack: "Node.js, Next.js",
      },
      {
        title: "Customer app rewrite",
        summary:
          "Rebuilt the ordering app with a simpler structure, smoother screens, notifications and crash reporting.",
        role: "Co-built equally with a colleague",
        stack: "React Native, Expo Router",
      },
      {
        title: "Customer portfolio view",
        summary:
          "Gave sales a view of which customers were growing or slowing down, along with an early demand forecast experiment.",
        role: "Built",
        stack: "React, PostgreSQL",
      },
      {
        title: "Usage and error monitoring",
        summary:
          "Connected product usage, errors and AI activity, so the team could find failures without waiting for a complaint.",
        role: "Led",
        stack: "PostHog",
      },
      {
        title: "Framework and build upgrades",
        summary:
          "Upgraded the main frameworks and build tools one release at a time, alongside normal product work.",
        role: "Led",
        stack: "Bun, Nx, Prisma, Express, Tailwind CSS",
      },
      {
        title: "AI back office pilot",
        summary:
          "Tested whether a supplier could manage invoices, stock and deliveries through one chat window.",
        role: "Built",
        stack: "T3 Stack, AI SDK, Prisma, n8n",
      },
      {
        title: "Web page to price table",
        summary:
          "A small experiment that turns a public product page into structured rows of products and prices.",
        role: "Built",
        stack: "Effect, Firecrawl, AI",
      },
      {
        title: "Storefront and shop admin",
        summary:
          "An experiment that gives a small seller an online shop, guest checkout, stock and live order updates.",
        role: "Built",
        stack: "Next.js, Convex",
      },
      {
        title: "Invoice export for e-invoicing",
        summary:
          "Prepared invoices for the accounting system ahead of Singapore's e-invoicing rules.",
        role: "Built",
        stack: "Node.js, PostgreSQL",
      },
      {
        title: "Hong Kong launch planning",
        summary:
          "Listed what had to change before one Singapore platform could serve a second market, from tax and currency to payments and delivery.",
        role: "Led the technical plan",
        stack: "Architecture, planning",
        result: "Mapped 10+ areas before the launch.",
      },
      {
        title: "Real-time apps and team coaching",
        summary:
          "Championed Convex for new live-updating products, with examples and coaching for a teammate.",
        role: "Championed",
        stack: "Convex, Next.js, TypeScript",
        result: "Became the base for 3 new products within 3 months.",
      },
    ],
  },
  {
    era: "Software Engineer at Farmio",
    period: "2023 - 2024",
    projects: [
      {
        title: "Company website and enquiry form",
        summary:
          "A multilingual public website with protected enquiry forms that send each lead to the right people.",
        role: "Built, with copy and design from colleagues",
        stack: "Next.js, Tailwind CSS, AWS Lambda",
        result: "Live at farmio.io.",
      },
      {
        title: "Supplier API prototype",
        summary:
          "A three-day first draft of the backend for suppliers, products, orders and invoices, which showed us what the real system needed.",
        role: "Built",
        stack: "NestJS, Prisma",
      },
      {
        title: "Subscription plans and billing",
        summary:
          "Plans, customer limits and scheduled invoices, built to support charging suppliers for the platform.",
        role: "Built",
        stack: "Next.js, Node.js, PostgreSQL",
      },
      {
        title: "Customer ordering app",
        summary:
          "An iOS and Android app where restaurants could browse products, place an order and repeat an old one.",
        role: "Co-built, largest contributor",
        stack: "React Native, Expo, React Query",
      },
      {
        title: "Bulk order review and new checkout",
        summary:
          "Let staff review, accept or cancel many orders in one table, and gave web and mobile the same checkout rules.",
        role: "Built",
        stack: "React, Node.js, PostgreSQL",
      },
      {
        title: "Tax and service charges in every channel",
        summary:
          "One calculation shared by checkout, order edits, invoices, mobile and AI orders, so that totals agree everywhere.",
        role: "Built",
        stack: "TypeScript, Node.js",
      },
      {
        title: "Code quality and build speed",
        summary:
          "Stricter types, automated checks, tests and build caching, introduced in small steps so the team could keep shipping.",
        role: "Led",
        stack: "TypeScript, Nx, GitHub Actions",
      },
      {
        title: "Closing an access flaw",
        summary:
          "Found and reproduced a flaw that let supplier logins reach admin areas, then reviewed the fix a colleague wrote.",
        role: "Found and reviewed",
        stack: "Node.js, access control",
        result: "Helped close it across 3 portals and 4 sensitive areas.",
      },
      {
        title: "Staff roles and the first driver view",
        summary:
          "Gave drivers, sales and finance their own access, with drivers landing directly on the day's deliveries.",
        role: "Built",
        stack: "Next.js, Node.js",
      },
      {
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
        title: "Bee-chase",
        summary:
          "Treasure hunt platform for student orientation, with QR codes and location check-ins.",
      },
      {
        title: "Tourist Destination Ticket War",
        summary:
          "Internal app where employees competed for company holiday destinations.",
      },
      {
        title: "Messier",
        summary:
          "Scheduling, KPI and course management for laboratory activities.",
      },
    ],
  },
];
