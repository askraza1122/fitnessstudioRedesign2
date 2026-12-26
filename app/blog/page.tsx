import type { Metadata } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { BlogCard } from "@/components/BlogCards";

export const metadata: Metadata = {
  title: "Blog — Fitness Studio Guides for Gulf Women",
  description: "PCOS, weight loss and pre-marriage guides in simple English for Pakistani women in Saudi Arabia and UAE, with Urdu course guidance on WhatsApp.",
  alternates: { canonical: "https://fitnessstudiopk.com/blog" },
};

export default function BlogPage() {
  return (
    <section className="blog-scope mx-auto max-w-7xl px-4 py-14">
      <p className="kicker">Fitness Studio Blog</p>
      <h1 className="mt-2 max-w-3xl text-3xl font-semibold leading-snug tracking-normal md:text-4xl text-neutral-900">Calm, honest guides for women at home in the Gulf</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-neutral-600">PCOS, weight loss and pre-marriage routines explained simply by Miss Ayeesha Muzammil. Courses are taught in Urdu for Pakistani women in Saudi Arabia and the UAE. No cure claims, no fixed kilo promises.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.map((post) => <BlogCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}
