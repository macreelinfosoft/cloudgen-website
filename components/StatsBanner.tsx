/**
 * Bold brand-gradient stats banner inspired by modern enterprise IT showcases.
 */
export function StatsBanner() {
  const stats = [
    { value: "80+", label: "Active Enterprise Clients" },
    { value: "99.9%", label: "Azure Cloud Uptime" },
    { value: "4-Step", label: "Consultative Delivery" },
    { value: "2 Hubs", label: "Delhi NCR & Mumbai" },
  ];

  return (
    <section aria-label="CloudGen Impact Metrics" className="bg-background py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-700 via-brand-500 to-brand-600 px-6 py-10 text-white shadow-xl shadow-brand-500/20 sm:px-10">
          {/* Subtle decorative grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-brand-50">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
