export interface ToolModule {
  id: "predd3d" | "scrapers" | "downloaders";
  name: string;
  category: "Flutter" | "Scraping" | "Downloads";
  status: string;
  summary: string;
  installCmd: string;
  snippet: string;
  repoUrl: string;
  specs: string[];
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
  command: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_LINKS = {
  githubOrg: "https://github.com/predddev",
  predd3dRepo: "https://github.com/predddev/preddd3d",
  predd3dPub: "https://pub.dev/packages/predd3d",
  predd3dPage: "/predd3d",
  githubIssues: "https://github.com/predddev/preddd3d/issues/new",
} as const;

export const PRIMARY_CTA_LABEL = "Explore tools on GitHub";

export const HERO_PROOF_LINE =
  "Open source Dart and Flutter · Zero native plugins · Founded 2026";

export const BENEFITS_LIST = [
  {
    lead: "Procedural 3D without heavy engines",
    detail:
      "Drive skeletal poses directly in pure Flutter using joint angles rather than bundling video files or external 3D runtimes.",
  },
  {
    lead: "Repeatable extraction pipelines",
    detail:
      "Define structured target schemas once so recurring data pulls stay predictable across layout shifts.",
  },
  {
    lead: "Resumable queue downloads",
    detail:
      "Pause, order, and recover large media or archive transfers cleanly whenever mobile or WiFi connections drop.",
  },
  {
    lead: "Full source ownership",
    detail:
      "Read every implementation line on GitHub, adapt behavior to your stack, and ship without hidden runtime fees.",
  },
] as const;

export const TOOL_MODULES: ToolModule[] = [
  {
    id: "predd3d",
    name: "predd3d",
    category: "Flutter",
    status: "v0.1.0 on GitHub",
    summary:
      "Procedural 3D human pose animation for Flutter. Pass joint angles such as elbow flexion, knee flexion, and finger curl into a pure Dart skeletal renderer.",
    installCmd: "flutter pub add predd3d",
    snippet: `final ctrl = HumanController();
await ctrl.animateTo(
  HumanPose(rightArm: ArmPose(elbowFlexion: 90)),
  duration: const Duration(milliseconds: 600),
);`,
    repoUrl: SITE_LINKS.predd3dRepo,
    specs: ["Pure Flutter", "Dart SDK 3.11+", "Zero native plugins"],
  },
  {
    id: "scrapers",
    name: "Structured scrapers",
    category: "Scraping",
    status: "Early access",
    summary:
      "Extract clean JSON and tabular datasets from target pages using reusable schemas built for scheduled repeat runs.",
    installCmd: "predd scrape https://example.com",
    snippet: `predd scrape https://example.com \\
  --schema products.json \\
  --output json`,
    repoUrl: SITE_LINKS.githubOrg,
    specs: ["Schema driven", "Repeat run ready", "Clean JSON output"],
  },
  {
    id: "downloaders",
    name: "Queue downloaders",
    category: "Downloads",
    status: "Active build",
    summary:
      "Fetch media assets and release bundles from a single link with automatic queue ordering and byte range resume.",
    installCmd: "predd get https://example.com/archive.zip",
    snippet: `predd get https://example.com/archive.zip \\
  --resume \\
  --queue priority`,
    repoUrl: SITE_LINKS.githubOrg,
    specs: ["Byte range resume", "Ordered queues", "Retry safe"],
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: "01",
    title: "Pick the focused module",
    description:
      "Choose the exact Flutter package or automation utility for your bottleneck without pulling in a bloated framework.",
    command: "git clone https://github.com/predddev/preddd3d.git",
  },
  {
    stepNumber: "02",
    title: "Drop it into your stack",
    description:
      "Add the dependency to pubspec.yaml or wire the CLI script directly into your build pipeline with zero native setup.",
    command: "flutter pub add predd3d",
  },
  {
    stepNumber: "03",
    title: "Ship with full source control",
    description:
      "Inspect the internals, extend keyframe curves or extraction rules, and track updates directly on GitHub.",
    command: "flutter test && flutter run",
  },
];

export const VERIFIED_SPECS = [
  {
    label: "Core package",
    value: "predd3d v0.1.0",
    note: "Verified in repository pubspec manifest",
  },
  {
    label: "Native plugin deps",
    value: "0 plugins",
    note: "Pure Dart and Flutter rendering pipeline",
  },
  {
    label: "Community stars",
    value: "{{gh_stars}}",
    note: "Placeholder ready for live GitHub metrics",
  },
  {
    label: "Package score",
    value: "{{pub_likes}}",
    note: "Placeholder ready for pub.dev metrics",
  },
] as const;

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    quote: "{{developer_quote_1}}",
    author: "{{developer_name_1}}",
    role: "{{developer_role_1}}",
    context: "Flutter engineering team feedback slot",
  },
  {
    quote: "{{developer_quote_2}}",
    author: "{{developer_name_2}}",
    role: "{{developer_role_2}}",
    context: "Automation and scraping feedback slot",
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does PREDDDEV build?",
    answer:
      "PREDDDEV builds open source developer utilities focused on Flutter packages, structured web scrapers, and resumable file downloaders.",
  },
  {
    question: "How does predd3d render 3D poses without external engines?",
    answer:
      "predd3d computes skeletal transforms directly in Dart from joint angle values such as shoulder flexion, elbow flexion, knee flexion, and finger curl, so you do not need video assets or native plugins.",
  },
  {
    question: "Are PREDDDEV tools free to use in commercial apps?",
    answer:
      "Yes. All published tools are open source on GitHub with inspectable source code, zero hidden telemetry, and no runtime subscription fees.",
  },
  {
    question: "Which platforms does predd3d support?",
    answer:
      "Because predd3d is written in pure Flutter and Dart with zero platform channels, it runs anywhere Flutter runs, including Android, iOS, web, macOS, Windows, and Linux.",
  },
  {
    question: "Are the scraper and downloader CLIs already released?",
    answer:
      "predd3d is published in the workspace repository at version 0.1.0, while the scraper and downloader modules are actively built and tracked under the PREDDDEV GitHub organization.",
  },
  {
    question: "How can I request a feature or report a bug?",
    answer:
      "You can open an issue directly on GitHub or prepare a prefilled request using the form at the bottom of this page.",
  },
  {
    question: "Do I need native Android or iOS configuration for predd3d?",
    answer:
      "No. Add the package dependency, import HumanModel and HumanController, and animate poses immediately with pure Flutter widgets.",
  },
];
