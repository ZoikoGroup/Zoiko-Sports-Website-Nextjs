import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { altBg, line, wrap } from "./shared";

const quickLinks = [
  { question: "Who is responsible for my information?", href: "#clause-02" },
  { question: "What information is collected?", href: "#clause-03" },
  { question: "Why is it used?", href: "#clause-04" },
  { question: "Who is it shared with?", href: "#clause-05" },
  { question: "How long is it kept?", href: "#clause-07" },
  { question: "What are my choices and rights?", href: "#clause-10" },
  { question: "How do I make a request?", href: "#clause-11" },
];

export function ShortAnswers() {
  return (
    <section className={`${altBg} py-8 lg:py-10`}>
      <div className={wrap}>
        <Reveal className="max-w-[780px]">
          <h2 className="font-heading text-[24px] font-extrabold leading-[1.25] text-[#24163A]">Short answers</h2>
          <p className="mt-2 text-[14px] leading-[1.55] text-[#5D5670]">
            A guide to the full policy. It does not replace it. Each link goes to the full clause.
          </p>
        </Reveal>

        <RevealGroup className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => (
            <RevealItem key={item.href}>
              <a
                href={item.href}
                className={`group flex h-full flex-col justify-between rounded-xl border ${line} bg-white px-[19px] py-[17px] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4A3A66] hover:shadow-[0_14px_30px_-22px_rgba(36,22,58,0.35)]`}
              >
                <span className="font-heading text-[15px] font-extrabold leading-[1.35] text-[#24163A]">
                  {item.question}
                </span>
                <span className="mt-1.5 text-[13.5px] font-normal text-[#4A3A66] underline underline-offset-2 group-hover:text-brand-blue">
                  Read the full clause
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
