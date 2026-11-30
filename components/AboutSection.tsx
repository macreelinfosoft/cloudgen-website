import Image from "next/image";
import {
  DotGridPattern,
  HalftoneWaveGraphic,
} from "@/components/VisualDecorations";

/**
 * Layered visual "About CloudGen" section with flowing halftone wave graphics,
 * overlapping photography, and a floating white credential card.
 */
export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-background py-20">
      {/* Flowing Blue Halftone Wave sweeping in from the left */}
      <HalftoneWaveGraphic className="absolute -left-24 top-12 w-[540px] opacity-85" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Layered Photo Collage */}
        <div className="relative lg:col-span-6">
          <DotGridPattern className="absolute -top-6 right-8 h-32 w-32 opacity-70" />

          <div className="relative mx-auto max-w-lg pb-12 pr-6 sm:pr-12">
            {/* Main Photo */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-background shadow-xl">
              <Image
                src="/images/about-consultation.jpg"
                alt="CloudGen IT consultants reviewing cloud migration plan"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlapping Secondary Photo */}
            <div className="absolute -bottom-2 right-0 w-48 overflow-hidden rounded-2xl border-4 border-background shadow-2xl sm:w-60">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/solution-modern-work.jpg"
                  alt="Modern team collaborating using Microsoft 365"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Crisp Floating White Stat Card overlapping both photos */}
            <div className="absolute bottom-8 left-2 rounded-2xl border border-border bg-background px-6 py-5 shadow-xl shadow-brand-900/10 sm:-left-4">
              <p className="text-2xl font-extrabold leading-none text-brand-600">80+</p>
              <p className="mt-1.5 text-xs font-bold text-foreground">
                Active Enterprise Clients
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Delhi NCR &amp; Mumbai
              </p>
            </div>
          </div>
        </div>

        {/* Right Concise Copy */}
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            About CloudGen Infotech
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            We Help Businesses Scale Cloud &amp; IT Capacity
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Operating from Delhi NCR and Mumbai, CloudGen replaces fragile quick-fix IT patches
            with secure, remote-ready cloud foundations tailored to your business.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">Certified Microsoft Partner</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Specialized in Infrastructure, Modern Work &amp; Security—plus Sophos, HP, and
                  Adobe solutions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-foreground">End-to-End Delivery &amp; AMC</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  From Tally/SAP Azure migration to staff training, dedicated helpdesk, and IT
                  staffing.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#quote"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/25 transition-all hover:bg-primary-hover"
            >
              Talk to Our Team &rarr;
            </a>
            <div className="text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">Noida HQ &amp; Mumbai Hub</p>
              <p>Serving clients across India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
