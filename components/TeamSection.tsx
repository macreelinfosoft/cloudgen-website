import Image from "next/image";
import {
  DotGridPattern,
  HalftoneWaveGraphic,
} from "@/components/VisualDecorations";

const teamMembers = [
  {
    name: "Rajesh Verma",
    role: "Cloud & Azure Practice Lead",
    specialty: "Azure & WVD",
    hub: "Noida HQ",
    image: "/images/team-1.jpg",
  },
  {
    name: "Priya Nair",
    role: "Modern Workplace Architect",
    specialty: "M365 & Google Workspace",
    hub: "Mumbai Hub",
    image: "/images/team-2.jpg",
  },
  {
    name: "Amit Kulkarni",
    role: "Cybersecurity & Network Lead",
    specialty: "Sophos & Site Recovery",
    hub: "Mumbai Hub",
    image: "/images/team-3.jpg",
  },
  {
    name: "Neha Sharma",
    role: "ERP & Managed Services Lead",
    specialty: "Tally, SAP & AMC",
    hub: "Noida HQ",
    image: "/images/team-4.jpg",
  },
];

/**
 * Light-themed "Our Team" section showcasing CloudGen's leadership & certified specialists.
 */
export function TeamSection() {
  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-border bg-surface py-20"
    >
      <HalftoneWaveGraphic className="pointer-events-none absolute -left-24 top-8 w-[460px] opacity-55" />
      <DotGridPattern className="pointer-events-none absolute right-8 bottom-8 h-36 w-36 opacity-55" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Our Team
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Meet the Specialists Behind CloudGen
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Certified cloud architects, security engineers, and support leads across Delhi NCR and
            Mumbai dedicated to your business continuity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group overflow-hidden rounded-2xl border border-border bg-background shadow-xs transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-900/5"
            >
              {/* Portrait Frame */}
              <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-surface-tint">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-brand-200 bg-background/95 px-3 py-1 text-[11px] font-bold text-brand-700 shadow-xs backdrop-blur-sm">
                  {member.specialty}
                </span>
              </div>

              {/* Member Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-foreground">{member.name}</h3>
                    <p className="mt-0.5 text-xs font-medium text-brand-600">{member.role}</p>
                  </div>
                  <span className="shrink-0 rounded-md bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground">
                    {member.hub}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
