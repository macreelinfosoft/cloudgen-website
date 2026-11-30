import {
  CloudTopologyGraphic,
  HalftoneWaveGraphic,
} from "@/components/VisualDecorations";

const microsoftProducts = [
  {
    name: "Microsoft 365",
    badge: "Modern Work",
    description:
      "Word, Excel, PowerPoint, Outlook & Exchange Online with full enterprise licensing and migration.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path fill="#D83B01" d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
        <path fill="#FFFFFF" d="M12 7.2 7.5 9.8v4.4L12 16.8l4.5-2.6V9.8L12 7.2Z" opacity="0.9" />
      </svg>
    ),
  },
  {
    name: "Microsoft Azure",
    badge: "Cloud Infrastructure",
    description:
      "Public, private & hybrid cloud hosting for Tally on Azure, SAP on Azure, Dynamics NAV & ASR.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path fill="#0078D4" d="M13.2 4 6.5 19h4.3l2.2-5.2L16.8 19H21L13.2 4Z" />
        <path fill="#50E6FF" d="M10.4 4 3 17.5h4.2L12.6 7 10.4 4Z" />
      </svg>
    ),
  },
  {
    name: "Windows & WVD",
    badge: "Endpoints & VDI",
    description:
      "Windows 11 Pro licensing and Windows Virtual Desktop (WVD) for secure remote access from any device.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path fill="#00A4EF" d="M3 4.5 11.2 3.3v8H3V4.5Zm9.3-1.4L21 2v9.3h-8.7V3.1ZM3 12.6h8.2v8.1L3 19.5v-6.9Zm9.3 0H21V22l-8.7-1.2v-8.2Z" />
      </svg>
    ),
  },
  {
    name: "Microsoft Teams",
    badge: "Communication",
    description:
      "Unified chat, HD video conferencing, voice calling, and external guest collaboration.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <circle cx="15.5" cy="7.5" r="2.5" fill="#7B83EB" />
        <rect x="4" y="8" width="11" height="11" rx="2" fill="#5059C9" />
        <path fill="#FFFFFF" d="M7.5 11h4.5v1.3h-1.6V16H9.1v-3.7H7.5V11Z" />
      </svg>
    ),
  },
  {
    name: "SharePoint",
    badge: "Intranet & Docs",
    description:
      "Structured company intranets, role-based document libraries, and automated approval workflows.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <circle cx="10" cy="10" r="6" fill="#036C70" />
        <circle cx="15.5" cy="13.5" r="4.5" fill="#1A9BA1" />
        <circle cx="11" cy="17.5" r="3" fill="#37C6D0" />
      </svg>
    ),
  },
  {
    name: "OneDrive",
    badge: "Cloud Storage",
    description:
      "Encrypted personal & shared cloud storage replacing legacy NAS and local file servers.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path
          fill="#0078D4"
          d="M15.5 18H7a4.5 4.5 0 0 1-.6-8.96A5.5 5.5 0 0 1 17 10a4 4 0 0 1-1.5 8Z"
        />
        <path
          fill="#28A8EA"
          d="M17 18H9.5a3.5 3.5 0 0 1 0-7h.4A4.5 4.5 0 0 1 18 12.5a3 3 0 0 1-1 5.5Z"
        />
      </svg>
    ),
  },
  {
    name: "Defender & EMS",
    badge: "Security",
    description:
      "Multi-Factor Authentication (MFA), Data Loss Prevention (DLP), ATP & Intune MDM/MAM.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path
          fill="#0078D4"
          d="M12 3 4 6.5v5.8c0 4.8 3.4 9.1 8 10.7 4.6-1.6 8-5.9 8-10.7V6.5L12 3Z"
        />
        <path fill="#FFFFFF" d="m10.8 14.8-2.6-2.6 1.2-1.2 1.4 1.4 3.8-3.8 1.2 1.2-5 5Z" />
      </svg>
    ),
  },
  {
    name: "Project, Forms & ERP",
    badge: "Workflows",
    description:
      "Project Online, Microsoft Forms, Stream, and Dynamics NAV / Business Central integration.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2.5" fill="#217346" />
        <path fill="#FFFFFF" d="M7.5 8h4v8h-4V8Zm5.5 0h3.5v3.5H13V8Zm0 5h3.5v3H13v-3Z" />
      </svg>
    ),
  },
];

/**
 * Detailed Microsoft Solutions Partner showcase highlighting Azure, M365, Windows, Teams,
 * SharePoint, OneDrive, and security offerings.
 */
export function MicrosoftEcosystemSection() {
  return (
    <section
      id="microsoft-solutions"
      className="relative overflow-hidden border-t border-border bg-surface py-20"
    >
      <HalftoneWaveGraphic className="pointer-events-none absolute -left-24 bottom-4 w-[500px] opacity-55" />
      <CloudTopologyGraphic className="pointer-events-none absolute -right-24 top-6 h-72 w-72 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-background px-3.5 py-1 text-xs font-semibold text-brand-700 shadow-xs">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
                <rect x="1" y="1" width="6" height="6" fill="#F25022" />
                <rect x="9" y="1" width="6" height="6" fill="#7FBA00" />
                <rect x="1" y="9" width="6" height="6" fill="#00A4EF" />
                <rect x="9" y="9" width="6" height="6" fill="#FFB900" />
              </svg>
              Microsoft Solutions Partner
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Complete Microsoft Cloud &amp; Modern Work Suite
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Certified across Infrastructure, Modern Work, and Security—we architect, license, and
              support the entire Microsoft ecosystem for your business.
            </p>
          </div>

          <a
            href="#quote"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/25 transition-colors hover:bg-primary-hover"
          >
            Consult a Microsoft Specialist &rarr;
          </a>
        </div>

        {/* Highlight Banner for Flagship Workloads */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white shadow-lg shadow-brand-500/20 sm:p-7">
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand-100">
              Flagship Cloud Hosting
            </span>
            <h3 className="mt-1.5 text-xl font-bold sm:text-2xl">
              Tally, SAP &amp; Dynamics NAV on Microsoft Azure
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-50">
              Run your accounting and ERP workloads on Azure Virtual Machines &amp; Windows Virtual
              Desktop with automated Azure Site Recovery (ASR).
            </p>
          </div>

          <div className="rounded-2xl border border-brand-200 bg-background p-6 shadow-sm sm:p-7">
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand-600">
              Licensing &amp; Enablement
            </span>
            <h3 className="mt-1.5 text-xl font-bold text-foreground sm:text-2xl">
              Official Microsoft Licensing, Migration &amp; Training
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              From Exchange mailbox cutovers to SharePoint intranets and Defender MFA policies, we
              handle setup and hands-on staff training end-to-end.
            </p>
          </div>
        </div>

        {/* 8 Microsoft Product Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {microsoftProducts.map((product) => (
            <div
              key={product.name}
              className="group rounded-2xl border border-border bg-background p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface">
                  {product.icon}
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
                  {product.badge}
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">{product.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
