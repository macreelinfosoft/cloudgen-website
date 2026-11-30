import { DotGridPattern } from "@/components/VisualDecorations";

const workspaceApps = [
  {
    name: "Gmail",
    tagline: "Custom domain business email with 99.9% uptime & phishing defense.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path fill="#EA4335" d="M20 18h-2V9.25L12 13 6 9.25V18H4V6h1.2l6.8 4.25L18.8 6H20v12Z" />
        <path fill="#4285F4" d="M4 6h2v12H4z" />
        <path fill="#34A853" d="M18 6h2v12h-2z" />
      </svg>
    ),
  },
  {
    name: "Google Drive",
    tagline: "Centralized cloud storage with instant search and granular sharing.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path fill="#0066DA" d="M8.5 4h7l5.5 9.5h-7L8.5 4Z" />
        <path fill="#00AC47" d="M3 13.5 8.5 4l3.5 6-5.5 9.5L3 13.5Z" />
        <path fill="#EA4335" d="M12 13.5h9l-3.5 6h-11l5.5-6Z" />
      </svg>
    ),
  },
  {
    name: "Google Docs",
    tagline: "Real-time document collaboration, comments & version history.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#4285F4" />
        <path fill="#FFFFFF" d="M8 8h8v1.8H8zm0 3.5h8v1.8H8zm0 3.5h5.5v1.8H8z" />
      </svg>
    ),
  },
  {
    name: "Google Sheets",
    tagline: "Cloud spreadsheets with smart formulas, pivots & live dashboards.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#0F9D58" />
        <path
          fill="#FFFFFF"
          d="M7.5 8.5h9v7h-9v-7Zm1.5 1.5v1.75h2.25V10H9Zm3.75 0v1.75H15V10h-2.25ZM9 13.25V15h2.25v-1.75H9Zm3.75 0V15H15v-1.75h-2.25Z"
        />
      </svg>
    ),
  },
  {
    name: "Google Slides",
    tagline: "Co-authored pitch decks and presentations from any browser.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2.5" fill="#F4B400" />
        <rect x="7.5" y="8" width="9" height="8" rx="1" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "Google Meet",
    tagline: "HD video meetings, screen sharing & calendar-linked rooms.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <rect x="3" y="6" width="12" height="12" rx="2.5" fill="#00832D" />
        <path fill="#00AC47" d="M15 10.5 21 6.5v11l-6-4v-3Z" />
        <rect x="5.5" y="8.5" width="7" height="7" rx="1" fill="#FFFFFF" opacity="0.9" />
      </svg>
    ),
  },
  {
    name: "Google Calendar",
    tagline: "Shared team scheduling, room booking & automated reminders.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2.5" fill="#4285F4" />
        <rect x="6.5" y="7.5" width="11" height="10" rx="1" fill="#FFFFFF" />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fontSize="7"
          fontWeight="bold"
          fill="#4285F4"
        >
          31
        </text>
      </svg>
    ),
  },
  {
    name: "Chat & Admin",
    tagline: "Direct team messaging, 2-step verification & centralized MDM.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path
          fill="#00AC47"
          d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6a2 2 0 0 1 2-2Z"
        />
        <circle cx="9" cy="10.5" r="1.2" fill="#FFFFFF" />
        <circle cx="12" cy="10.5" r="1.2" fill="#FFFFFF" />
        <circle cx="15" cy="10.5" r="1.2" fill="#FFFFFF" />
      </svg>
    ),
  },
];

const deploymentHighlights = [
  "Zero-Downtime Email Migration",
  "SPF, DKIM & DMARC Security",
  "Flexible User Licensing",
  "Admin Console & DLP Setup",
];

/**
 * Dedicated Google Workspace showcase highlighting key apps and CloudGen deployment services.
 */
export function GoogleWorkspaceSection() {
  return (
    <section
      id="google-workspace"
      className="relative overflow-hidden border-t border-border bg-background py-20"
    >
      <DotGridPattern className="pointer-events-none absolute right-8 top-10 h-36 w-36 opacity-55" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1 text-xs font-semibold text-brand-700">
              <span className="inline-flex gap-0.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
                <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
                <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
                <span className="h-2 w-2 rounded-full bg-[#34A853]" />
              </span>
              Google Workspace Solutions
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Seamless Collaboration With Google Workspace
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              CloudGen handles Google Workspace licensing, domain migration, security policies, and
              team onboarding—giving your workforce fast, cloud-native tools from day one.
            </p>
          </div>

          <a
            href="#quote"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/25 transition-colors hover:bg-primary-hover"
          >
            Get Google Workspace Quote &rarr;
          </a>
        </div>

        {/* 8 Product Cards Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workspaceApps.map((app) => (
            <div
              key={app.name}
              className="group rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:bg-background hover:shadow-lg hover:shadow-brand-900/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background shadow-xs">
                {app.icon}
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">{app.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {app.tagline}
              </p>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
