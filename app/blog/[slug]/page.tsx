import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost, relatedPosts } from "@/lib/blog";
import { BlogCard } from "@/components/BlogCards";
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
    openGraph: { title: post.metaTitle, description: post.description, type: "article" },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <p className="kicker">{post.course}</p>
      <h1 className="mt-2 text-4xl font-bold leading-tight text-neutral-900">{post.title}</h1>
      <p className="mt-4 text-sm font-medium text-neutral-500">{post.date} · {post.readingMinutes} min read · Miss Ayeesha Muzammil, Fitness Studio</p>
      {post.intro.map((p) => <p key={p.slice(0, 40)} className="mt-5 leading-relaxed text-neutral-700">{p}</p>)}
      {post.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-2xl font-bold text-neutral-900">{s.heading}</h2>
          {s.paragraphs.map((p) => <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-neutral-700">{p}</p>)}
          {s.list && <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700">{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}
        </section>
      ))}
      <section className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-neutral-900">Your weekly checklist</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700">{post.checklist.map((i) => <li key={i}>{i}</li>)}</ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold text-neutral-900">Common questions</h2>
        {post.faqs.map((f) => (
          <div key={f.q} className="mt-5">
            <h3 className="font-bold text-neutral-900">{f.q}</h3>
            <p className="mt-1 leading-relaxed text-neutral-700">{f.a}</p>
          </div>
        ))}
      </section>
      {post.disclaimer && <p className="mt-10 rounded-xl bg-red-50 p-5 text-sm leading-relaxed text-neutral-700">{post.disclaimer}</p>}
      <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-neutral-900">Join the {post.course}</h2>
        <p className="mt-2 leading-relaxed text-neutral-700">4-week course in Urdu. Saudi Arabia 200 SAR, UAE 200 AED. See the full program, then message us on WhatsApp.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={post.courseHref} className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-800 hover:border-red-700 hover:text-red-700">See the {post.course}</Link>
          <a href={waLink(post.whatsappKeyword)} target="_blank" rel="noreferrer" className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700">WhatsApp: {post.whatsappKeyword}</a>
        </div>
        <p className="mt-5 font-semibold text-neutral-900">{post.urduLine}</p>
      </div>
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-neutral-900">More guides for you</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {relatedPosts(post).map((p) => <BlogCard key={p.slug} post={p} />)}
        </div>
      </section>
    </article>
  );
}
