import { clinic, fullAddress, telLink } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="bg-teal text-sand">
      <div className="wrap py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="flex items-center gap-2.5 font-display text-[1.3rem] font-semibold text-white">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-md bg-white/15 text-sm font-bold"
              >
                P
              </span>
              Patel Clinic
            </p>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-sand/75">
              Diabetes, thyroid, blood pressure and kidney monitoring in Rasta
              Peth, Pune — with in-house diagnostics and fair fees. Metabolic
              health, kept under watch.
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-sand/60">
              Visit
            </p>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-sand/85">
              {fullAddress}
            </p>
            <p className="mt-3 font-mono text-[0.85rem] text-sand/85">
              {clinic.hours.days} · {clinic.hours.time}
            </p>
            <p className="font-mono text-[0.8rem] text-sand/60">
              {clinic.hours.closed}
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-sand/60">
              Contact
            </p>
            <a
              href={telLink}
              className="mt-3 block font-mono text-[0.9rem] text-sand/85 hover:text-white"
            >
              {clinic.phone.display}
            </a>
            <a
              href={clinic.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-[0.9rem] text-sand/85 hover:text-white"
            >
              Get directions →
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-[0.8rem] text-sand/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {2026} Patel Clinic · {clinic.type}
          </p>
          <p>Website by Sreeraj</p>
        </div>
      </div>
    </footer>
  );
}
