"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, CalendarCheck, Star } from "lucide-react";
import { clinic, telLink, waDefault } from "@/lib/clinic";
import VitalsRings from "./VitalsRings";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay },
  });

  return (
    <section id="top" className="relative overflow-hidden bg-sand">
      {/* warm sand → paper wash + thin baselines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sand via-sand to-paper"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(20,86,79,0.05) 1px, transparent 1px)",
          backgroundSize: "100% 44px",
        }}
      />

      <div className="wrap relative grid grid-cols-1 items-center gap-12 pb-16 pt-32 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-40">
        <div>
          <motion.p {...rise(0)} className="eyebrow">
            {clinic.type} · {clinic.locality}
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="h-display mt-4 text-[clamp(2.6rem,5.5vw,4.25rem)] font-medium leading-[1.04] text-teal"
          >
            Your numbers,
            <br />
            watched closely.
            <span className="mt-2 block text-[0.42em] font-normal leading-snug text-graphite/80">
              By a doctor who explains them.
            </span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-graphite/80"
          >
            Diabetes, thyroid, blood pressure and kidney-function monitoring in
            Rasta Peth, Pune — with in-house diagnostics and follow-up, at fees
            far below the big hospitals.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap gap-3">
            <a
              href={waDefault}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ember"
            >
              <CalendarCheck size={17} aria-hidden="true" />
              Book online (skip the wait)
            </a>
            <a href={telLink} className="btn-ghost">
              <Phone size={16} aria-hidden="true" />
              Call now
            </a>
          </motion.div>

          <motion.div
            {...rise(0.32)}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.86rem] text-muted"
          >
            <span className="inline-flex items-center gap-1.5 font-medium text-graphite">
              <Star size={15} className="fill-ember text-ember" aria-hidden="true" />
              {clinic.rating} · {clinic.reviewCount} Google reviews
            </span>
            <span className="hidden h-3 w-px bg-line sm:inline-block" />
            <span className="font-mono text-[0.78rem]">
              {clinic.hours.days} · {clinic.hours.time}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
            delay: reduce ? 0 : 0.3,
          }}
        >
          <VitalsRings />
        </motion.div>
      </div>
    </section>
  );
}
