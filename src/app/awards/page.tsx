import type { Metadata } from "next";
import Link from "next/link";
import { Trophy } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import CTASection from "@/components/common/CTASection";
import AwardsGallery from "@/components/awards/AwardsGallery";
import { awards } from "@/data/awards";

export const metadata: Metadata = {
  title: "Awards & Recognition",
  description: "Awards, certificates and recognitions received by JEET ESTATE CONSULTANT.",
  alternates: { canonical: "/awards" },
};

export default function AwardsPage() {
  const total = awards.length;
  const years = awards.map((a) => a.year);
  const first = total > 0 ? Math.min(...years) : null;
  const last = total > 0 ? Math.max(...years) : null;
  const issuers = new Set(awards.map((a) => a.issuer)).size;

  const stats = [
    { value: String(total), label: "Awards & certificates" },
    { value: first === last ? String(first) : `${first}–${last}`, label: "Years covered" },
    { value: String(issuers), label: issuers === 1 ? "Awarding body" : "Awarding bodies" },
  ];

  return (
    <>
      <PageHeader
        seed="awards"
        title="Awards & Recognition"
        intro="Awards, certificates and recognitions received by our team."
        crumbs={[{ label: "Home", href: "/" }, { label: "Awards & Recognition" }]}
      />

      <section className="section-padding bg-ivory">
        <div className="container-width">
          {total === 0 ? (
            <div className="mx-auto max-w-xl border border-mist bg-white p-10 text-center">
              <Trophy size={40} strokeWidth={1.25} className="mx-auto text-gold-deep" aria-hidden="true" />
              <h2 className="font-display mt-4 text-2xl text-ink">Awards and certificates coming soon</h2>
              <p className="mt-3 text-slate">We are adding our awards and certificates here. Please check back shortly.</p>
              <Link href="/contact" className="btn btn-ink mt-6">Contact us</Link>
            </div>
          ) : (
            <>
              <dl className="mb-12 grid grid-cols-3 border border-mist bg-white text-center">
                {stats.map((s, i) => (
                  <div key={s.label} className={`flex flex-col-reverse px-2 py-6 sm:px-6 sm:py-8 ${i > 0 ? "border-l border-mist" : ""}`}>
                    <dt className="mt-1 text-[11px] font-medium uppercase tracking-widest text-slate sm:text-xs">{s.label}</dt>
                    <dd className="font-display text-3xl text-ink sm:text-4xl">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <AwardsGallery awards={awards} />
            </>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
