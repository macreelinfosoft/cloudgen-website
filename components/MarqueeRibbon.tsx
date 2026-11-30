/**
 * Full-width brand ribbon highlighting CloudGen's core platforms and capabilities.
 */
export function MarqueeRibbon() {
  const tags = [
    "Microsoft Azure",
    "Tally on Cloud",
    "SAP on Azure",
    "Microsoft 365",
    "Sophos Security",
    "Windows Virtual Desktop",
    "ERP Automation",
  ];

  return (
    <div className="bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 py-3.5 text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 text-xs font-bold uppercase tracking-wider sm:text-sm">
        {tags.map((tag, index) => (
          <span key={tag} className="inline-flex items-center gap-6">
            <span>{tag}</span>
            {index < tags.length - 1 && (
              <span className="text-brand-100" aria-hidden="true">
                &#10022;
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
