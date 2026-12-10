import Image from "next/image";
import { BadgeCheck, ScrollText, Trophy } from "lucide-react";
import { KIND_LABEL, type Award, type AwardKind } from "@/data/awards";

export function AwardKindIcon({ kind, size = 44, className }: { kind: AwardKind; size?: number; className?: string }) {
  const Icon = kind === "certificate" ? ScrollText : kind === "recognition" ? BadgeCheck : Trophy;
  return <Icon size={size} strokeWidth={1.25} aria-hidden="true" className={className} />;
}

/** The photo of an award or certificate, fitted inside its box without cropping.
 *  Without a photo, a simple icon is shown instead. */
export default function AwardVisual({ award, sizes }: { award: Award; sizes: string }) {
  return (
    <span className="relative block h-full w-full bg-ivory">
      {award.image ? (
        <Image
          src={award.image}
          alt={award.alt ?? `${award.title}, ${award.issuer}, ${award.year}`}
          fill
          sizes={sizes}
          className="object-contain p-4"
        />
      ) : (
        <span className="flex h-full w-full flex-col items-center justify-center gap-3 text-gold-deep">
          <AwardKindIcon kind={award.kind} />
          <span className="text-[11px] font-semibold uppercase tracking-widest text-slate">{KIND_LABEL[award.kind]}</span>
        </span>
      )}
    </span>
  );
}
