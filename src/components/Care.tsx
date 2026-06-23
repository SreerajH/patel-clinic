import { careAreas } from "@/lib/clinic";
import Reveal from "./Reveal";

function LevelRing({ value }: { value: number }) {
  const r = 15;
  const circ = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
      <circle
        className="ring-track"
        cx="20"
        cy="20"
        r={r}
        fill="none"
        strokeWidth="3.5"
      />
      <circle
        className="ring-fill"
        cx="20"
        cy="20"
        r={r}
        fill="none"
        stroke="var(--vital)"
        strokeWidth="3.5"
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - value)}
      />
    </svg>
  );
}

export default function Care() {
  return (
    <section id="care" className="bg-paper">
      <div className="wrap py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow">{"// what we manage"}</p>
          <h2 className="h-display mt-3 max-w-2xl text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-tight text-teal">
            The long-term conditions that need watching, not just one visit.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {careAreas.map((c, i) => (
            <Reveal
              key={c.title}
              as="article"
              delay={(i % 3) * 0.06}
              className="group flex flex-col gap-4 bg-paper p-7 transition-colors hover:bg-sand/40"
            >
              <div className="flex items-start justify-between">
                <LevelRing value={c.level} />
                <span className="mono-label">{c.mono}</span>
              </div>
              <h3 className="font-display text-[1.2rem] font-semibold text-graphite">
                {c.title}
              </h3>
              <p className="text-[0.94rem] leading-relaxed text-muted">
                {c.blurb}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
