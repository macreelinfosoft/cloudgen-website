/**
 * Value propositions and philosophy section explaining why enterprises choose CloudGen.
 */
export function WhyCloudGenSection() {
  const benefits = [
    {
      title: "Remote-Ready Architecture",
      description:
        "Secure, anytime, anywhere access to Tally, SAP, Navision, and company files across laptops, desktops, and virtual desktops.",
    },
    {
      title: "Pay-As-You-Go Scalability",
      description:
        "Reduce heavy upfront server investments with flexible cloud infrastructure that scales up or down with your business.",
    },
    {
      title: "Enterprise-Grade Security",
      description:
        "Multi-Factor Authentication, Data Loss Prevention, Advanced Threat Protection, and Sophos endpoint/firewall defense.",
    },
    {
      title: "Zero Maintenance Hassles",
      description:
        "Say goodbye to manual server upgrades and unexpected downtime with automated patching and responsive AMC support.",
    },
  ];

  return (
    <section id="why-cloudgen" className="border-b border-border bg-background py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            Why CloudGen Infotech
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            People-First IT That Scales With You
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Guided by our belief—<em className="text-foreground not-italic font-medium">&ldquo;Take care of your people, they will take care of your guests&rdquo;</em>—our
            specialists in Noida and Mumbai act as an extension of your own team.
          </p>

          <div className="mt-8 rounded-2xl border border-brand-200 bg-brand-50/70 p-6 dark:border-brand-800 dark:bg-brand-950/50">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              Pricing &amp; Engagement
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              Every business has unique workloads and licensing needs. Instead of rigid packages,
              we provide custom, transparent quotes tailored to your exact user count, cloud
              workloads, and support requirements.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-300 dark:hover:border-brand-700"
            >
              <div className="h-2 w-8 rounded-full bg-primary" />
              <h3 className="mt-4 text-base font-bold text-foreground">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
