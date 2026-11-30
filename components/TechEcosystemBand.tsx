/**
 * Dark enterprise band showcasing the technology platforms and OEMs CloudGen integrates.
 */
export function TechEcosystemBand() {
  const platforms = [
    { name: "Microsoft Azure", sub: "Cloud & WVD" },
    { name: "Microsoft 365", sub: "Teams & SharePoint" },
    { name: "Tally / SAP / NAV", sub: "ERP on Cloud" },
    { name: "Sophos Security", sub: "Firewall & Endpoint" },
    { name: "Adobe Sign", sub: "Digital Workflows" },
    { name: "HP & Networking", sub: "Servers & Wi-Fi" },
  ];

  return (
    <section className="bg-[#06111e] pt-16 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">
              Technology Ecosystem
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
              Powered by Trusted Global Platforms
            </h2>
          </div>
          <a
            href="#quote"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Consult an Architect &rarr;
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className="group flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.03] p-5 text-center transition-all hover:border-brand-400/60 hover:bg-brand-500/10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="mt-3.5 text-sm font-bold text-white">{platform.name}</h3>
              <p className="mt-0.5 text-[11px] text-slate-400">{platform.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Certified Partners Bar */}
      <div className="bg-gradient-to-r from-brand-700 via-brand-500 to-brand-700 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-around gap-4 px-4 text-xs font-bold uppercase tracking-widest text-white sm:text-sm">
          <span>Microsoft Solutions Partner</span>
          <span>Sophos Authorized Partner</span>
          <span>HP Business Partner</span>
          <span>Adobe Partner</span>
        </div>
      </div>
    </section>
  );
}
