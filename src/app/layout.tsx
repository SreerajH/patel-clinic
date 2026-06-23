import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { clinic, fullAddress, careAreas } from "@/lib/clinic";

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const mono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
  display: "swap",
});

const description =
  "Patel Clinic in Rasta Peth, Pune — diabetes, thyroid, blood pressure and kidney-function monitoring by Dr. Bharatkumar Patel, with in-house TMT cardiac stress testing. 4.9★ across 116 Google reviews. Book online to skip the wait. Call +91 77750 36200.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: {
    default:
      "Patel Clinic | Diabetologist & Internal Medicine, Rasta Peth, Pune",
    template: "%s · Patel Clinic",
  },
  description,
  keywords: [
    "diabetologist Rasta Peth Pune",
    "internal medicine doctor Pune",
    "thyroid specialist Pune",
    "diabetes doctor near me",
    "kidney function monitoring Pune",
    "TMT stress test Pune",
    "Dr. Bharatkumar Patel",
    "Patel Clinic Pune",
    "Mittal Court Rasta Peth",
  ],
  authors: [{ name: clinic.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: clinic.url,
    siteName: clinic.name,
    title:
      "Patel Clinic — Diabetes, Thyroid & Kidney Monitoring in Rasta Peth, Pune",
    description,
    images: [{ url: "/images/patel-doctor.png", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patel Clinic — Metabolic health, kept under watch",
    description,
    images: ["/images/patel-doctor.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14564F",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${clinic.url}/#clinic`,
  name: clinic.name,
  medicalSpecialty: ["Endocrinology", "InternalMedicine"],
  description,
  url: clinic.url,
  telephone: clinic.phone.tel,
  image: `${clinic.url}/images/patel-doctor.png`,
  priceRange: "₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.line1,
    addressLocality: "Rasta Peth, Pune",
    addressRegion: "Maharashtra",
    postalCode: clinic.address.postalCode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.latitude,
    longitude: clinic.geo.longitude,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviewCount,
    bestRating: "5",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  physician: {
    "@type": "Physician",
    name: clinic.doctor,
    medicalSpecialty: "Endocrinology",
  },
  availableService: careAreas.map((c) => ({
    "@type": "MedicalProcedure",
    name: c.title,
  })),
  areaServed: ["Rasta Peth", "Pune", "Maharashtra"],
  isAcceptingNewPatients: true,
  address_full: fullAddress,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${body.variable} ${display.variable} ${mono.variable} bg-paper font-body text-graphite antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
