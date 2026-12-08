import { MOU_IN_PROCESS, MOU_PARTNERS, MOU_PHOTOS } from "@/lib/data";

// Monogram fallback for partners without a logo file (e.g. a person, not a company).
// Skips titles and small words so "Asst. Commissioner Raffia Haider" -> "RH".
function initials(name: string) {
  const skip = new Set(["asst.", "assistant", "commissioner", "dr.", "mr.", "mrs.", "ul", "of", "and", "e", "&"]);
  const words = name.split(" ").filter((w) => w && !skip.has(w.toLowerCase()));
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function PartnerLogo({ name, logo }: { name: string; logo?: string }) {
  if (logo) {
    return (
      <div className="flex h-[7.5rem] items-center justify-center overflow-hidden rounded-2xl border border-neutral-100 bg-white px-4 py-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt={`${name} logo`} className="max-h-full max-w-full object-contain" />
      </div>
    );
  }
  return (
    <div className="flex h-[7.5rem] items-center justify-center rounded-2xl border border-neutral-100 bg-white px-4 py-3">
      <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-calm text-3xl font-bold text-white">
        {initials(name)}
      </span>
    </div>
  );
}

export default function MouPartnersPage() {
  return (
    <div>
      {/* Page head */}
      <section className="border-b border-neutral-200 bg-dots">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <p className="inline-block rounded-full bg-calm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
            Partnerships
          </p>
          <h1 className="mt-5 font-display text-6xl leading-[0.95] text-neutral-900 md:text-8xl">
            MoU <span className="text-outline">Partners</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-neutral-600">
            Fitness Studio works with institutions, organisations and media
            partners across Pakistan — through formal memorandums of understanding
            for training, awareness and community programs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <h2 className="font-display text-4xl text-neutral-900">MoU signings</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {MOU_PHOTOS.map((m) => (
            <figure key={m.src} className="group overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.src} alt={m.caption} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="p-4 text-sm text-neutral-600">{m.caption}</figcaption>
            </figure>
          ))}
        </div>

        <h2 className="mt-16 font-display text-4xl text-neutral-900">Our partners</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MOU_PARTNERS.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded-[2rem] border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-calm hover:shadow-md"
            >
              <PartnerLogo name={p.name} logo={p.logo} />
              <div className="mt-4 px-1 pb-1 text-center">
                <p className="font-bold leading-snug text-neutral-900">{p.name}</p>
                <p className="mt-0.5 text-sm text-neutral-500">MoU partner</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-16 font-display text-4xl text-neutral-900">In process</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MOU_IN_PROCESS.map((p) => (
            <div
              key={p.name}
              className="flex flex-col rounded-[2rem] border border-dashed border-neutral-300 bg-neutral-50 p-4"
            >
              <PartnerLogo name={p.name} logo={p.logo} />
              <div className="mt-4 px-1 pb-1 text-center">
                <p className="font-bold leading-snug text-neutral-900">{p.name}</p>
                <p className="mt-0.5 text-sm text-neutral-500">MoU in process</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
