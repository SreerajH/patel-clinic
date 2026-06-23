import Image from "next/image";
import { Activity, LineChart, Wallet } from "lucide-react";
import Reveal from "./Reveal";

const points = [
  {
    icon: Activity,
    title: "TMT cardiac stress test, in-house",
    body: "The treadmill stress test (TMT) is done right here — no referral, no second appointment across town.",
  },
  {
    icon: LineChart,
    title: "Ongoing tracking, not one-off readings",
    body: "Kidney function (eGFR), sugar and thyroid are reviewed over time, so a slow change is caught while it still matters.",
  },
  {
    icon: Wallet,
    title: "Hospital-grade, at clinic prices",
    body: "The same monitoring big hospitals charge a fortune for — done affordably, by the doctor who reads it himself.",
  },
];

export default function Monitoring() {
  return (
    <section id="monitoring" className="bg-sand">
      <div className="wrap py-20 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-card border border-line shadow-lift">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 mix-blend-multiply"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(20,86,79,0.12), rgba(242,235,221,0.05))",
                }}
              />
              <Image
                src="/images/patel-tmt.png"
                alt="The in-clinic TMT / treadmill cardiac stress-test room at Patel Clinic"
                width={900}
                height={680}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-4 left-4 z-20 rounded-full bg-teal/90 px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-sand backdrop-blur-sm">
                In-house · TMT room
              </span>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow">{"// in-house monitoring & diagnostics"}</p>
              <h2 className="h-display mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-tight text-teal">
                The tests and the follow-up happen under the same roof.
              </h2>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-graphite/80">
                Most clinics send you elsewhere for diagnostics, then read the
                report weeks later. Here the monitoring is the point — done
                in-clinic and reviewed by the same doctor who treats you.
              </p>
            </Reveal>

            <div className="mt-9 grid gap-5">
              {points.map((p, i) => (
                <Reveal
                  key={p.title}
                  delay={i * 0.08}
                  className="flex gap-4 rounded-card border border-line bg-paper/70 p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-vital/12 text-vital-d">
                    <p.icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.05rem] font-semibold text-graphite">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-[0.92rem] leading-relaxed text-muted">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
