import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SolutionsTabsSection } from "@/components/SolutionsTabsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { FaqSection } from "@/components/FaqSection";
import {
  CloudTopologyGraphic,
  DotGridPattern,
  HalftoneWaveGraphic,
} from "@/components/VisualDecorations";

export const metadata: Metadata = {
  title: "Services | CloudGen Infotech Pvt. Ltd.",
  description:
    "Explore CloudGen Infotech's enterprise IT services: Microsoft Azure & Tally/SAP/NAV cloud hosting, Google Workspace, Microsoft 365, Sophos cybersecurity, ERP automation, hardware, and AMC support.",
};

const serviceCatalog = [
  {
    id: "azure-cloud",
    number: "01",
    category: "Cloud Infrastructure",
    title: "Microsoft Azure & Cloud Hosting",
    description:
      "Migrate on-premise servers and accounting workloads to public, private, or hybrid Azure environments with 99.9% uptime.",
    deliverables: [
      "Tally on Azure, SAP on Azure & Dynamics NAV",
      "Windows Virtual Desktop (WVD) for remote teams",
      "Azure Site Recovery (ASR) & Cloud Storage",
      "Pay-as-you-go architecture & cost optimization",
    ],
    image: "/images/solution-azure-cloud.jpg",
    imageAlt: "Microsoft Azure enterprise cloud data center",
  },
  {
    id: "google-workspace",
    number: "02",
    category: "Cloud Productivity",
    title: "Google Workspace Deployment",
    description:
      "Fast, cloud-native business email, storage, and real-time collaboration configured and migrated with zero downtime.",
    deliverables: [
      "Business Gmail, Drive, Docs, Sheets & Slides",
      "Google Meet, Calendar & Team Chat",
      "Domain DNS, SPF, DKIM & DMARC hardening",
      "Admin Console policies & flexible licensing",
    ],
    image: "/images/solution-modern-work.jpg",
    imageAlt: "Team collaborating with cloud productivity tools",
  },
  {
    id: "microsoft-365",
    number: "03",
    category: "Modern Workplace",
    title: "Microsoft 365 & Adobe Workflows",
    description:
      "Equip teams with licensed Microsoft 365 apps, structured SharePoint intranets, and automated Adobe Sign approvals.",
    deliverables: [
      "Word, Excel, PowerPoint, Outlook & Exchange",
      "Microsoft Teams, SharePoint & OneDrive",
      "Adobe Acrobat Pro & Adobe Sign e-signatures",
      "Hands-on corporate IT training for staff",
    ],
    image: "/images/about-consultation.jpg",
    imageAlt: "Microsoft 365 modern workplace consultation",
  },
  {
    id: "cybersecurity",
    number: "04",
    category: "Security & Backup",
    title: "Cybersecurity & Disaster Recovery",
    description:
      "Protect every endpoint, identity, and branch network against ransomware, data loss, and unauthorized access.",
    deliverables: [
      "Sophos firewalls, Quick Heal & McAfee endpoint defense",
      "Multi-Factor Authentication (MFA), DLP & ATP",
      "Acronis & Veeam automated cloud backups",
      "Intune Mobile Device & App Management (MDM/MAM)",
    ],
    image: "/images/solution-cybersecurity.jpg",
    imageAlt: "Enterprise cybersecurity monitoring workstation",
  },
  {
    id: "erp-automation",
    number: "05",
    category: "Operational Efficiency",
    title: "ERP & Business Process Automation",
    description:
      "Eliminate manual data duplication across departments with integrated ERP workflows tailored to your operations.",
    deliverables: [
      "Finance, Sales & Purchase workflow automation",
      "Inventory, Manufacturing & Warehouse tracking",
      "Microsoft Dynamics NAV / Business Central support",
      "Cross-branch reporting & data integrity",
    ],
    image: "/images/solution-erp-infra.jpg",
    imageAlt: "Enterprise ERP analytics and operations desk",
  },
  {
    id: "hardware-amc",
    number: "06",
    category: "Infrastructure & Care",
    title: "Hardware, Networking, AMC & Staffing",
    description:
      "End-to-end procurement, office networking, preventive maintenance contracts, and skilled IT staffing across India.",
    deliverables: [
      "HP, Dell & Lenovo servers, laptops & workstations",
      "Cisco, D-Link & Airtel Wi-Fi, switching & CCTV",
      "Annual Maintenance Contracts (AMC) & helpdesk",
      "Dedicated on-site or remote IT staffing",
    ],
    image: "/images/hero-cloud-team.jpg",
    imageAlt: "CloudGen IT engineers managing enterprise infrastructure",
  },
];

const engagementModels = [
  {
    tag: "One-Time / Phased",
    title: "Project-Based Migration",
    description:
      "Ideal for moving Tally, SAP, email, or file servers to Azure, Microsoft 365, or Google Workspace with zero operational disruption.",
    points: [
      "Fixed-scope roadmap & timeline",
      "Off-hours cutover & data validation",
      "Post-migration staff training included",
    ],
  },
  {
    tag: "Ongoing Care",
    title: "Annual Maintenance (AMC)",
    description:
      "Proactive monitoring, patch management, and rapid helpdesk resolution for your cloud, endpoints, and office networks.",
    points: [
      "Preventive health checks & SLA response",
      "Server, firewall & endpoint management",
      "Regional support in Noida & Mumbai",
    ],
  },
  {
    tag: "Flexible Scale",
    title: "Licensing & IT Staffing",
    description:
      "Transparent software licensing paired with vetted IT engineers embedded directly into your team when you need extra capacity.",
    points: [
      "Microsoft, Google, Sophos & Adobe licensing",
      "On-site or remote L1/L2/L3 engineers",
      "Scale seats & resources as you grow",
    ],
  },
];

/**
 * Comprehensive Services page showcasing CloudGen Infotech's full IT, Cloud, and Security catalog.
 */
export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* Services Hero Banner */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-background via-brand-50/60 to-surface-tint py-16 md:py-24">
          <HalftoneWaveGraphic className="pointer-events-none absolute -left-24 top-8 w-[500px] opacity-60" />
          <CloudTopologyGraphic className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 opacity-45" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Link href="/" className="font-medium hover:text-brand-600">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-brand-700">Services</span>
              </nav>

              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Our Services
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
                Complete Cloud, Workplace &amp;{" "}
                <span className="text-brand-600">IT Infrastructure Services</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                From Microsoft Azure and Google Workspace migrations to Sophos cybersecurity, ERP
                automation, and managed AMCs—CloudGen delivers every layer under one accountable
                partner.
              </p>

              {/* Quick Anchor Pills */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {serviceCatalog.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="rounded-full border border-brand-200 bg-background px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-xs transition-colors hover:border-primary hover:bg-brand-50"
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Visual Image Collage */}
            <div className="relative lg:col-span-5">
              <DotGridPattern className="pointer-events-none absolute -bottom-6 -right-4 h-36 w-36 opacity-75" />
              <div className="relative mx-auto max-w-lg pb-10 pr-6 sm:pr-10">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-background shadow-2xl shadow-brand-900/10">
                  <Image
                    src="/images/solution-azure-cloud.jpg"
                    alt="CloudGen Azure cloud and enterprise infrastructure"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-44 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:w-56">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/images/solution-erp-infra.jpg"
                      alt="Enterprise ERP and managed IT operations"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed 6-Service Catalog Grid */}
        <section className="relative bg-background py-20">
          <DotGridPattern className="pointer-events-none absolute right-8 top-10 h-36 w-36 opacity-55" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  Service Catalog
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Tailored IT Solutions for Every Stage of Growth
                </h2>
              </div>
              <Link
                href="/#quote"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/25 transition-colors hover:bg-primary-hover"
              >
                Request Custom Quote &rarr;
              </Link>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {serviceCatalog.map((service) => (
                <article
                  id={service.id}
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-surface-tint">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1 text-[11px] font-bold text-brand-700 shadow-xs backdrop-blur-sm">
                      {service.category}
                    </span>
                    <span className="absolute bottom-3 right-4 text-lg font-extrabold text-white/90">
                      {service.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-border pt-4">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <Link
                        href="/#quote"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 transition-colors hover:text-brand-500"
                      >
                        Get a quote for this service &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Solution Explorer */}
        <SolutionsTabsSection />

        {/* Flexible Engagement Models */}
        <section className="border-b border-border bg-background py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Engagement Models
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Flexible Ways to Work With CloudGen
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Whether you need a one-time cloud migration or full-time IT support, we structure
                engagements around your team&apos;s pace and budget.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {engagementModels.map((model, idx) => (
                <div
                  key={model.title}
                  className={
                    idx === 1
                      ? "rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-7 text-white shadow-xl shadow-brand-500/20"
                      : "rounded-2xl border border-border bg-surface p-7"
                  }
                >
                  <span
                    className={
                      idx === 1
                        ? "inline-block rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
                        : "inline-block rounded-full bg-brand-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-700"
                    }
                  >
                    {model.tag}
                  </span>
                  <h3
                    className={
                      idx === 1
                        ? "mt-4 text-xl font-bold text-white"
                        : "mt-4 text-xl font-bold text-foreground"
                    }
                  >
                    {model.title}
                  </h3>
                  <p
                    className={
                      idx === 1
                        ? "mt-2.5 text-sm leading-relaxed text-brand-50"
                        : "mt-2.5 text-sm leading-relaxed text-muted-foreground"
                    }
                  >
                    {model.description}
                  </p>
                  <ul
                    className={
                      idx === 1
                        ? "mt-6 space-y-2.5 border-t border-white/20 pt-5"
                        : "mt-6 space-y-2.5 border-t border-border pt-5"
                    }
                  >
                    {model.points.map((pt) => (
                      <li
                        key={pt}
                        className={
                          idx === 1
                            ? "flex items-center gap-2 text-xs font-medium text-white"
                            : "flex items-center gap-2 text-xs font-medium text-foreground"
                        }
                      >
                        <span
                          className={
                            idx === 1
                              ? "h-1.5 w-1.5 rounded-full bg-white"
                              : "h-1.5 w-1.5 rounded-full bg-primary"
                          }
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Process */}
        <ProcessSection />

        {/* FAQ */}
        <FaqSection />

        {/* Bottom CTA */}
        <section className="border-t border-border bg-surface py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-brand-500 to-brand-700 p-8 text-white shadow-xl shadow-brand-500/20 sm:flex-row sm:items-center sm:p-10">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Need a Custom IT or Cloud Roadmap?
                </h2>
                <p className="mt-1.5 text-sm text-brand-50">
                  Speak with our Noida or Mumbai specialists for a free consultation and tailored
                  quote.
                </p>
              </div>
              <Link
                href="/#quote"
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-background px-6 text-sm font-bold text-brand-700 shadow-sm transition-colors hover:bg-brand-50"
              >
                Get A Free Quote &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
