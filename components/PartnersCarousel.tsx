"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

const partners = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  logoUrl: `/images/${i + 1}.png`,
  alt: `CloudGen Technology Partner ${i + 1}`,
}));

/**
 * Continuous auto-scrolling & draggable partner logo carousel powered by Embla Carousel.
 */
export function PartnersCarousel() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        speed: 1.1,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  return (
    <section
      id="partners"
      aria-label="Our Partners"
      className="overflow-hidden border-y border-border bg-surface py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Our Partners
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Trusted Technology &amp; OEM Ecosystem
          </h2>
        </div>
      </div>

      {/* Embla AutoScroll Carousel */}
      <div className="relative mt-8 w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent sm:w-28"
        />

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y py-2">
            {partners.map((partner) => (
              <div key={partner.id} className="mr-5 flex-[0_0_auto]">
                <div className="flex h-20 w-44 items-center justify-center rounded-xl border border-border bg-background  shadow-xs transition-all hover:border-primary hover:shadow-md">
                  <Image
                    src={partner.logoUrl}
                    alt={partner.alt}
                    width={150}
                    height={56}
                    className="h-[100%] w-auto max-w-[140px] object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
