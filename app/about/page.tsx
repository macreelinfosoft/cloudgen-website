import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StatsBanner } from "@/components/StatsBanner";
import { TeamSection } from "@/components/TeamSection";
import {
  CloudTopologyGraphic,
  DotGridPattern,
  HalftoneWaveGraphic,
} from "@/components/VisualDecorations";

export const metadata: Metadata = {
  title: "About Us | CloudGen Infotech Pvt. Ltd.",
  description:
    "Learn about CloudGen Infotech Pvt. Ltd. — our mission, vision, people-first philosophy, certified partnerships, leadership team, and regional offices in Delhi NCR and Mumbai.",
};

const coreValues = [
  {
    number: "01",
    title: "People-First Culture",
    description:
      "We believe taking care of our people empowers them to deliver extraordinary care and responsiveness to every client.",
  },
  {
    number: "02",
    title: "Consultative Precision",
    description:
      "We listen first and design tailored Azure, Google Workspace, ERP, and hardware roadmaps—never cookie-cutter templates.",
  },
  {
    number: "03",
    title: "Security by Design",
    description:
      "Every deployment integrates MFA, DLP, Sophos firewalls, and automated disaster recovery from day one.",
  },
  {
    number: "04",
    title: "Long-Term Partnership",
    description:
      "Beyond deployment, we stay invested through hands-on staff training, responsive AMCs, and dedicated IT staffing.",
  },
];

const milestones = [
  {
    step: "01",
    title: "Discovery & Audit",
    detail: "Deep-dive assessment of your servers, accounting apps, and branch connectivity.",
  },
  {
    step: "02",
    title: "Tailored Architecture",
    detail: "Right-sized cloud, licensing, and hardware blueprint built for your budget.",
  },
  {
    step: "03",
    title: "Zero-Friction Rollout",
    detail: "Phased migration scheduled around your operations for minimal downtime.",
  },
  {
    step: "04",
    title: "Enablement & Care",
    detail: "Practical team training, AMC helpdesk, and proactive monitoring.",
  },
];

const certifications = [
  {
    partner: "Microsoft Solutions Partner",
    scope: "Infrastructure • Modern Work • Security",
    detail: "Azure, Tally/SAP/NAV on Cloud, Microsoft 365, Windows & Defender.",
  },
  {
    partner: "Google Workspace Partner",
    scope: "Collaboration & Cloud Productivity",
    detail: "Gmail, Drive, Docs, Sheets, Meet, Calendar & Admin Console security.",
  },
  {
    partner: "Sophos Authorized Partner",
    scope: "Cybersecurity & Perimeter Defense",
    detail: "Next-gen firewalls, endpoint protection, and ransomware defense.",
  },
  {
    partner: "HP Business & OEM Partner",
    scope: "Enterprise Hardware & Networking",
    detail: "HP, Dell & Lenovo servers/workstations, Cisco/D-Link Wi-Fi & CCTV.",
  },
];

/**
 * Comprehensive About Us page for CloudGen Infotech Pvt. Ltd.
 */
export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-background via-brand-50/60 to-surface-tint py-16 md:py-24">
          <HalftoneWaveGraphic className="pointer-events-none absolute -left-24 top-8 w-[500px] opacity-60" />
          <CloudTopologyGraphic className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 opacity-40" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Link href="/" className="font-medium hover:text-brand-600">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-brand-700">About Us</span>
              </nav>

              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                About CloudGen Infotech Pvt. Ltd.
              </p>
              <h1 className="mt-2 text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
                Simplifying Cloud &amp; IT for{" "}
                <span className="text-brand-600">Growing Enterprises</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Owned and managed by seasoned Indian IT professionals, CloudGen Infotech (CIPL) is
                a one-stop system integrator helping 80+ businesses across Delhi NCR and Mumbai
                modernize their cloud, workplace, security, and infrastructure.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#quote"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary-hover"
                >
                  Partner With Us &rarr;
                </Link>
                <Link
                  href="/#solutions"
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-background px-6 text-sm font-semibold text-foreground shadow-xs transition-colors hover:border-brand-300 hover:bg-surface"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>

            {/* Right Sculpted Photo Collage */}
            <div className="relative lg:col-span-6">
              <DotGridPattern className="pointer-events-none absolute -bottom-6 -right-4 h-36 w-36 opacity-75" />
              <div className="relative mx-auto max-w-lg pb-10 pr-6 sm:pr-10">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-background shadow-2xl shadow-brand-900/10">
                  <Image
                    src="/images/about-consultation.jpg"
                    alt="CloudGen leadership collaborating with enterprise clients"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-44 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:w-56">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/images/hero-cloud-team.jpg"
                      alt="CloudGen engineering team at work"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story & Guiding Philosophy */}
        <section className="bg-background py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Our Story &amp; Philosophy
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Built to Replace Quick-Fix IT With Lasting Foundations
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Too many businesses struggle with fragmented vendors—one for cloud hosting, another
                for Tally or ERP, and someone else for laptops and firewalls. CloudGen was founded
                to bring all of these critical layers under one accountable, consultative roof.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                From migrating legacy accounting systems to Microsoft Azure to rolling out Google
                Workspace, Microsoft 365, Sophos security, and managed AMCs, our focus is simple:
                remove IT friction so your teams can focus on growth.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-brand-200 bg-surface-tint p-8 shadow-sm sm:p-10">
                <span className="inline-block rounded-full bg-background px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 border border-brand-200">
                  Guiding Principle
                </span>
                <blockquote className="mt-4 text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                  &ldquo;Take care of your people, they will take care of your guests.&rdquo;
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  This philosophy shapes how we build our internal engineering culture in Noida and
                  Mumbai—and how our team supports every client deployment, training session, and
                  helpdesk ticket.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="border-y border-border bg-surface py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Purpose &amp; Direction
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Our Mission &amp; Vision
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-background p-8 shadow-xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-bold text-foreground">Our Mission</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  To eliminate the stress of IT management for businesses by moving away from
                  temporary quick-fix templates toward smart, secure, scalable digital
                  foundations—aligning technology directly with business objectives and empowering
                  staff through hands-on training.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-background p-8 shadow-xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-bold text-foreground">Our Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  To be India&apos;s premier system integrator and trusted cloud transformation
                  partner—recognized for seamless Azure and Google Workspace migrations, resilient
                  cybersecurity architectures, and responsive localized support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-background py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                What Drives Us
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Our Core Values
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {coreValues.map((value) => (
                <div
                  key={value.number}
                  className="rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-brand-300"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                    {value.number}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Metrics Banner */}
        <StatsBanner />

        {/* How We Work + Certified Partnerships */}
        <section className="bg-background py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              {/* Consultative Approach */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  How We Engage
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                  Our 4-Step Delivery Model
                </h2>
                <div className="mt-6 space-y-4">
                  {milestones.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-4 rounded-xl border border-border bg-surface p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-xs font-extrabold text-brand-700">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certified Partnerships */}
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  Authorized Ecosystem
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                  Certified Technology Partnerships
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {certifications.map((cert) => (
                    <div
                      key={cert.partner}
                      className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-300"
                    >
                      <span className="inline-block rounded-full bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-700">
                        {cert.scope}
                      </span>
                      <h3 className="mt-3 text-base font-bold text-foreground">{cert.partner}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {cert.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership & Specialists */}
        <TeamSection />

        {/* Regional Hubs & Final CTA */}
        <section className="border-t border-border bg-background py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                  Our Presence
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                  Two Regional Hubs Serving Pan-India
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Visit or connect with our Noida headquarters or Mumbai regional office for
                  on-site consultations, infrastructure audits, and managed IT support.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    Noida Office (HQ)
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    1st Floor, B-32, Sector-57, Noida, Gautam Buddha Nagar, Uttar Pradesh – 201301,
                    India
                  </p>
                  <p className="mt-3 text-xs font-semibold text-foreground">+91-120-4517655</p>
                </div>

                <div className="rounded-2xl border border-border bg-surface p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    Mumbai Office
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Building No. B-70, Office No. 102, Sector-1, Shanti Nagar, Mira Road East,
                    Thane – 401107, Maharashtra, India
                  </p>
                  <p className="mt-3 text-xs font-semibold text-foreground">info@cloudgeninfo.com</p>
                </div>
              </div>
            </div>

            {/* Bottom CTA Banner */}
            <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-brand-500 to-brand-700 p-8 text-white shadow-xl shadow-brand-500/20 sm:flex-row sm:items-center sm:p-10">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Ready to Modernize Your Business IT?
                </h2>
                <p className="mt-1.5 text-sm text-brand-50">
                  Talk to our specialists for a custom Azure, Google Workspace, M365, or security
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
