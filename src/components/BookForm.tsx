"use client";

import { useMemo, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { clinic, waLink } from "@/lib/clinic";
import Reveal from "./Reveal";

const concerns = [
  "Diabetes / sugar review",
  "Thyroid",
  "Blood pressure",
  "Weight / metabolic",
  "Kidney-function check",
  "TMT / cardiac stress test",
  "General consultation",
];

const times = [
  "Morning (9 AM – 12 PM)",
  "Afternoon (12 – 4 PM)",
  "Evening (4 – 9 PM)",
];

export default function BookForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState(concerns[0]);
  const [time, setTime] = useState(times[0]);

  const link = useMemo(() => {
    const lines = [
      "Hello Patel Clinic, I'd like to book ahead and skip the wait.",
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
      `Concern: ${concern}`,
      `Preferred time: ${time}`,
    ].filter(Boolean);
    return waLink(lines.join("\n"));
  }, [name, phone, concern, time]);

  return (
    <section id="book" aria-label="Book your appointment" className="bg-paper">
      <div className="wrap py-20 sm:py-28">
        <div className="overflow-hidden rounded-card border border-line bg-gradient-to-br from-sand/60 via-paper to-paper shadow-soft">
          <div className="grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">{"// book online"}</p>
              <h2 className="h-display mt-3 text-[clamp(1.8rem,3.2vw,2.4rem)] font-medium leading-tight text-teal">
                Book ahead and we&apos;ll prioritise your slot.
              </h2>
              <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-muted">
                No logins, no backend — fill in a few details and we&apos;ll
                build a ready-to-send WhatsApp message to {clinic.phone.display}.
                Booking ahead means you skip the 45–60 minute walk-in wait.
              </p>

              <div className="mt-8 flex items-start gap-3 rounded-lg border border-line bg-white p-4 text-[0.86rem] text-muted">
                <span className="pulse-dot mt-1.5" aria-hidden="true" />
                <span>
                  Online bookings are seen first — it&apos;s how the clinic
                  actually runs, not a gimmick.
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(link, "_blank", "noopener,noreferrer");
                }}
              >
                <label className="block">
                  <span className="mb-1.5 block text-[0.82rem] font-medium text-graphite">
                    Your name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anil Deshmukh"
                    className="w-full rounded-lg border border-line bg-white px-4 py-3 text-[0.95rem] text-graphite placeholder:text-muted/60 focus:border-vital focus:outline-none"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[0.82rem] font-medium text-graphite">
                    Phone number
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    pattern="[0-9 +-]{6,}"
                    className="w-full rounded-lg border border-line bg-white px-4 py-3 text-[0.95rem] text-graphite placeholder:text-muted/60 focus:border-vital focus:outline-none"
                    required
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[0.82rem] font-medium text-graphite">
                      Concern
                    </span>
                    <select
                      value={concern}
                      onChange={(e) => setConcern(e.target.value)}
                      className="w-full appearance-none rounded-lg border border-line bg-white px-4 py-3 text-[0.95rem] text-graphite focus:border-vital focus:outline-none"
                    >
                      {concerns.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[0.82rem] font-medium text-graphite">
                      Preferred time
                    </span>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full appearance-none rounded-lg border border-line bg-white px-4 py-3 text-[0.95rem] text-graphite focus:border-vital focus:outline-none"
                    >
                      {times.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <button type="submit" className="btn-ember mt-2 w-full sm:w-auto">
                  <CalendarCheck size={17} aria-hidden="true" />
                  Book on WhatsApp (skip the wait)
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
