/**
 * 4-step consultative engagement workflow showing how CloudGen works with clients.
 */
export function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Discovery & Consultation",
      description:
        "We listen to your operational bottlenecks, compliance needs, and growth plans—never forcing a generic template.",
    },
    {
      number: "02",
      title: "Custom Solution Design",
      description:
        "Our certified architects design a practical roadmap combining Azure cloud, Microsoft 365, ERP, security, and hardware.",
    },
    {
      number: "03",
      title: "Seamless Deployment",
      description:
        "We handle migration, licensing, and system integration with minimal disruption to your daily business operations.",
    },
    {
      number: "04",
      title: "Training & Ongoing Support",
      description:
        "Your staff receives hands-on training, backed by our dedicated helpdesk, Annual Maintenance Contracts, and IT staffing.",
    },
  ];

  return (
    <section id="how-it-works" className="border-b border-border bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From Consultation to Continuous Care
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            A clear, structured 4-step process designed to eliminate IT stress and build a
            scalable digital foundation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-border bg-surface-elevated p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm shadow-primary/20">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
