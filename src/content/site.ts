export const site = {
  brand: {
    name: "desk",
    legalName: "Desk",
    tagline: "The open-source helpdesk and team inbox",
    aiName: "Aria",
    demoWorkspace: "Acme",
    email: "hello@desk.example",
    githubUrl: "https://github.com",
    discordUrl: "https://discord.com",
    githubStars: "1.2k",
    license: "Apache-2.0",
  },
  nav: {
    product: [
      {
        title: "Shared inbox",
        description: "Every mailbox and channel in one queue.",
        href: "#product",
      },
      {
        title: "Live chat",
        description: "A light widget that speaks 15 languages.",
        href: "#product",
      },
      {
        title: "Collab",
        description: "Your own mail accounts, private or shared.",
        href: "#collab",
      },
      {
        title: "AI",
        description: "Drafts, summaries, triage and translation.",
        href: "#ai",
      },
      {
        title: "Knowledge base",
        description: "A help center customers search themselves.",
        href: "#product",
      },
      {
        title: "Automations and SLAs",
        description: "Rules and targets that run on arrival.",
        href: "#product",
      },
      {
        title: "Reports and CSAT",
        description: "Medians, breaches and satisfaction.",
        href: "#product",
      },
      {
        title: "Realtime",
        description: "Presence, typing and live updates.",
        href: "#product",
      },
      {
        title: "API and webhooks",
        description: "The same REST API the app uses.",
        href: "#open",
      },
      {
        title: "Security",
        description: "CASA Tier 1 controls, written down.",
        href: "#open",
      },
    ],
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "Download", href: "#devices" },
      { label: "Documentation", href: "#open" },
      { label: "Blog", href: "#faq" },
    ],
    login: { label: "Log in", href: "#cta" },
    cta: { label: "Start free", href: "#cta" },
  },
  hero: {
    badge: "Apache-2.0 · Cloud or your own servers",
    headline: "Every conversation, shared with your team.",
    subhead:
      "Support email, live chat, your help center and your team's own mail accounts, in one inbox. Assign any conversation, talk it through together, and let Aria draft the reply in any language.",
    primaryCta: { label: "Start free", href: "#cta" },
    installCommand: "curl -fsSL https://desk.example/install.sh | sh",
    footnote: "Free for one mailbox · Self-hosted is free and unlimited",
  },
  channels: [
    "Aria",
    "MCP tools",
    "REST API",
    "Webhooks",
    "Desktop",
    "iPhone",
    "Google Workspace",
    "Microsoft 365",
    "SMTP",
    "Forwarding",
    "Live chat",
    "Help center",
    "15 languages",
    "SLAs",
    "Reports",
  ],
  product: {
    eyebrow: "Product",
    headline: "Everything support does, in one calm place.",
    subhead:
      "Email, chat and your help center become one queue of tickets, with the people, rules and targets that keep it moving. Nothing to stitch together.",
    cta: { label: "See every feature", href: "#product" },
    features: [
      {
        title: "Live chat that knows when to step aside",
        body: "A light widget for your site in 15 languages. Aria answers from your articles, and the moment someone asks for a person, your team is there.",
        href: "#ai",
        mock: "chat" as const,
      },
      {
        title: "Aria, the teammate who never sleeps",
        body: "One AI that answers, drafts, translates, triages and works in your tools. Anything it does is marked as Aria, and nothing risky runs without a yes.",
        href: "#ai",
        mock: "ai" as const,
      },
      {
        title: "Live for the whole team",
        body: "See who is looking and who is replying. Every change lands on every screen at once, so nobody answers twice.",
        href: "#product",
        mock: "presence" as const,
      },
      {
        title: "Every mailbox, one queue",
        body: "Forward mail from Google, Microsoft 365 or any provider, and add live chat. Replies leave from your own address.",
        href: "#collab",
        mock: "queue" as const,
      },
      {
        title: "A help center that answers first",
        body: "Publish articles once. Customers search them by meaning, and Aria answers from them.",
        href: "#ai",
        mock: "help" as const,
        image: "/hero/meadow.jpg",
      },
      {
        title: "Targets that warn before they break",
        body: "First reply and resolution targets per priority, counting down on every ticket, with business hours.",
        href: "#product",
        mock: "sla" as const,
        image: "/hero/still-lake.jpg",
      },
      {
        title: "Rules that run the moment mail lands",
        body: "Route, tag and prioritise on arrival, so the right person sees the right ticket first.",
        href: "#product",
        mock: "rules" as const,
        image: "/hero/linen-clay.jpg",
      },
    ],
  },
  ai: {
    eyebrow: "Aria",
    headline: "Meet Aria.",
    subhead:
      "It answers chats from your articles, drafts replies your team edits, works in the tools you connect and hands off the moment a person is needed. Everything it does is marked as Aria.",
    tabs: [
      {
        id: "chat",
        title: "Answers chats in any language",
        body: "From your published articles only, in the language the customer writes, with the source one tap away.",
      },
      {
        id: "draft",
        title: "Drafts replies in your voice",
        body: "From the thread, your saved replies and your articles. You edit, shorten or send.",
      },
      {
        id: "tools",
        title: "Works in your connected tools",
        body: "Looks up orders and accounts over MCP, and asks before anything that changes them.",
      },
      {
        id: "handoff",
        title: "Hands off with the whole story",
        body: "When a person is needed, the ticket arrives summarised, tagged and with the next step.",
      },
    ],
    footnote:
      "On Cloud you pay for AI usage in dollars; self-hosted runs on your own key or a local model. Never used to train models.",
  },
  collab: {
    eyebrow: "Collab",
    headline: "Your own mail, with your team.",
    subhead:
      "Connect your Google, Microsoft or IMAP account and work it in desk like a mail app, every folder and label, synced both ways. Keep it private, or share the account, or just one conversation, with the people you choose.",
    features: [
      {
        title: "Private or shared",
        body: "A private account is seen by the person who connected it alone, admins included. A shared one by the workspace, or the teams and people you choose.",
      },
      {
        title: "One conversation at a time",
        body: "Share a single email with a teammate, assign it and talk it through in comments, without opening the rest of the account.",
      },
      {
        title: "Tickets from your own address",
        body: "Answer a ticket from your own address when the customer knows you. Their answers come back to the ticket, and Collab mail never becomes tickets.",
      },
    ],
    footnote:
      "On the Collab plan on Cloud, and included when you self-host. Collab mail is never sent to AI providers.",
  },
  devices: {
    eyebrow: "Apps",
    headline: "On your desk and in your pocket.",
    subhead:
      "A desktop app for Mac, Windows and Linux, and an iPhone app with push. Same inbox, same live updates, signed in to every workspace you work in.",
    items: [
      {
        title: "Desktop",
        body: "A calm window of its own, with native notifications, a dock badge and every account a shortcut away.",
      },
      {
        title: "iPhone",
        body: "Push for new chats, replies and mentions, and the whole queue when you are away from your desk.",
      },
      {
        title: "Keyboard first",
        body: "Jump, assign, snooze and reply without the mouse. Press ? anywhere to see every shortcut.",
      },
    ],
  },
  open: {
    eyebrow: "Open source",
    headline: "Yours to read, run and change.",
    subhead:
      "desk Cloud runs the code in the repository. Run the same thing on your own server with one command, and build on the API the app itself uses.",
    install: {
      title: "Self-hosted in one command",
      body: "One Go binary, the realtime gateway and Postgres behind Caddy, with HTTPS handled for you. No Redis, no Kafka.",
      command: "curl -fsSL https://desk.example/install.sh | sh",
      lines: [
        { kind: "info" as const, text: "Finding the newest release" },
        { kind: "ok" as const, text: "Release files verified against SHA256SUMS" },
        { kind: "ok" as const, text: "Wrote .env, docker-compose.yml and Caddyfile" },
        { kind: "info" as const, text: "Pulling images" },
        { kind: "ok" as const, text: "Containers started, migrations applied" },
        { kind: "ok" as const, text: "desk is up" },
      ],
      done: "Open https://desk.example.com",
    },
    api: {
      title: "Built on the API you get",
      body: "Scoped keys, idempotent creates, signed webhooks and a realtime socket with replay. An OpenAPI 3.1 spec, generated from the server.",
      tabs: [
        {
          id: "create",
          label: "Create a ticket",
          language: "bash",
          code: `curl https://api.desk.example/v1/tickets \\
  -H "Authorization: Bearer dk_live_..." \\
  -H "Idempotency-Key: 6f1c2b7e-0d4a-4f8e-9b1a-2c3d4e5f6a7b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "subject": "Order 4521 arrived damaged",
    "contact": { "email": "sam@example.com", "name": "Sam Lee" },
    "channel": "api",
    "body_html": "<p>The box was crushed in transit.</p>",
    "priority": "high",
    "tags": ["shipping"]
  }'`,
        },
        {
          id: "webhook",
          label: "Webhook",
          language: "http",
          code: `POST /hooks/desk HTTP/1.1
Content-Type: application/json
DK-Event-Type: ticket.created
DK-Event-Id: 0192f0c4-7b1e-7c2a-9f1e-3b5d2a8c4e10
DK-Signature: t=1760173200,v1=9c1e5f...

{
  "id": "0192f0c4-7b1e-7c2a-9f1e-3b5d2a8c4e10",
  "seq": 1042,
  "workspace_id": "6a0e...",
  "type": "ticket.created",
  "visibility": "agents",
  "data": { "ticket": { "number": 1042, "status": "open", "priority": "high" } },
  "occurred_at": "2026-10-11T09:00:00Z"
}`,
        },
        {
          id: "realtime",
          label: "Realtime",
          language: "ts",
          code: `import { Socket } from 'phoenix';

const { token, url } = await desk.post('/v1/realtime/token');

const socket = new Socket(url, { params: { token } });
socket.connect();

const channel = socket.channel(\`workspace:\${workspaceId}\`);
channel.on('event', async (event) => {
  if (event.seq !== lastSeq + 1) await replay(lastSeq);
  apply(event);
  lastSeq = event.seq;
});
channel.join();`,
        },
      ],
    },
    pillars: [
      {
        title: "Apache-2.0",
        body: "Read it, change it, run it anywhere.",
      },
      {
        title: "Same code",
        body: "Cloud and self-hosted are one codebase.",
      },
      {
        title: "Postgres only",
        body: "The one dependency. Your data stays in it.",
      },
      {
        title: "One command",
        body: "Upgrades are a pull and a restart.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    headline: "Free to start. Per user to grow.",
    subhead:
      "The whole helpdesk on every plan, Aria included. Plans differ in limits, and Collab adds your team’s own mail.",
    note: "Pro and Collab are billed per user who answers customers. Viewers are free.",
    plans: [
      {
        name: "Free",
        price: "$0",
        cadence: "forever",
        description:
          "For a founder or a one-person support desk. Free forever, for any organization.",
        cta: "Start for free",
        featured: false,
        features: [
          "1 mailbox",
          "1 team member",
          "$0.50 of AI usage per month",
          "Every helpdesk feature",
        ],
      },
      {
        name: "Pro",
        price: "$18",
        cadence: "per user / month",
        description:
          "For teams. Everything unlimited, billed for the people who answer customers.",
        cta: "Start for free",
        featured: true,
        badge: "Most teams",
        features: [
          "Unlimited mailboxes",
          "Unlimited team members",
          "$10 of AI usage per seat per month, pooled",
          "Every helpdesk feature",
        ],
      },
      {
        name: "Collab",
        price: "$38",
        cadence: "per user / month",
        description:
          "Pro, plus each person’s own mail in desk: private, or shared with the team.",
        cta: "Start for free",
        featured: false,
        features: [
          "Everything in Pro",
          "Your own Google, Microsoft or IMAP mail, synced both ways",
          "$20 of AI usage per seat per month, pooled",
          "25 GB of mail per seat, pooled",
        ],
      },
      {
        name: "Self-hosted",
        price: "$0",
        cadence: "free, unlimited",
        description:
          "Run it on your own servers, with your own AI key or a local model.",
        cta: "Install",
        featured: false,
        command: "curl -fsSL https://desk.example/install.sh | sh",
        features: [
          "Unlimited mailboxes",
          "Unlimited team members",
          "Unlimited AI with your own key",
          "Every feature, Collab included",
        ],
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Asked often.",
    subhead: "Something else? Write to us, a person answers.",
    items: [
      {
        q: "Is desk really open source?",
        a: "Yes. The code is Apache-2.0 licensed and developed in public. desk Cloud runs the same code that is in the repository; there is no closed edition with extra features.",
      },
      {
        q: "What is the difference between Cloud and self-hosted?",
        a: "Only who runs it. Cloud is free for one mailbox and one member, then billed per user. Self-hosted has every feature, Collab included, free and unlimited on your own servers, with your own AI key or a local model.",
      },
      {
        q: "Can my team bring their own mail accounts?",
        a: "Yes, with Collab. Each member connects their Google, Microsoft or IMAP account and reads and answers it in desk, synced both ways. An account stays private to the person who connected it, or is shared with the teams and people they choose.",
      },
      {
        q: "Which channels does it support?",
        a: "Email forwarded from any provider, with replies sent from your own address through Gmail, Microsoft 365 or your SMTP server, plus a live chat widget for your site and a public help center. Everything arrives as tickets in one shared inbox.",
      },
      {
        q: "Does the AI train on my customers’ messages?",
        a: "No. Customer content is sent to the AI provider only to run the feature you asked for, and it is never used to train models. Admins can turn AI off for the whole workspace.",
      },
      {
        q: "Can my customers write in their own language?",
        a: "Yes. The widget and help center come in 15 languages, and messages and drafts translate both ways, so agents read and reply in their language while customers get theirs.",
      },
      {
        q: "Can I move my data out?",
        a: "Yes. Everything is available through the REST API, and self-hosted data sits in Postgres in a schema you can read. You can move from Cloud to your own servers on the same code.",
      },
    ],
  },
  cta: {
    headline: "Give every customer a calm, good answer.",
    subhead:
      "Start on the cloud in a minute, or self-host it tonight. It is the same code either way.",
    primary: { label: "Start free", href: "#" },
    installCommand: "curl -fsSL https://desk.example/install.sh | sh",
  },
  footer: {
    blurb:
      "The open-source helpdesk. Run it on our cloud or on your own servers. Same code either way.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Shared inbox", href: "#product" },
          { label: "Live chat", href: "#product" },
          { label: "Collab", href: "#collab" },
          { label: "AI", href: "#ai" },
          { label: "Knowledge base", href: "#product" },
          { label: "Automations and SLAs", href: "#product" },
          { label: "Reports", href: "#product" },
          { label: "API and webhooks", href: "#open" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Pricing", href: "#pricing" },
          { label: "Download", href: "#devices" },
          { label: "Self-hosting", href: "#open" },
          { label: "Why open source", href: "#open" },
          { label: "GitHub", href: "https://github.com" },
          { label: "Discord", href: "https://discord.com" },
          { label: "Contributing", href: "https://github.com" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Documentation", href: "#open" },
          { label: "API overview", href: "#open" },
          { label: "API reference", href: "#open" },
          { label: "Webhooks", href: "#open" },
          { label: "Realtime", href: "#open" },
          { label: "Blog", href: "#faq" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Security", href: "#open" },
          { label: "Contact", href: "mailto:hello@desk.example" },
          { label: "Privacy", href: "#" },
          { label: "Terms", href: "#" },
        ],
      },
    ],
  },
} as const;

export type Site = typeof site;
