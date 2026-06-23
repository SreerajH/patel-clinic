import { Star } from "lucide-react";
import { clinic, reviews } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-paper">
      <div className="wrap py-20 sm:py-28">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{"// patient reviews"}</p>
            <h2 className="h-display mt-3 max-w-xl text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-tight text-teal">
              4.9★ across 116 reviews, and they keep saying the same things.
            </h2>
          </div>
          <a
            href={clinic.reviewsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-mono text-[0.78rem] uppercase tracking-[0.14em] text-vital-d underline-offset-4 hover:underline"
          >
            Read on Google →
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={r.name}
              as="article"
              delay={i * 0.08}
              className="flex flex-col rounded-card border border-line bg-sand/40 p-7"
            >
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={15}
                    className="fill-ember text-ember"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-graphite">
                &ldquo;{r.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <span className="font-display text-[0.95rem] font-semibold text-teal">
                  {r.name}
                </span>
                <span className="mono-label">{r.topic}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
