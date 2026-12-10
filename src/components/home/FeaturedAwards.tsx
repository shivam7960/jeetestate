import SectionHeading from "@/components/common/SectionHeading";
import AwardsCarousel from "@/components/awards/AwardsCarousel";
import { featuredAwards } from "@/data/awards";

/** Hidden until at least one award is added in src/data/awards.ts. */
export default function FeaturedAwards() {
  if (featuredAwards.length === 0) return null;
  return (
    <section className="section-padding bg-white">
      <div className="container-width">
        <SectionHeading title="Awards & Recognition" intro="Awards and certificates received by our team." />
        <div className="mt-12">
          <AwardsCarousel awards={featuredAwards} />
        </div>
      </div>
    </section>
  );
}
