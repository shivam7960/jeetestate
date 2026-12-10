"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { KIND_LABEL, type Award } from "@/data/awards";
import AwardVisual from "./AwardVisual";

/** Swipeable row of featured awards. Arrows scroll one screen; at the end they wrap around. */
export default function AwardsCarousel({ awards }: { awards: Award[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  function scrollByPage(direction: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (direction === 1 && atEnd) el.scrollTo({ left: 0, behavior });
    else if (direction === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior });
    else el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior });
  }

  const arrowBtn =
    "flex h-12 w-12 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-white";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Featured awards and certificates">
      <ul
        ref={trackRef}
        className="-mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {awards.map((a) => (
          <li key={a.id} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[30%] xl:w-[23.5%]">
            <Link
              href={`/awards#award-${a.id}`}
              className="group block h-full border border-mist bg-white transition-shadow hover:shadow-lg"
            >
              <span className="relative block aspect-[4/5] overflow-hidden border-b border-mist">
                <AwardVisual award={a} sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 30vw, (min-width: 640px) 44vw, 78vw" />
              </span>
              <span className="block p-5">
                <span className="block text-[11px] font-semibold uppercase tracking-widest text-gold-deep">
                  {KIND_LABEL[a.kind]} · {a.year}
                </span>
                <span className="font-display mt-2 line-clamp-2 block text-lg leading-snug text-ink">{a.title}</span>
                <span className="mt-1 line-clamp-1 block text-sm text-slate">{a.issuer}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollByPage(-1)} aria-label="Previous awards" className={arrowBtn}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollByPage(1)} aria-label="Next awards" className={arrowBtn}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
        <Link href="/awards" className="btn btn-ink">
          View all awards
        </Link>
      </div>
    </div>
  );
}
