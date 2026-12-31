"use client";
import { useState } from "react";

export function SelfCheck({ items, result, waHref, keyword }: { items: string[]; result: string; waHref: string; keyword: string }) {
  const [ticked, setTicked] = useState<boolean[]>(items.map(() => false));
  const count = ticked.filter(Boolean).length;
  return (
    <section className="mt-10 rounded-2xl border-2 border-red-700/20 bg-red-50/60 p-6 shadow-sm">
      <h2 className="text-xl font-semibold tracking-normal text-neutral-900">Quick self-check: tick what sounds like you</h2>
      <p className="mt-2 text-sm text-neutral-600">Be honest. This takes 20 seconds and tells you where to start.</p>
      <div className="mt-5 space-y-3">
        {items.map((item, i) => (
          <label key={item} className="flex cursor-pointer items-start gap-3 rounded-xl bg-white p-4 text-neutral-800 shadow-sm">
            <input
              type="checkbox"
              checked={ticked[i]}
              onChange={() => setTicked(ticked.map((v, j) => (j === i ? !v : v)))}
              className="mt-1 h-5 w-5 shrink-0 accent-red-700"
            />
            <span className="leading-relaxed">{item}</span>
          </label>
        ))}
      </div>
      <p className="mt-5 font-semibold text-neutral-900">
        {count === 0
          ? "Tick the points above to see your result."
          : `You ticked ${count} of ${items.length}. ${count >= 3 ? result : "Even 1 or 2 ticks mean a steady routine will help. Start with the checklist below."}`}
      </p>
      {count > 0 && (
        <a href={waHref} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700">
          Message {keyword} on WhatsApp
        </a>
      )}
    </section>
  );
}

export function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold tracking-normal text-neutral-900">Common questions</h2>
      <div className="mt-5 space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="rounded-xl border border-neutral-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold tracking-normal text-neutral-900"
              aria-expanded={open === i}
            >
              <span>{f.q}</span>
              <span className="text-red-700">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <p className="px-5 pb-5 leading-relaxed text-neutral-700">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ShareButtons({ title, url, prompt }: { title: string; url: string; prompt: string }) {
  const text = encodeURIComponent(`${title} — ${url}`);
  return (
    <section className="mt-10 rounded-2xl bg-neutral-900 p-6 text-white shadow-sm">
      <h2 className="text-xl font-semibold tracking-normal">Send this to a sister who needs it</h2>
      <p className="mt-2 leading-relaxed text-neutral-200">{prompt}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noreferrer" className="rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700">
          Share on WhatsApp
        </a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-200">
          Share on Facebook
        </a>
      </div>
      <p className="mt-4 text-sm text-neutral-300">Save this page too, so your weekly checklist is always one tap away.</p>
    </section>
  );
}

export function StickyWhatsApp({ waHref, keyword }: { waHref: string; keyword: string }) {
  return (
    <a
      href={waHref}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-5 z-40 max-w-[calc(100vw-8.5rem)] truncate rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-lg hover:bg-green-700 md:hidden"
    >
      WhatsApp: {keyword}
    </a>
  );
}
