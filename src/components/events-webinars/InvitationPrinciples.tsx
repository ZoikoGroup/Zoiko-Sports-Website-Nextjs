import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { wrap } from "./shared";

const principles = [
  {
    title: "Published only with an active program",
    text: "A session appears publicly only once its host, rights, agenda and access method are matched to a verified, staffed program.",
  },
  {
    title: "Invitation ≠ platform access",
    text: "Accepting an event invitation never creates a product login, organizational role or tenant membership.",
  },
  {
    title: "Registration lifecycle is explicit",
    text: "Submitted, accepted, waitlisted and declined are always shown as separate, honestly labeled states.",
  },
  {
    title: "Human authority preserved",
    text: "A webinar can inform; venue, safety and competition decisions always stay with the authorized people who run the event.",
  },
];

export function InvitationPrinciples() {
  return (
    <section className="bg-[#24163A] text-[#F6F5F0]">
      <div className={`${wrap} py-16 lg:py-[88px]`}>
        <Reveal className="max-w-[780px]">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.25rem)] font-extrabold leading-[1.2] tracking-tight text-[#F6F5F0]">
            An invitation informs. It never confers access.
          </h2>
          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#F6F5F0]/78">
            A webinar can describe coordination practice and introduce approved speakers. It never creates a product
            login, organizational role, safety authorization or competition decision.
          </p>
        </Reveal>

        <RevealGroup className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <RevealItem key={p.title} className="border-t border-white/18 pt-[18px]">
              <h3 className="font-heading text-[15px] font-bold text-[#F6F5F0]">{p.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#F6F5F0]/68">{p.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
