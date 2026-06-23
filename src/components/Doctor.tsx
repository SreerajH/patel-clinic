import Image from "next/image";
import { Quote } from "lucide-react";
import { clinic } from "@/lib/clinic";
import Reveal from "./Reveal";

const promises = [
  "Explains the cause, not just the prescription",
  "Gives proper time to every patient",
  "Fees noticeably below the big hospitals",
];

export default function Doctor() {
  return (
    <section id="doctor" className="bg-paper">
      <div className="wrap py-20 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto max-w-sm">
              <div className="relative overflow-hidden rounded-card border border-line shadow-lift">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 mix-blend-multiply"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(20,86,79,0.10), rgba(242,235,221,0.06))",
                  }}
                />
                <Image
                  src="/images/patel-doctor.png"
                  alt={`${clinic.doctor}, diabetologist and internal medicine specialist at Patel Clinic`}
                  width={700}
                  height={760}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-3 rounded-card border border-line bg-paper px-4 py-3 shadow-soft">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-vital-d">
                  Rating
                </p>
                <p className="font-display text-[1.3rem] font-semibold text-teal">
                  {clinic.rating}★
                  <span className="ml-1 align-middle font-body text-[0.78rem] font-normal text-muted">
                    / {clinic.reviewCount}
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">{"// meet the doctor"}</p>
              <h2 className="h-display mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-tight text-teal">
                {clinic.doctor}
              </h2>
              <p className="mt-2 font-mono text-[0.8rem] uppercase tracking-[0.14em] text-muted">
                Diabetologist · Internal Medicine
              </p>
              <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-graphite/80">
                A specialist patients describe as genuinely kind — the kind of
                doctor who sits with you until you understand what your reports
                actually mean, then charges fairly for it.
              </p>
            </Reveal>

            <ul className="mt-8 grid gap-3">
              {promises.map((p, i) => (
                <Reveal
                  key={p}
                  as="li"
                  delay={i * 0.07}
                  className="flex items-center gap-3 text-[0.96rem] text-graphite"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-vital"
                  />
                  {p}
                </Reveal>
              ))}
            </ul>

            <Reveal
              delay={0.1}
              className="mt-9 flex gap-4 rounded-card border border-line bg-sand/50 p-6"
            >
              <Quote
                size={26}
                className="shrink-0 text-vital"
                aria-hidden="true"
              />
              <p className="font-display text-[1.12rem] font-medium italic leading-relaxed text-teal">
                &ldquo;He explained exactly what was causing my problem and gave
                the right advice — and charged a fraction of what the hospital
                quoted.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
