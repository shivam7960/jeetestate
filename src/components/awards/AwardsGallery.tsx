"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { KIND_LABEL, KIND_LABEL_PLURAL, type Award, type AwardKind } from "@/data/awards";
import AwardVisual, { AwardKindIcon } from "./AwardVisual";

type Filter = "all" | AwardKind;

export default function AwardsGallery({ awards }: { awards: Award[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const kinds = useMemo(() => (["award", "certificate", "recognition"] as AwardKind[]).filter((k) => awards.some((a) => a.kind === k)), [awards]);
  const list = useMemo(() => (filter === "all" ? awards : awards.filter((a) => a.kind === filter)), [awards, filter]);
  const current = open !== null ? list[open] : undefined;
  const isOpen = current !== undefined;

  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? null : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        // keep keyboard focus inside the open picture
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close, step]);

  const arrow = "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-white/10 text-white transition-colors hover:bg-gold hover:text-ink";

  return (
    <>
      {kinds.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter awards">
          {(["all", ...kinds] as Filter[]).map((k) => {
            const count = k === "all" ? awards.length : awards.filter((a) => a.kind === k).length;
            const active = filter === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(k)}
                className={`min-h-11 border px-5 text-sm font-medium transition-colors ${active ? "border-ink bg-ink text-white" : "border-mist bg-white text-charcoal hover:border-gold-deep hover:text-gold-deep"}`}
              >
                {k === "all" ? "All" : KIND_LABEL_PLURAL[k]} <span className={active ? "text-white/70" : "text-slate"}>({count})</span>
              </button>
            );
          })}
        </div>
      )}

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((a, i) => (
          <li key={a.id} id={`award-${a.id}`} className="scroll-mt-28">
            <button
              type="button"
              aria-label={`View ${a.title}, ${a.issuer}, ${a.year}`}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpen(i);
              }}
              className="group flex h-full w-full flex-col border border-mist bg-white text-left transition-shadow hover:shadow-lg"
            >
              <span className="relative block aspect-[4/5] overflow-hidden border-b border-mist">
                <AwardVisual award={a} sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-deep">
                  {KIND_LABEL[a.kind]} · {a.year}
                </span>
                <span className="font-display mt-2 text-lg leading-snug text-ink">{a.title}</span>
                <span className="mt-1 text-sm text-slate">{a.issuer}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title}, ${current.issuer}, ${current.year}`}
          className="fixed inset-0 z-[100] flex flex-col bg-ink/95 text-white"
          onClick={close}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between px-4 py-2 sm:px-6" onClick={(e) => e.stopPropagation()}>
            <span className="text-sm text-white/70" aria-live="polite">
              {(open ?? 0) + 1} / {list.length}
            </span>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="flex h-12 w-12 items-center justify-center hover:text-gold">
              <X size={26} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            {list.length > 1 && (
              <button
                type="button"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className={`${arrow} left-2 sm:left-5`}
              >
                <ChevronLeft size={26} aria-hidden="true" />
              </button>
            )}
            <div className="relative h-full max-h-[70vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              {current.image ? (
                <Image
                  key={current.id}
                  src={current.image}
                  alt={current.alt ?? `${current.title}, ${current.issuer}, ${current.year}`}
                  fill
                  sizes="(min-width: 768px) 768px, 92vw"
                  className="object-contain"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-gold">
                  <AwardKindIcon kind={current.kind} size={96} />
                </div>
              )}
            </div>
            {list.length > 1 && (
              <button
                type="button"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className={`${arrow} right-2 sm:right-5`}
              >
                <ChevronRight size={26} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="mx-auto w-full max-w-2xl px-6 pb-8 pt-4 text-center" onClick={(e) => e.stopPropagation()}>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">
              {KIND_LABEL[current.kind]} · {current.year}
            </p>
            <h2 className="font-display mt-2 text-2xl leading-snug">{current.title}</h2>
            <p className="mt-1 text-white/75">{current.issuer}</p>
            {current.description && <p className="mt-3 text-sm leading-relaxed text-white/70">{current.description}</p>}
          </div>
        </div>
      )}
    </>
  );
}
