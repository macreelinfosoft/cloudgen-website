/**
 * Core Solutions section explaining CloudGen's three main pillars in clear, scannable cards.
 */
export function SolutionsSection() {
  const pillars = [
    {
      tag: "Pillar 01",
      title: "Business Continuity & Cloud",
      summary:
        "Run your critical business applications and data on Microsoft Azure so your team can work securely from any location without hardware bottlenecks.",
      items: [
        "Public, Private & Hybrid Cloud on Microsoft Azure",
        "Tally on Azure, SAP on Azure & Dynamics NAV on Cloud",
        "Windows Virtual Desktop (WVD) & Work-From-Home setups",
        "Azure Site Recovery (ASR) & Cloud Storage migration",
      ],
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        </svg>
      ),
    },
    {
      tag: "Pillar 02",
      title: "Workforce Productivity",
      summary:
        "Equip every employee with modern collaboration, document automation, and practical training so daily communication and approvals flow faster.",
      items: [
        "Microsoft 365 (Teams, Exchange, SharePoint & OneDrive)",
        "Project Online, Microsoft Forms & Microsoft Stream",
        "Adobe Acrobat Pro & Adobe Sign e-signature workflows",
        "Hands-on corporate IT training for smooth team adoption",
      ],
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      tag: "Pillar 03",
      title: "Operational Efficiency, Security & IT",
      summary:
        "Eliminate manual data duplication with ERP automation while protecting endpoints, networks, and office hardware under one reliable partner.",
      items: [
        "ERP & Automation (Finance, Sales, Inventory & Warehouse)",
        "Enterprise Security: MFA, DLP, ATP, Sophos & Endpoint Protection",
        "HP Servers, Workstations, Wi-Fi, Firewalls & CCTV",
        "Annual Maintenance Contracts (AMC) & IT Staffing",
      ],
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="solutions" className="border-b border-border bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            What We Deliver
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Three Pillars Built for Modern Business
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Whether you are migrating legacy accounting software to the cloud or securing a
            multi-office network, CloudGen brings every piece together under one roof.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-lg hover:shadow-brand-500/5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-brand-700 dark:text-brand-300">
                    {pillar.icon}
                  </div>
                  <span className="rounded-full bg-surface-elevated px-3 py-1 text-xs font-semibold text-muted-foreground border border-border">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-foreground">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href="#quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-500 dark:text-brand-400"
                >
                  Request a tailored quote
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
