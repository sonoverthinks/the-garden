import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug } from "@/lib/mdx";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import { components } from "@/app/components/MDXComponents";

function formatDate(dateStr?: string) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

export default async function GardenPost({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return notFound();

  const updatedDate = formatDate(post.meta.lastUpdated || post.meta.date);

  return (
    <article className="min-w-0">
        <header className="space-y-3 pb-6 mb-8 border-b border-border">
          <div className="font-mono text-xs text-ink-muted flex flex-wrap items-center gap-1.5">
            <Link
              href="/garden"
              className="hover:text-ink underline underline-offset-4 decoration-border hover:decoration-ink"
            >
              garden
            </Link>
            {slug.map((segment, index) => (
              <span key={`${segment}-${index}`} className="flex items-center gap-1.5">
                <span>/</span>
                <span className={index === slug.length - 1 ? "text-ink" : ""}>
                  {segment}
                </span>
              </span>
            ))}
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink leading-tight">
            {post.meta.title}
          </h1>

          {post.meta.description && (
            <p className="text-sm text-ink-secondary leading-relaxed">
              {post.meta.description}
            </p>
          )}

          {updatedDate && (
            <p className="font-mono text-xs text-ink-muted">
              updated: <span className="text-ink">{updatedDate}</span>
            </p>
          )}
        </header>

        <div className="garden-prose">
          <MDXRemote
            source={post.content}
            components={components}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkMath, remarkGfm],
                rehypePlugins: [
                  rehypeKatex,
                  rehypeSlug,
                  [
                    rehypePrettyCode,
                    {
                      theme: "github-light",
                      keepBackground: false,
                    },
                  ],
                ],
              },
            }}
          />
        </div>
      </article>
  );
}
