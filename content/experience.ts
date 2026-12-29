export const experience = {
  company: "SalesGO CRM Technologies",
  role: "Flutter Developer",
  period: "November 2022 — Present",
  location: "Bangalore, India",
  summary:
    "I build and maintain enterprise Flutter applications used by field sales teams. The work covers product features, API integration, native platform behaviour, security fixes, and store releases.",
  points: [
    "Implemented and extended SalesGO 3.0 / Visits workflows, including two-factor authentication, geofencing, voice-to-text, push notifications, and Digicard sharing.",
    "Built the Flutter frontend for SalesGO Leads, including LinkedIn integration, dynamic fields, reusable components, and REST API flows.",
    "Developed the Ask me anything voice-first assistant inside the existing SalesGO mobile application.",
    "Worked on the MIS dashboard for KPI tracking, reports, and campaign information.",
    "Addressed VAPT findings and security hardening across mobile and web applications.",
    "Integrated Firebase Crashlytics and Analytics, and managed Play Console and App Store Connect releases across internal, beta, and production tracks.",
    "Collaborated with frontend, backend, UI/UX, and QA teams from implementation through testing and publication.",
  ],
  earlier: {
    company: "Brototype",
    role: "Flutter Developer",
    period: "2022",
    location: "Calicut, India",
    summary:
      "Completed reviewed Flutter projects in a structured self-learning and mentoring programme, with an emphasis on Provider, Firebase, and clean implementation habits.",
  },
  education: {
    degree: "B.Com in Computer Application",
    school: "University of Calicut",
    period: "2017 — 2020",
  },
  hackathon: {
    title: "Three-day product delivery",
    body: "I coordinated a three-day hackathon covering the MIS Dashboard, SalesGO Leads, and SalesGO Bandhan Visits 3.0. I split work across frontend, backend, and UI/UX contributors, tracked delivery, and helped take the applications through QA and publication. This was a team delivery, not a solo build.",
  },
} as const;

export const expertise = [
  {
    title: "Mobile engineering",
    items: ["Flutter", "Dart", "Android", "iOS", "Native platform channels"],
  },
  {
    title: "Application architecture",
    items: [
      "MVVM",
      "Modular feature structure",
      "State management",
      "Reusable components",
      "Application lifecycle",
    ],
  },
  {
    title: "AI and voice",
    items: [
      "On-device model integration",
      "Qwen 2.5",
      "Whisper",
      "Kokoro",
      "Speech recognition",
      "Text-to-speech",
      "Structured request processing",
    ],
  },
  {
    title: "Backend and integration",
    items: [
      "REST APIs",
      "Dio",
      "Firebase Authentication",
      "Firestore",
      "Cloud Functions",
      "Firebase Messaging",
    ],
  },
  {
    title: "Reliability and security",
    items: [
      "Crashlytics",
      "Analytics",
      "VAPT remediation",
      "Request validation",
      "Error handling",
      "Secure client development",
    ],
  },
  {
    title: "Delivery",
    items: [
      "Git",
      "GitHub",
      "CI/CD",
      "Play Console",
      "App Store Connect",
      "Release workflows",
    ],
  },
] as const;
