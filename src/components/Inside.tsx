import Image from "next/image";
import Reveal from "./Reveal";

const shots = [
  {
    src: "/images/patel-consult.png",
    alt: "Consultation room with a glass-top desk at Patel Clinic",
    caption: "The consultation room — glass-top desk, room to talk.",
    span: "sm:col-span-2",
  },
  {
    src: "/images/patel-waiting.png",
    alt: "Teal-sofa waiting area at Patel Clinic",
    caption: "A calm, comfortable wait.",
    span: "",
  },
  {
    src: "/images/patel-explains.png",
    alt: "Dr. Patel explaining a condition to a patient using a model",
    caption: "Conditions explained with the model in hand.",
    span: "",
  },
];

export default function Inside() {
  return (
    <section className="bg-sand">
      <div className="wrap py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow">{"// inside the clinic"}</p>
          <h2 className="h-display mt-3 max-w-2xl text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-tight text-teal">
            Calm, private and comfortable — warm wood and teal, not cold lab.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {shots.map((s, i) => (
            <Reveal
              key={s.src}
              delay={(i % 2) * 0.08}
              className={`group ${s.span}`}
            >
              <figure className="relative h-full overflow-hidden rounded-card border border-line shadow-soft">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 mix-blend-multiply"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(20,86,79,0.08), rgba(242,235,221,0.05))",
                  }}
                />
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={900}
                  height={620}
                  className="h-full max-h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-graphite/75 to-transparent p-4 pt-10 font-mono text-[0.72rem] text-sand">
                  {s.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
