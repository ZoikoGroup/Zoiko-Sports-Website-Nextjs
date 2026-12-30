import { altBg, line, wrapWide } from "./shared";

const jumpLinks = [
  { label: "Who it applies to", href: "#clause-01" },
  { label: "Key rules", href: "#clause-02" },
  { label: "Enforcement", href: "#clause-10" },
  { label: "Reporting", href: "#clause-09" },
  { label: "Changes", href: "#clause-12" },
  { label: "Contact", href: "#clause-13" },
];

export function JumpToNav() {
  return (
    <section aria-label="Jump to section" className={`${altBg} pt-[21px] pb-[20px]`}>
      <div className={wrapWide}>
        <h2 className="font-heading text-[13px] font-extrabold uppercase tracking-[0.0769em] text-[#4A3A66]">
          Jump to
        </h2>
        <ul className="mt-[12px] flex flex-wrap gap-[10px]">
          {jumpLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`inline-flex items-center rounded-full border ${line} bg-white px-[19px] py-[13.5px] text-[14.5px] font-bold leading-none text-[#24163A] transition-colors duration-200 hover:border-[#4A3A66] hover:text-brand-blue`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
