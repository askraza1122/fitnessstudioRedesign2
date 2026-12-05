import Link from "next/link";
import { COURSE_DURATION, type Program } from "@/lib/data";
import { CoursePriceLine } from "@/components/PriceBlock";

type Props = {
  p: Program;
  index: number;
  className?: string;
  /** Featured split card — taller image, larger title (used for the first
      card and the closing anchor in the programs grid) */
  wide?: boolean;
  showWhoFor?: boolean;
};

/**
 * Horizontal split program card: clean photo on the left, white content
 * panel on the right. Nothing sits on top of the image — number, "Women
 * only" pill, title, description, price and arrow all live in the panel.
 */
export default function ProgramCard({
  p,
  index,
  className = "",
  wide,
  showWhoFor,
}: Props) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/programs/${p.slug}`}
      className={`group grid overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:grid-cols-2 ${className}`}
    >
      {/* Photo — fully clean, no text or badges on top */}
      <div className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={p.title}
          className={`h-56 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-full ${
            wide ? "sm:min-h-[20rem]" : "sm:min-h-[16rem]"
          }`}
        />
      </div>

      {/* White content panel */}
      <div className={`flex flex-col justify-center ${wide ? "p-7 md:p-10" : "p-6 md:p-7"}`}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-4xl leading-none text-red-700">
            {num}
          </span>
          <span className="rounded-full bg-red-700 px-3 py-1 text-xs font-bold text-white">
            Women only
          </span>
        </div>
        <span className="mt-4 inline-flex w-fit rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-700">
          {COURSE_DURATION} · Online &amp; in-person
        </span>
        <h3
          className={`mt-3 font-display leading-none text-neutral-900 ${
            wide ? "text-4xl md:text-5xl" : "text-3xl"
          }`}
        >
          {p.title}
        </h3>
        <p className="mt-3 leading-relaxed text-neutral-600">{p.short}</p>
        {showWhoFor && (
          <p className="mt-3 text-sm text-neutral-500">
            <span className="font-semibold text-neutral-700">
              Who it&apos;s for:
            </span>{" "}
            {p.whoFor}
          </p>
        )}
        <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-5">
          <span className="rounded-full bg-red-50 px-3 py-1.5 text-sm">
            <CoursePriceLine programSlug={p.slug} />
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-lg text-white transition group-hover:bg-red-700">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
