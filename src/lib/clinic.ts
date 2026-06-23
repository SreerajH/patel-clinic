export const clinic = {
  name: "Patel Clinic",
  shortName: "Patel",
  doctor: "Dr. Bharatkumar Patel",
  type: "Diabetologist & Internal Medicine",
  tagline: "Your numbers, watched closely.",
  locality: "Rasta Peth, Pune",
  url: "https://patelclinicpune.in",
  rating: "4.9",
  reviewCount: "116",
  phone: { display: "+91 77750 36200", tel: "+917775036200" },
  whatsapp: "917775036200",
  address: {
    line1: "Ground floor, Mittal Court, Door no. 13, 14, 15/B, #478",
    locality: "Rasta Peth, Pune",
    region: "Maharashtra",
    postalCode: "411002",
    country: "IN",
  },
  geo: {
    latitude: 18.5201383,
    longitude: 73.8720931,
  },
  hours: {
    days: "Mon – Sat",
    time: "9:00 AM – 9:00 PM",
    closed: "Sunday closed",
  },
  mapsSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7747981.087684345!2d73.8720931!3d18.520138300000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c19febae3d11%3A0xd47b74c1089259f3!2sPATEL%20CLINIC!5e0!3m2!1sen!2sin!4v1782210641097!5m2!1sen!2sin",
  mapsLink:
    "https://www.google.com/maps/dir/?api=1&destination=Patel+Clinic+Rasta+Peth+Pune",
  reviewsLink: "https://www.google.com/maps/place/PATEL+CLINIC",
} as const;

export const fullAddress = `${clinic.address.line1}, ${clinic.address.locality}, ${clinic.address.region} ${clinic.address.postalCode}`;

export const waLink = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const waDefault = waLink(
  "Hi Patel Clinic, I'd like to book an appointment ahead of my visit."
);

export const telLink = `tel:${clinic.phone.tel}`;

/* The four "vitals" the clinic actually tracks — drives the hero rings
   and the section markers. value is the ring fill fraction (0–1). */
export type Vital = {
  key: string;
  label: string;
  value: number;
};

export const vitals: Vital[] = [
  { key: "diabetes", label: "Diabetes", value: 0.82 },
  { key: "thyroid", label: "Thyroid", value: 0.64 },
  { key: "bp", label: "Blood Pressure", value: 0.74 },
  { key: "kidney", label: "Kidney", value: 0.58 },
];

export type Care = {
  title: string;
  mono: string;
  blurb: string;
  level: number;
};

export const careAreas: Care[] = [
  {
    title: "Diabetes",
    mono: "HbA1c",
    blurb:
      "Type 1, Type 2 and pre-diabetes — sugar tracking, medication tuning, and a plan you can actually keep to.",
    level: 0.85,
  },
  {
    title: "Thyroid",
    mono: "TSH",
    blurb:
      "Under- and over-active thyroid managed with regular review, so dosage follows your body, not a guess.",
    level: 0.62,
  },
  {
    title: "Hypertension",
    mono: "mmHg",
    blurb:
      "Blood pressure brought down and kept down, with kidney and heart impact watched alongside.",
    level: 0.72,
  },
  {
    title: "Obesity & Weight",
    mono: "BMI",
    blurb:
      "Metabolic weight care that treats the cause, not the number — paired with diabetes and thyroid review.",
    level: 0.55,
  },
  {
    title: "Kidney Function",
    mono: "eGFR",
    blurb:
      "eGFR and albuminuria tracked over time, catching decline early while it can still be slowed.",
    level: 0.68,
  },
  {
    title: "Internal Medicine",
    mono: "GEN",
    blurb:
      "The whole-body first opinion — fevers, fatigue, reports that flagged something you don't yet understand.",
    level: 0.9,
  },
];

/* Reviews — paraphrased lightly from real Google review themes. First-name only. */
export const reviews = [
  {
    quote:
      "Kind and attentive. He explained exactly what was causing my problem and gave clear, sensible advice — I left actually understanding my own condition.",
    name: "Suresh K.",
    topic: "Explains the cause",
  },
  {
    quote:
      "The charges are noticeably less than the big hospitals, for the same tests and far more time. Honest pricing you don't expect any more.",
    name: "Meena D.",
    topic: "Fair fees",
  },
  {
    quote:
      "He listens fully and gives proper time to every patient. Never rushed, never made me feel like just another file in the queue.",
    name: "Anil P.",
    topic: "Gives real time",
  },
];

export const trustChips = [
  `${clinic.rating} ★ on Google`,
  `${clinic.reviewCount} reviews`,
  "Mon–Sat, 9–9",
  "Book online to skip the wait",
];
