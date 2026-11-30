import { DotGridPattern } from "@/components/VisualDecorations";

/**
 * Unique, content-rich "Why Choose Us" section highlighting CloudGen's actual
 * software, ERP, security, and people-first operational advantages.
 */
export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden border-y border-border bg-surface py-24 lg:py-28"
    >
      <DotGridPattern className="pointer-events-none absolute right-10 top-10 h-32 w-32 opacity-55" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left Column: Core Philosophy & Operational Advantage */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]">
            Built for Real Business Continuity
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Instead of juggling separate vendors for cloud, accounting software, cybersecurity, and
            office hardware, CloudGen unifies your entire IT stack under one accountable partner.
          </p>
        </div>

        {/* Right Column: Staggered 2-Column CloudGen Capabilities Grid (shifted slightly lower) */}
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-0 lg:col-span-7 lg:mt-8">
          {/* Column 1 */}
          <div className="flex flex-col sm:mt-8 sm:pr-8">
            <div className="flex items-start gap-4 pb-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Legacy ERP on Cloud
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Host Tally, SAP, and Microsoft Dynamics NAV on Azure with seamless multi-branch
                  remote access.
                </p>
              </div>
            </div>

            <div className="border-t border-border" />

            <div className="flex items-start gap-4 pt-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Workplace Adoption &amp; Training
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Full Microsoft 365 &amp; Adobe Sign rollouts paired with hands-on corporate
                  training for your teams.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col sm:border-l sm:border-border sm:pl-8">
            <div className="flex items-start gap-4 pb-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Data &amp; Disaster Resilience
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Automated Acronis &amp; Veeam backups, Azure Site Recovery (ASR), MFA, and Sophos
                  perimeter defense.
                </p>
              </div>
            </div>

            <div className="border-t border-border" />

            <div className="flex items-start gap-4 pt-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Lifecycle Hardware &amp; Staffing
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Certified HP, Dell &amp; Lenovo procurement, Cisco/D-Link networking, AMCs, and
                  dedicated IT staffing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
