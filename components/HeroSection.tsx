"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  DotGridPattern,
  HalftoneWaveGraphic,
} from "@/components/VisualDecorations";

const slides = [
  {
    badge: "Microsoft Solutions Partner • Delhi NCR & Mumbai",
    title: "Smart Cloud & IT Services for",
    highlight: "Your Business Growth",
    description:
      "Migrate Tally, SAP & Navision to Microsoft Azure with 99.9% uptime, virtual desktops, and zero-stress managed support.",
    image: "/images/hero-cloud-team.jpg",
    imageAlt: "CloudGen IT architects collaborating in a modern bright office",
    highlights: ["Tally & SAP on Azure", "Windows Virtual Desktop", "Azure Site Recovery"],
  },
  {
    badge: "Modern Workplace & Collaboration",
    title: "Empower Remote Teams With",
    highlight: "Microsoft 365 & Adobe",
    description:
      "Deploy Teams, SharePoint, OneDrive, and Adobe Sign workflows backed by hands-on corporate IT training.",
    image: "/images/solution-modern-work.jpg",
    imageAlt: "Business team collaborating with Microsoft 365 in a conference room",
    highlights: ["Microsoft Teams & Exchange", "SharePoint & OneDrive", "Adobe Sign Workflows"],
  },
  {
    badge: "Enterprise Security & Infrastructure",
    title: "Protect Your Network With",
    highlight: "24/7 Cyber Defense",
    description:
      "End-to-end Sophos firewalls, MFA, DLP, Azure Site Recovery, HP servers, and Annual Maintenance Contracts.",
    image: "/images/solution-cybersecurity.jpg",
    imageAlt: "Cybersecurity specialist monitoring enterprise network security",
    highlights: ["Sophos & Endpoint Security", "Acronis & Veeam Backup", "24/7 Managed AMC"],
  },
];

const partners = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  logoUrl: `/images/${i + 1}.png`,
  alt: `CloudGen Technology Partner ${i + 1}`,
}));

/**
 * Light-themed hero slider with a seamlessly blended right-side background photo,
 * clean left-aligned copy & CTAs, and unboxed scrolling partner logos directly below.
 */
export function HeroSection() {
  const [heroRef, heroApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [partnersRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        speed: 1.0,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!heroApi) return;
    setSelectedIndex(heroApi.selectedScrollSnap());
  }, [heroApi]);

  useEffect(() => {
    if (!heroApi) return;
    heroApi.on("select", onSelect);
    heroApi.on("reInit", onSelect);
    return () => {
      heroApi.off("select", onSelect);
      heroApi.off("reInit", onSelect);
    };
  }, [heroApi, onSelect]);

  const activeSlide = slides[selectedIndex] ?? slides[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Right-Side Seamlessly Blended Background Image (CSS mask eliminates hard edges & washout) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-full md:block lg:w-[64%]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 28%, black 62%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 28%, black 62%, black 100%)",
        }}
      >
        <Image
          src={activeSlide.image}
          alt=""
          fill
          priority
          className="object-cover object-center opacity-95 transition-opacity duration-700"
        />
        {/* Soft bottom fade so partner logos stay crisp */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      {/* Subtle Abstract Graphics */}
      <HalftoneWaveGraphic className="pointer-events-none absolute -left-24 top-10 w-[480px] opacity-55" />
      <DotGridPattern className="pointer-events-none absolute right-10 top-10 h-36 w-36 opacity-45" />

      {/* Main Hero Content & Slider */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 md:pt-20 lg:px-8">
        <div className="overflow-hidden" ref={heroRef}>
          <div className="flex">
            {slides.map((slide) => (
              <div key={slide.badge} className="min-w-0 flex-[0_0_100%]">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-background/95 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-xs backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    {slide.badge}
                  </div>

                  <h1 className="mt-5 text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
                    {slide.title}{" "}
                    <span className="text-brand-600">{slide.highlight}</span>
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {slide.description}
                  </p>

                  {/* Feature Pill Highlights */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {slide.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#solutions"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary-hover"
                    >
                      Explore Solutions
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                    <a
                      href="#quote"
                      className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-background/95 px-6 text-sm font-semibold text-foreground shadow-xs backdrop-blur-sm transition-colors hover:border-brand-400 hover:bg-surface"
                    >
                      Get A Free Quote
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="mt-8 flex items-center gap-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => heroApi?.scrollPrev()}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-xs backdrop-blur-sm transition-colors hover:border-primary hover:bg-brand-50"
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => heroApi?.scrollNext()}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-xs backdrop-blur-sm transition-colors hover:border-primary hover:bg-brand-50"
            >
              &rarr;
            </button>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {slides.map((slide, idx) => (
              <button
                key={slide.badge}
                type="button"
                role="tab"
                aria-selected={idx === selectedIndex}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => heroApi?.scrollTo(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === selectedIndex
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-brand-200 hover:bg-brand-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Unboxed Scrolling Partner Logos Directly Below Hero Content */}
        <div id="partners" aria-label="Our Partners" className="mt-12 border-t border-border/70 pt-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-widest text-brand-700">
              Our Trusted Technology Partners
            </p>
            <span className="hidden text-[11px] font-medium text-muted-foreground sm:inline">
              Certified OEM &amp; Cloud Ecosystem
            </span>
          </div>

          <div className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent"
            />

            <div className="overflow-hidden" ref={partnersRef}>
              <div className="flex touch-pan-y items-center py-1">
                {partners.map((partner) => (
                  <div key={partner.id} className="mr-8 flex-[0_0_auto]">
                    <div className="relative aspect-[5/2] w-32 opacity-85 transition-opacity hover:opacity-100 sm:w-36">
                      <Image
                        src={partner.logoUrl}
                        alt={partner.alt}
                        fill
                        sizes="144px"
                        className="object-contain p-1 mix-blend-multiply"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
