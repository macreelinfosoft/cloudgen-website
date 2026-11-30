"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CloudTopologyGraphic,
  DotGridPattern,
} from "@/components/VisualDecorations";

const tabs = [
  {
    id: "cloud",
    label: "Azure & Cloud Hosting",
    title: "Run Tally, SAP & Navision on Microsoft Azure",
    description:
      "Move legacy on-premise servers to public, private, or hybrid cloud with anytime remote access and zero hardware headaches.",
    bullets: [
      "Tally on Azure, SAP on Azure & Dynamics NAV",
      "Windows Virtual Desktop (WVD) for hybrid teams",
      "Azure Site Recovery (ASR) & Cloud Storage",
      "Pay-as-you-go scalability with 99.9% uptime",
    ],
    image: "/images/solution-azure-cloud.jpg",
    imageAlt: "Microsoft Azure cloud data center infrastructure",
  },
  {
    id: "m365",
    label: "Microsoft 365 & Adobe",
    title: "Modern Workplace & Digital Collaboration",
    description:
      "Empower teams to communicate, co-author, and approve documents faster with licensed Microsoft 365 and Adobe tools.",
    bullets: [
      "Microsoft Teams, Exchange, SharePoint & OneDrive",
      "Project Online, Microsoft Forms & Stream",
      "Adobe Acrobat Pro & Adobe Sign e-signatures",
      "Hands-on corporate IT training for your staff",
    ],
    image: "/images/solution-modern-work.jpg",
    imageAlt: "Team collaborating with Microsoft 365 tools",
  },
  {
    id: "security",
    label: "Cybersecurity & Backup",
    title: "Protect Every Endpoint, User & Network",
    description:
      "Safeguard critical business data against ransomware and unauthorized access with multi-layered enterprise security.",
    bullets: [
      "Sophos Firewalls, Quick Heal, McAfee & Endpoint Defense",
      "Acronis & Veeam Automated Cloud Backup",
      "Multi-Factor Authentication (MFA) & DLP",
      "Mobile Device & Application Management (MDM/MAM)",
    ],
    image: "/images/solution-cybersecurity.jpg",
    imageAlt: "Enterprise cybersecurity monitoring workstation",
  },
  {
    id: "erp",
    label: "ERP, Hardware & AMC",
    title: "Operational Automation & Managed IT",
    description:
      "Streamline finance, inventory, and office infrastructure with certified hardware, networking, and responsive AMC support.",
    bullets: [
      "ERP Automation (Finance, Sales, Inventory, Warehouse)",
      "HP, Dell & Lenovo Servers, Workstations & Laptops",
      "Cisco, D-Link & Airtel Enterprise Wi-Fi & CCTV",
      "Annual Maintenance Contracts (AMC) & IT Staffing",
    ],
    image: "/images/solution-erp-infra.jpg",
    imageAlt: "Enterprise ERP workstation and office network setup",
  },
];

/**
 * Interactive tabbed solution explorer on a light-tinted background.
 */
export function SolutionsTabsSection() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section className="relative overflow-hidden border-y border-border bg-surface-tint py-20">
      <DotGridPattern className="absolute left-6 top-8 h-36 w-36 opacity-65" />
      <CloudTopologyGraphic className="absolute -right-24 bottom-4 h-72 w-72 opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Interactive Solution Explorer
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything Your Business Needs Under One Roof
          </h2>
        </div>

        {/* Tab Buttons */}
        <div
          className="mt-8 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="CloudGen Solution Categories"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "border border-border bg-background text-muted-foreground hover:border-brand-300 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Card */}
        <div className="mt-8 grid items-center gap-8 rounded-3xl border border-border bg-background p-6 shadow-lg shadow-brand-900/5 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
              {current.label}
            </span>
            <h3 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {current.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {current.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-brand-700">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href="#quote"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary-hover"
              >
                Request Custom Quote &rarr;
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-md">
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
