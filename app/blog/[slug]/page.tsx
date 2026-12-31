import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost, relatedPosts } from "@/lib/blog";
import { BlogCard } from "@/components/BlogCards";
import { SelfCheck, FaqAccordion, ShareButtons, StickyWhatsApp } from "@/components/BlogInteractive";
import { waLink } from "@/lib/data";

export function generateStaticParams() { return BLOG_POSTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.metaTitle} | Fitness Studio`,
    description: post.description,
    keywords: [post.keyword],
    alternates: { canonical: `https://fitnessstudiopk.com/blog/${post.slug}` },
    openGraph: { title: post.metaTitle, description: post.description, type: "article", images: [{ url: `https://fitnessstudiopk.com${post.image}` }] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const url = `https://fitnessstudiopk.com/blog/${post.slug}`;
  return (
    <article className="blog-scope mx-auto max-w-3xl px-4 pb-28 pt-14 md:pb-14">
      <p className="kicker">{post.course}</p>
      <h1 className="mt-2 text-3xl font-semibold leading-snug tracking-normal md:text-4xl text-neutral-900">{post.title}</h1>
      <p className="mt-4 text-sm font-medium text-neutral-500">{post.readingMinutes} min read · Miss Ayeesha Muzammil, Fitness Studio · WhatsApp keyword: {post.whatsappKeyword}</p>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-sm">
        <Image src={post.image} alt={post.imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" priority />
        <span className="absolute left-4 top-4 rounded-full bg-red-700 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">{post.whatsappKeyword}</span>
      </div>

      <div className="mt-8 rounded-2xl border-l-4 border-red-700 bg-red-50/60 p-6">
        <p className="text-xl font-semibold leading-relaxed tracking-normal text-neutral-900">{post.hookQuestion}</p>
        <p className="mt-3 leading-relaxed text-neutral-700">{post.hookAnswer}</p>
      </div>

      {post.intro.map((p) => <p key={p.slice(0, 40)} className="mt-5 leading-relaxed text-neutral-700">{p}</p>)}

      <SelfCheck items={post.selfCheck} result={post.selfCheckResult} waHref={waLink(post.whatsappKeyword)} keyword={post.whatsappKeyword} />

      {post.sections.map((s, si) => (
        <div key={s.heading}>
          <section className="mt-10">
            <h2 className="text-2xl font-semibold tracking-normal text-neutral-900">{s.heading}</h2>
            {s.paragraphs.map((p) => <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-neutral-700">{p}</p>)}
            {s.list && <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700">{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}
          </section>

          {si === 0 && (
            <blockquote className="mt-10 rounded-2xl bg-neutral-900 p-8 text-center shadow-sm">
              <p className="text-2xl font-semibold tracking-normal leading-snug text-white">“{post.pullQuote}”</p>
              <cite className="mt-4 block text-sm font-semibold not-italic text-red-300">Miss Ayeesha Muzammil, Founder, Fitness Studio</cite>
            </blockquote>
          )}

          {si === 1 && (
            <>
              <section className="mt-10 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                <h2 className="bg-neutral-900 p-5 text-xl font-semibold tracking-normal text-white">Your day, hour by hour</h2>
                <table className="w-full text-left">
                  <tbody>
                    {post.routine.map((r) => (
                      <tr key={r.time} className="border-t border-neutral-100">
                        <th className="w-24 p-3 align-top font-bold text-red-700 sm:w-32 sm:p-4">{r.time}</th>
                        <td className="p-3 leading-relaxed text-neutral-700 sm:p-4">{r.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
              <div className="mt-10 rounded-2xl bg-green-50 p-6 shadow-sm">
                <h2 className="text-xl font-semibold tracking-normal text-neutral-900">Want this routine guided for you, in Urdu?</h2>
                <p className="mt-2 leading-relaxed text-neutral-700">The {post.course} runs for 4 weeks. Saudi Arabia 200 SAR, UAE 200 AED. Message us now and we will guide you step by step.</p>
                <a href={waLink(post.whatsappKeyword)} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700">WhatsApp: {post.whatsappKeyword}</a>
              </div>
            </>
          )}
        </div>
      ))}

      <section className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold tracking-normal text-neutral-900">Your weekly checklist</h2>
        <ul className="mt-4 space-y-3 text-neutral-700">
          {post.checklist.map((i) => (
            <li key={i} className="flex items-start gap-3"><span className="mt-0.5 font-bold text-red-700">✓</span><span className="leading-relaxed">{i}</span></li>
          ))}
        </ul>
      </section>

      <FaqAccordion faqs={post.faqs} />

      {post.disclaimer && <p className="mt-10 rounded-xl bg-red-50 p-5 text-sm leading-relaxed text-neutral-700">{post.disclaimer}</p>}

      <ShareButtons title={post.title} url={url} prompt={post.sharePrompt} />

      <section className="mt-10 flex flex-col gap-5 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:flex-row">
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full">
          <Image src="/training/ceo-portrait-professional.webp" alt="Miss Ayeesha Muzammil, Founder of Fitness Studio" fill className="object-cover" sizes="112px" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-red-700">Written by</p>
          <h2 className="mt-1 text-xl font-semibold tracking-normal text-neutral-900">Miss Ayeesha Muzammil</h2>
          <p className="mt-2 leading-relaxed text-neutral-700">
            Founder of Fitness Studio, a women-only studio in Lahore. Pakistan&apos;s first certified Para-Taekwondo instructor,
            Kukkiwon black belt, certified yoga trainer (University of California), and Pakistan&apos;s first female author of a
            self-defense book. She guides women in Urdu, at home in the Gulf and in Lahore.
          </p>
        </div>
      </section>

      <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold tracking-normal text-neutral-900">Join the {post.course}</h2>
        <p className="mt-2 leading-relaxed text-neutral-700">4-week course in Urdu. Saudi Arabia 200 SAR, UAE 200 AED. See the full program, then message us on WhatsApp.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={post.courseHref} className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-800 hover:border-red-700 hover:text-red-700">See the {post.course}</Link>
          <a href={waLink(post.whatsappKeyword)} target="_blank" rel="noreferrer" className="rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700">WhatsApp: {post.whatsappKeyword}</a>
        </div>
        <p className="mt-5 font-semibold text-neutral-900">{post.whatsappLine}</p>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-normal text-neutral-900">More guides for you</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {relatedPosts(post).map((p) => <BlogCard key={p.slug} post={p} />)}
        </div>
      </section>

      <StickyWhatsApp waHref={waLink(post.whatsappKeyword)} keyword={post.whatsappKeyword} />
    </article>
  );
}
