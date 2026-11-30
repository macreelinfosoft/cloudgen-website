"use client";

import { useState } from "react";
import { HalftoneWaveGraphic } from "@/components/VisualDecorations";

const faqs = [
  {
    q: "Can CloudGen host our existing Tally, SAP, or Navision setup on the cloud?",
    a: "Yes. We specialize in migrating and hosting Tally on Azure, SAP on Azure, and Microsoft Dynamics NAV so your finance and operations teams can work securely from any location.",
  },
  {
    q: "Will our daily work stop during cloud or Microsoft 365 migration?",
    a: "No. Our certified engineers plan phased migrations outside peak business hours to ensure minimal or zero disruption to your ongoing operations.",
  },
  {
    q: "How does CloudGen price its cloud, licensing, and AMC services?",
    a: "Because every business has different user counts, workloads, and hardware needs, we provide custom, transparent quotes rather than rigid one-size-fits-all packages.",
  },
  {
    q: "Do you provide staff training and ongoing IT support after deployment?",
    a: "Yes. Every deployment includes practical hands-on training for your team, plus optional Annual Maintenance Contracts (AMCs), helpdesk support, and IT staffing.",
  },
];

/**
 * Interactive FAQ accordion answering common client questions clearly.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-background py-20">
      <HalftoneWaveGraphic flip className="absolute -right-24 bottom-6 w-[460px] opacity-65" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Common Questions
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-border bg-surface transition-colors hover:border-brand-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="text-sm font-bold text-foreground sm:text-base">
                    {item.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-brand-700">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-border/70 px-6 pb-5 pt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
