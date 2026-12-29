export type ProjectStatus =
  | "Production"
  | "In development"
  | "Internal"
  | "Completed";

export type Project = {
  slug: string;
  index: string;
  name: string;
  shortName: string;
  kicker: string;
  summary: string;
  role: string;
  stack: string[];
  status: ProjectStatus;
  year: string;
  featured: boolean;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  links?: { label: string; href: string }[];
  visual: "flagship" | "enterprise" | "split" | "compact" | "draft";
};

export const projects: Project[] = [
  {
    slug: "ask-me-anything",
    index: "01",
    name: "Ask me anything",
    shortName: "Ask me anything",
    kicker: "Voice-first AI assistant for field operations",
    summary:
      "A signed-in SalesGO user can speak or type a request, fill missing details in conversation, review the planned actions, and confirm before any business write.",
    role: "Designed and implemented the assistant experience, on-device intelligence path, native audio, and reliability rules inside the existing SalesGO app.",
    stack: [
      "Flutter",
      "Dart",
      "Native Android / iOS",
      "Qwen 2.5",
      "Whisper",
      "Kokoro",
    ],
    status: "Internal",
    year: "2026",
    featured: true,
    visual: "flagship",
  },
  {
    slug: "salesgo-3",
    index: "02",
    name: "SalesGO 3.0",
    shortName: "SalesGO 3.0",
    kicker: "Enterprise CRM for field teams",
    summary:
      "Production Flutter work on authentication, geofenced visits, voice notes, notifications, Digicard sharing, monitoring, and store releases.",
    role: "Flutter engineer on feature development, platform integration, security fixes, and release operations.",
    stack: ["Flutter", "Dart", "Firebase", "REST APIs", "Geofencing"],
    status: "Production",
    year: "2022 — Present",
    featured: true,
    visual: "enterprise",
    image: {
      src: "/images/salesgo-visits.jpg",
      alt: "SalesGO Visits home screen shown inside a phone frame, with sample meeting data.",
      caption:
        "Existing public portfolio screenshot of SalesGO Visits. Replace with a sanitized production capture if a newer screen is preferred.",
    },
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=in.nodetech.salesgo3",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/salesgo-visits/id1622332742",
      },
    ],
  },
  {
    slug: "salesgo-leads-visits",
    index: "03",
    name: "SalesGO Leads & Visits",
    shortName: "Leads & Visits",
    kicker: "Lead management and field visit workflows",
    summary:
      "Flutter product work covering lead pipelines, LinkedIn-connected flows, visit reporting, and shared mobile components used with backend and design teams.",
    role: "Implemented the Leads frontend and contributed visit-workflow features on the Visits application.",
    stack: ["Flutter", "REST APIs", "LinkedIn integration", "Push notifications"],
    status: "Production",
    year: "2022 — Present",
    featured: true,
    visual: "split",
    image: {
      src: "/images/salesgo-leads.jpg",
      alt: "SalesGO Leads home screen shown inside a phone frame, with sample lead counts.",
      caption:
        "Existing public portfolio screenshot of SalesGO Leads. Sample names are part of the current marketing frame.",
    },
    links: [
      {
        label: "Leads on Play Store",
        href: "https://play.google.com/store/apps/details?id=com.salesgo.salesgoleads30.salesgo_leads_30",
      },
      {
        label: "Leads on App Store",
        href: "https://apps.apple.com/in/app/salesgo-leads/id6744051351",
      },
    ],
  },
  {
    slug: "xtg-pay",
    index: "04",
    name: "XTG Pay",
    shortName: "XTG Pay",
    kicker: "Mobile application built from scratch",
    summary:
      "A payment-related mobile application with separate Store Owner and Customer login flows, authentication, and RabbitMQ-based push notification integration.",
    role: "Developed the application from scratch, including structure, authentication flows, and notification integration.",
    stack: ["Flutter", "Authentication", "RabbitMQ push notifications"],
    status: "Completed",
    year: "Earlier work",
    featured: true,
    visual: "compact",
  },
  {
    slug: "personal-finance",
    index: "05",
    name: "Personal finance",
    shortName: "Finance",
    kicker: "Personal project, currently in development",
    summary:
      "A private Flutter application for tracking spending. Only implemented behaviour will be listed as complete once it is verified; planned features stay marked as planned.",
    role: "Independent personal project.",
    stack: ["Flutter", "Personal project"],
    status: "In development",
    year: "In progress",
    featured: true,
    visual: "draft",
  },
  {
    slug: "salesgo-mis",
    index: "06",
    name: "SalesGO MIS & web",
    shortName: "MIS & web",
    kicker: "KPI dashboards, reports, and component-driven web UI",
    summary:
      "Flutter web work for operational dashboards, reports, and campaign information, later extended with a shared SalesGO component library.",
    role: "Flutter engineer on dashboard, reporting, and reusable interface work.",
    stack: ["Flutter Web", "REST APIs", "Riverpod", "Widgetbook components"],
    status: "Production",
    year: "2022 — Present",
    featured: false,
    visual: "compact",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: index > 0 ? projects[index - 1] : projects[projects.length - 1],
    next: index < projects.length - 1 ? projects[index + 1] : projects[0],
  };
}
