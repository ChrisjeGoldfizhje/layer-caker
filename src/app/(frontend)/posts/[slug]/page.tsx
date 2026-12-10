import { cachedSanity } from "@/sanity/lib/live";
import { POST_QUERY, POSTS_SLUGS_QUERY } from "@/sanity/lib/queries";
import type { POST_QUERY_RESULT } from "@/sanity/types";
import { notFound } from "next/navigation";
import Link from "next/link";

// With Cache Components, awaiting params requires sample params for build-time validation.
// An empty array is a build error, so fall back to a placeholder (handled by notFound()) when there are no posts yet.
export async function generateStaticParams() {
  const { data } = await cachedSanity({
    query: POSTS_SLUGS_QUERY,
    perspective: "published",
    stega: false,
  });
  const slugs = (data as Array<{ slug: string | null }>)
    .filter((p): p is { slug: string } => Boolean(p.slug))
    .map(({ slug }) => ({ slug }));
  return slugs.length > 0 ? slugs : [{ slug: "__placeholder__" }];
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { data } = await cachedSanity({
    query: POST_QUERY,
    params: await params,
    stega: false,
  });
  // next-sanity gebruikt een eigen @sanity/client (v7), daardoor komen de typegen-types niet automatisch door
  const post = data as POST_QUERY_RESULT;

  if (!post) {
    notFound();
  }

  return (
    <main className="container mx-auto grid grid-cols-1 gap-6 p-12">
      <h1 className="text-4xl font-bold text-balance">{post?.title}</h1>
      <hr />
      <Link href="/posts">&larr; Return to index</Link>
    </main>
  );
}