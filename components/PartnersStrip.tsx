/**
 * Trust strip displaying CloudGen's official OEM & technology partnerships.
 */
export function PartnersStrip() {
  const partners = [
    {
      name: "Microsoft Solutions Partner",
      scope: "Infrastructure • Modern Work • Security",
    },
    {
      name: "Sophos Authorized Partner",
      scope: "Endpoint & Firewall Cybersecurity",
    },
    {
      name: "HP Business Partner",
      scope: "Enterprise Servers & Workstations",
    },
    {
      name: "Adobe Solutions",
      scope: "Acrobat Pro & Adobe Sign Workflows",
    },
  ];

  return (
    <section aria-label="Technology Partners" className="border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Certified &amp; Authorized Technology Partnerships
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface-elevated px-4 py-3.5 text-center"
            >
              <span className="text-sm font-bold text-foreground">{partner.name}</span>
              <span className="mt-0.5 text-xs text-muted-foreground">{partner.scope}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
