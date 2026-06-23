import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { clinic, fullAddress, telLink } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Visit() {
  return (
    <section id="visit" className="bg-sand">
      <div className="wrap py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow">{"// visit us"}</p>
            <h2 className="h-display mt-3 text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-tight text-teal">
              Rasta Peth, Pune — ground floor, Mittal Court.
            </h2>

            <div className="mt-8 grid gap-5">
              <div className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-teal/10 text-teal">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="mono-label">Address</p>
                  <p className="mt-1 text-[0.96rem] leading-relaxed text-graphite">
                    {fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-teal/10 text-teal">
                  <Clock size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="mono-label">Hours</p>
                  <p className="mt-1 font-mono text-[0.96rem] text-graphite">
                    {clinic.hours.days} · {clinic.hours.time}
                  </p>
                  <p className="text-[0.86rem] text-muted">
                    {clinic.hours.closed}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-teal/10 text-teal">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="mono-label">Phone</p>
                  <a
                    href={telLink}
                    className="mt-1 block font-mono text-[0.96rem] text-graphite hover:text-teal"
                  >
                    {clinic.phone.display}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={clinic.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ember"
              >
                <Navigation size={16} aria-hidden="true" />
                Get directions
              </a>
              <a href={telLink} className="btn-ghost">
                <Phone size={16} aria-hidden="true" />
                Call the clinic
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-card border border-line shadow-soft">
              <iframe
                src={clinic.mapsSrc}
                title="Patel Clinic location on Google Maps"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full sm:h-[450px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
