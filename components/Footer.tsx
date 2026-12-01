import Image from "next/image";
import Link from "next/link";

/**
 * Light-themed footer using centralized design tokens with zero dark backgrounds.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-tint text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/logo.png"
                alt="CloudGen Infotech"
                width={160}
                height={44}
                className="h-15 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              CloudGen Infotech Pvt. Ltd. — Your one-stop partner for Microsoft Azure, M365, ERP
              automation, cybersecurity, and managed IT across Delhi NCR and Mumbai.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              IT Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
              <li><a href="#solutions" className="hover:text-brand-700">Azure Cloud &amp; WVD</a></li>
              <li><a href="#solutions" className="hover:text-brand-700">Tally, SAP &amp; NAV on Cloud</a></li>
              <li><a href="#solutions" className="hover:text-brand-700">Microsoft 365 &amp; Adobe</a></li>
              <li><a href="#solutions" className="hover:text-brand-700">Sophos &amp; Cyber Security</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
              <li><Link href="/services" className="hover:text-brand-700">Services</Link></li>
              <li><Link href="/#partners" className="hover:text-brand-700">Our Partners</Link></li>
              <li><Link href="/about" className="hover:text-brand-700">About CloudGen</Link></li>
              <li><Link href="/#faq" className="hover:text-brand-700">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
              <li>Noida (Sector-57) &bull; Mumbai (Thane)</li>
              <li>
                <a href="mailto:info@cloudgeninfo.com" className="hover:text-brand-700">
                  info@cloudgeninfo.com
                </a>
              </li>
              <li>
                <a href="tel:+911204517655" className="hover:text-brand-700">
                  +91-120-4517655
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; 2026 CloudGen Infotech Pvt. Ltd. All rights reserved.</p>
          <p>Designed by: <Link href="https://macreel.co.in/" target="_blank" className="hover:text-brand-700">Macreel Infosoft Pvt. Ltd.</Link></p>
        </div>
      </div>
    </footer>
  );
}
