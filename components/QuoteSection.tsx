"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { DotGridPattern } from "@/components/VisualDecorations";

const solutionOptions = [
  "Microsoft Azure & Tally / SAP / NAV Hosting",
  "Microsoft 365 & Adobe Sign Licensing",
  "Cybersecurity (Sophos / Quick Heal / Acronis / Veeam)",
  "ERP Automation & HP / Dell / Lenovo Hardware & AMC",
];

/**
 * Light-themed visual split quote & regional office section.
 */
export function QuoteSection() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState("Delhi NCR");
  const [solution, setSolution] = useState(solutionOptions[0]);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="quote" className="relative overflow-hidden border-t border-border bg-surface py-20">
      <DotGridPattern className="absolute right-8 top-8 h-36 w-36 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Light Photo Frame + Overlapping Brand Quote Card */}
        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-brand-50 shadow-xl lg:px-10 lg:py-8">
            <Image
              src="/images/about-consultation.jpg"
              alt="CloudGen IT consultation"
              fill
              className="hidden object-cover opacity-35 lg:block"
            />

            <div className="relative rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white shadow-xl sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-widest text-brand-100">
                Talk To Us
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                How May We Help You?
              </h2>

              {submitted ? (
                <div className="mt-6 rounded-xl bg-white/20 p-6 text-center backdrop-blur-sm">
                  <p className="text-lg font-bold">Thank you, {name}!</p>
                  <p className="mt-1.5 text-sm text-brand-50">
                    Our {region} team received your enquiry for {solution} and will reach out to{" "}
                    {email} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-white px-5 text-xs font-bold text-brand-800 hover:bg-brand-50"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name *"
                      aria-label="Your Name"
                      className="w-full rounded-lg bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work Email *"
                      aria-label="Work Email"
                      className="w-full rounded-lg bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number *"
                      aria-label="Phone Number"
                      className="w-full rounded-lg bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      aria-label="Region"
                      className="w-full rounded-lg bg-white px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-white"
                    >
                      <option value="Delhi NCR">Delhi NCR / Noida</option>
                      <option value="Mumbai">Mumbai / Thane</option>
                      <option value="Other India">Other Location in India</option>
                    </select>
                  </div>

                  <select
                    value={solution}
                    onChange={(e) => setSolution(e.target.value)}
                    aria-label="Solution Interest"
                    className="w-full rounded-lg bg-white px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-white"
                  >
                    {solutionOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your requirements (e.g., user count, Tally/SAP/M365)..."
                    aria-label="Requirement details"
                    className="w-full rounded-lg bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white"
                  />

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-background px-6 text-sm font-bold text-brand-700 shadow-md transition-colors hover:bg-brand-50"
                  >
                    Get A Free Quote &rarr;
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Right: Trust & Regional Office Cards */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Trusted Across India
          </p>
          <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Why 80+ Enterprises Choose CloudGen
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            No rigid pricing boxes—we tailor every Azure, M365, ERP, and hardware quote to your
            exact team size and operational goals.
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-border bg-surface-elevated p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                  Noida Office (HQ)
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                  Delhi NCR
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                1st Floor, B-32, Sector-57, Noida, Gautam Buddha Nagar, UP – 201301
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-elevated p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                  Mumbai Office
                </span>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                  Maharashtra
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Bldg B-70, Office 102, Sector-1, Shanti Nagar, Mira Road East, Thane – 401107
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 rounded-xl border border-border bg-surface-elevated p-5 shadow-xs">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Email Us</p>
                <a
                  href="mailto:info@cloudgeninfo.com"
                  className="text-sm font-bold text-foreground hover:text-brand-600"
                >
                  info@cloudgeninfo.com
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Call Us</p>
                <a
                  href="tel:+911204517655"
                  className="text-sm font-bold text-foreground hover:text-brand-600"
                >
                  +91-120-4517655
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
