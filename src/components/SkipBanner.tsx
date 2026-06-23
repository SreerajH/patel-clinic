import { ArrowRight, Clock } from "lucide-react";
import { waDefault } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function SkipBanner() {
  return (
    <section aria-label="Book online to skip the wait" className="bg-paper">
      <div className="wrap py-10 sm:py-12">
        <Reveal className="overflow-hidden rounded-card bg-teal text-white shadow-lift">
          <div className="relative grid grid-cols-1 gap-6 p-7 sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.10]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px)",
                backgroundSize: "40px 100%",
              }}
            />
            <div className="relative">
              <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-sand/80">
                <span className="pulse-dot" aria-hidden="true" />
                The clinic&apos;s killer feature
              </p>
              <h2 className="h-display mt-3 text-[clamp(1.5rem,2.8vw,2.05rem)] font-medium leading-tight">
                Book online and we&apos;ll prioritise your slot.
              </h2>
              <p className="mt-3 flex items-start gap-2 text-[0.98rem] leading-relaxed text-sand/85">
                <Clock size={17} className="mt-1 shrink-0 text-vital" aria-hidden="true" />
                Patients who book ahead are seen first. Walk-ins may wait 45–60
                minutes — a quick message saves you that queue.
              </p>
            </div>
            <div className="relative">
              <a
                href={waDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ember w-full md:w-auto"
              >
                Book to skip the wait
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
