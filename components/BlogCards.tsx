import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="blog-scope flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden">
        <Image src={post.image} alt={post.imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        <span className="absolute left-3 top-3 rounded-full bg-red-700 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">{post.whatsappKeyword}</span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-red-700">{post.course}</p>
        <h3 className="mt-3 text-lg font-semibold leading-relaxed tracking-normal text-neutral-900">
          <Link href={`/blog/${post.slug}`} className="hover:text-red-700">{post.title}</Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">{post.description}</p>
        <p className="mt-4 text-xs font-medium text-neutral-500">{post.readingMinutes} min read · Miss Ayeesha Muzammil · WhatsApp keyword: {post.whatsappKeyword}</p>
        <Link href={`/blog/${post.slug}`} className="mt-4 text-sm font-bold text-red-700 hover:text-red-800">Read the guide →</Link>
      </div>
    </article>
  );
}

export default function LatestBlogCards() {
  return (
    <section className="blog-scope mx-auto max-w-7xl px-4 py-14">
      <p className="kicker">Fitness Studio Blog</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-normal md:text-3xl text-neutral-900">Guides for women in Saudi Arabia, UAE and Pakistan</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.slice(0, 3).map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
      <Link href="/blog" className="mt-8 inline-block rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700">See all blog guides</Link>
    </section>
  );
}
