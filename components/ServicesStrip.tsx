/**
 * Concise 3-card service highlight row with a featured brand-gradient center card.
 */
export function ServicesStrip() {
  const services = [
    {
      title: "Azure Cloud & Hosting",
      description:
        "Run Tally, SAP, Navision & virtual desktops securely from anywhere with 99.9% uptime.",
      featured: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      ),
    },
    {
      title: "Google Workspace",
      description:
        "Gmail, Drive, Docs, Sheets, Meet & Calendar with zero-downtime migration and admin security.",
      featured: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
        </svg>
      ),
    },
    {
      title: "Microsoft 365 & ERP",
      description:
        "Boost team speed with Teams, SharePoint, Adobe Sign, ERP automation & IT training.",
      featured: false,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              What We Offer
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Core IT &amp; Cloud Services
            </h2>
          </div>
          <a
            href="#solutions"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
          >
            View All Solutions &rarr;
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className={
                service.featured
                  ? "relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-7 text-white shadow-xl shadow-brand-500/20"
                  : "relative overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-all hover:-translate-y-0.5 hover:border-brand-300"
              }
            >
              {/* Subtle geometric corner ring */}
              <div
                aria-hidden="true"
                className={
                  service.featured
                    ? "pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border-2 border-white/15"
                    : "pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border-2 border-brand-200/70"
                }
              />
              <div
                className={
                  service.featured
                    ? "flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white"
                    : "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-brand-700"
                }
              >
                {service.icon}
              </div>
              <h3
                className={
                  service.featured
                    ? "mt-5 text-lg font-bold text-white"
                    : "mt-5 text-lg font-bold text-foreground"
                }
              >
                {service.title}
              </h3>
              <p
                className={
                  service.featured
                    ? "mt-2 text-sm leading-relaxed text-brand-50"
                    : "mt-2 text-sm leading-relaxed text-muted-foreground"
                }
              >
                {service.description}
              </p>
              <a
                href="#quote"
                className={
                  service.featured
                    ? "mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white underline-offset-4 hover:underline"
                    : "mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-500"
                }
              >
                Get Started &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
