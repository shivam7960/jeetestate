/** Awards, certificates and recognitions shown on /awards (and the featured ones on the home page).
 *
 *  HOW TO ADD ONE
 *  1. Put the photo or scan in  public/images/awards/  (JPG or WebP, about 1200 px on the long side, under 300 KB).
 *  2. Add an entry to AWARDS below. Use only awards you really received.
 *  3. Push to GitHub. Vercel redeploys by itself.
 *
 *  Example:
 *  {
 *    id: "hdfc-associate-partnership-2005",   // unique, small letters, numbers and hyphens
 *    title: "Associate Partnership Programme",
 *    issuer: "HDFC",
 *    year: 2005,
 *    kind: "award",                           // "award" | "certificate" | "recognition"
 *    image: "/images/awards/hdfc-2005.jpg",   // optional; an icon is shown if you leave it out
 *    alt: "Glass trophy engraved Associate Partnership Programme 2005",   // optional, describe the photo
 *    featured: true,                          // optional; show on the home page (up to 8)
 *    description: "One short line.",          // optional; shown in the large view
 *  },
 *
 *  While AWARDS is empty, the home page section is hidden and /awards shows a "coming soon" message. */

export type AwardKind = "award" | "certificate" | "recognition";

export interface Award {
  id: string;
  title: string;
  issuer: string;
  year: number;
  kind: AwardKind;
  image?: string;
  alt?: string;
  featured?: boolean;
  description?: string;
}

export const KIND_LABEL: Record<AwardKind, string> = {
  award: "Award",
  certificate: "Certificate",
  recognition: "Recognition",
};

export const KIND_LABEL_PLURAL: Record<AwardKind, string> = {
  award: "Awards",
  certificate: "Certificates",
  recognition: "Recognitions",
};

export const AWARDS: Award[] = [
  
    {
    id: "primanti-garden-estate",
    title: "Primanti Garden Estate", // CHANGE: award par jo likha hai
    issuer: "Primanti Garden Estate", // CHANGE
    year: 2024, // CHANGE: asli saal
    kind: "award", // CHANGE: "award" | "certificate" | "recognition"
    image: "/images/awards/primanti-garden-estate.jpg",
    alt: "Framed award from Primanti Garden Estate", // CHANGE: photo ka short description
    featured: true,
  },
  {
    id: "elevate-recognition",
    title: "Elevate Recognition", // CHANGE
    issuer: "Hines & Conscient", // CHANGE
    year: 2024, // CHANGE
    kind: "recognition",
    image: "/images/awards/elevate-recognition.jpg",
    alt: "Framed recognition from Elevate", // CHANGE
    featured: true,
  },
  {
    id: "herohomes-association",
    title: "Herohomes Association", // CHANGE
    issuer: "Hero Reality Pvt Ltd", // CHANGE
    year: 2024, // CHANGE
    kind: "recognition",
    image: "/images/awards/herohomes-association.jpg",
    alt: "Framed recognition from Herohomes", // CHANGE
    featured: true,
  },
  {
    id: "m3m-sales-excellence",
    title: "Sales Excellence Award",
    issuer: "M3M",
    year: 2021, // award par jo saal likha hai wahi daalo
    kind: "award",
    image: "/images/awards/m3m-sales-excellence.jpg",
    alt: "Framed Sales Excellence Award presented to Jeet Estate Consultant by M3M",
    description: "Presented in recognition of sales achievement.",
    featured: true,
  },
];

/** Layout preview only. These show on your own computer (npm run dev) while AWARDS is empty,
 *  and NEVER on the live website. */
const PREVIEW_ONLY: Award[] = [
  { id: "sample-1", title: "Sample award title", issuer: "Awarding body", year: 2024, kind: "award", featured: true, description: "Preview only. Replace with your real award." },
  { id: "sample-2", title: "Sample certificate title", issuer: "Issuing authority", year: 2023, kind: "certificate", featured: true },
  { id: "sample-3", title: "Sample recognition title", issuer: "Awarding body", year: 2022, kind: "recognition", featured: true },
  { id: "sample-4", title: "Sample award with a longer title that wraps onto two lines", issuer: "Awarding body", year: 2021, kind: "award", featured: true },
  { id: "sample-5", title: "Sample certificate", issuer: "Issuing authority", year: 2020, kind: "certificate", featured: true },
  { id: "sample-6", title: "Sample recognition", issuer: "Awarding body", year: 2019, kind: "recognition" },
  { id: "sample-7", title: "Sample award", issuer: "Awarding body", year: 2018, kind: "award" },
  { id: "sample-8", title: "Sample certificate", issuer: "Issuing authority", year: 2017, kind: "certificate" },
];

const source = AWARDS.length === 0 && process.env.NODE_ENV === "development" ? PREVIEW_ONLY : AWARDS;

/** Newest first. */
export const awards: Award[] = [...source].sort((a, b) => b.year - a.year);

/** Home page picks: the ones marked featured, or the newest six if none is marked. Max 8. */
export const featuredAwards: Award[] = (() => {
  const marked = awards.filter((a) => a.featured);
  return (marked.length > 0 ? marked : awards.slice(0, 6)).slice(0, 8);
})();
