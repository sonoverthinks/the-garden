import { getAllPosts } from "@/lib/mdx";
import Link from "next/link";

function formatDate(dateStr?: string) {
  if (!dateStr) return "----------";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "----------";
  return d.toISOString().slice(0, 10);
}

export default async function GardenIndexPage() {
  const posts = await getAllPosts();

  return (
    <main className="space-y-8">
      <header className="space-y-2 pb-6 border-b border-border">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Garden
          </h1>
          <span className="font-mono text-xs text-ink-muted">
            {posts.length} {posts.length === 1 ? "note" : "notes"}
          </span>
        </div>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Working notes, study references, and technical experiments. Browse by
          folder in the directory or scan the full chronological index below.
        </p>
      </header>

      <section>
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted mb-3">
          All Notes
        </h2>
        <ul className="divide-y divide-border border-t border-b border-border">
          {posts.map((post) => {
            const folder = post.slug.includes("/")
              ? post.slug.split("/").slice(0, -1).join("/")
              : "";

            return (
              <li key={post.slug}>
                <Link
                  href={`/garden/${post.slug}`}
                  className="group block py-3.5 hover:bg-surface px-2 -mx-2 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <span className="text-sm font-medium text-ink group-hover:underline underline-offset-4">
                      {post.meta.title}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-xs text-ink-muted shrink-0">
                      {folder && <span>{folder}/</span>}
                      <span>
                        {formatDate(post.meta.lastUpdated || post.meta.date)}
                      </span>
                    </div>
                  </div>
                  {post.meta.description && (
                    <p className="text-xs text-ink-secondary mt-1">
                      {post.meta.description}
                    </p>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
