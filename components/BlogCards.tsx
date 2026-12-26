import Link from "next/link";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-widest text-red-700">{post.course}</p>
      <h3 className="mt-3 text-lg font-bold leading-snug text-neutral-900">
        <Link href={`/blog/${post.slug}`} className="hover:text-red-700">{post.title}</Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">{post.description}</p>
      <p className="mt-4 text-xs font-medium text-neutral-500">{post.date} · {post.readingMinutes} min read · Miss Ayeesha Muzammil</p>
      <Link href={`/blog/${post.slug}`} className="mt-4 text-sm font-bold text-red-700 hover:text-red-800">Read the guide →</Link>
    </article>
  );
}

export default function LatestBlogCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <p className="kicker">Fitness Studio Blog</p>
      <h2 className="mt-2 text-3xl font-bold text-neutral-900">Guides for women in Saudi Arabia, UAE and Pakistan</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
      <Link href="/blog" className="mt-8 inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700">See all blog guides</Link>
    </section>
  );
}
