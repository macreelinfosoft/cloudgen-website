import Image from "next/image";
import { ProcessConnectorLine } from "@/components/VisualDecorations";

/**
 * Visual 4-step consultative delivery process with circular framed photos and step badges.
 */
export function ProcessSection() {
  const steps = [
    {
      step: "01",
      title: "Discovery & Audit",
      description: "We assess your workflows, servers, and bottlenecks—no generic templates.",
      image: "/images/about-consultation.jpg",
    },
    {
      step: "02",
      title: "Custom Architecture",
      description: "We design the ideal mix of Azure, M365, ERP, security, and hardware.",
      image: "/images/solution-azure-cloud.jpg",
    },
    {
      step: "03",
      title: "Seamless Migration",
      description: "Certified engineers deploy and integrate with minimal downtime.",
      image: "/images/solution-cybersecurity.jpg",
    },
    {
      step: "04",
      title: "Training & AMC Care",
      description: "Hands-on staff training plus ongoing helpdesk, AMCs, and IT staffing.",
      image: "/images/solution-modern-work.jpg",
    },
  ];

  return (
    <section id="process" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Work Process
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How CloudGen Delivers
          </h2>
        </div>

        <div className="relative mt-12">
          <ProcessConnectorLine className="pointer-events-none absolute left-1/2 top-11 hidden w-[78%] -translate-x-1/2 lg:block" />
          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div key={item.step} className="flex flex-col items-center text-center">
              <div className="relative mb-5">
                <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-background ring-4 ring-brand-100 shadow-lg">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-md">
                  {item.step}
                </span>
              </div>
              <h3 className="text-base font-bold text-foreground">{item.title}</h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
