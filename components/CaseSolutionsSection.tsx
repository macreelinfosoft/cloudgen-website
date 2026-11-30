import Image from "next/image";

/**
 * Photographic 4-card showcase of CloudGen's core enterprise solutions.
 */
export function CaseSolutionsSection() {
  const solutions = [
    {
      category: "Cloud Hosting",
      title: "Tally, SAP & NAV on Azure",
      image: "/images/solution-azure-cloud.jpg",
      alt: "Enterprise cloud server corridor for Tally, SAP and Navision hosting",
    },
    {
      category: "Modern Work",
      title: "Microsoft 365 & Adobe Sign",
      image: "/images/solution-modern-work.jpg",
      alt: "Team collaborating with Microsoft 365 and digital workflows",
    },
    {
      category: "Cyber Security",
      title: "Sophos, MFA & Site Recovery",
      image: "/images/solution-cybersecurity.jpg",
      alt: "Cybersecurity analyst monitoring firewall and threat protection",
    },
    {
      category: "ERP & Infra",
      title: "Automation, HP Hardware & AMC",
      image: "/images/solution-erp-infra.jpg",
      alt: "Modern ERP workstation and enterprise networking setup",
    },
  ];

  return (
    <section id="solutions" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Our Solutions
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              We Deliver Complete Digital Foundations
            </h2>
          </div>
          <a
            href="#quote"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
          >
            Request Solution Demo &rarr;
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item) => (
            <a
              key={item.title}
              href="#quote"
              className="group relative flex h-[360px] flex-col justify-end overflow-hidden rounded-xl shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-950/95 via-brand-950/45 via-45% to-transparent"
              />

              <div className="relative z-10 flex items-end justify-between gap-3 p-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-300">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-md transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
