import Link from "next/link";
import { getLatestActivity, getRelativeTime } from "@/lib/github";
import { getAllPosts } from "@/lib/mdx";

export const dynamic = "force-dynamic";

function formatDate(dateStr?: string) {
  if (!dateStr) return "----------";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "----------";
  return d.toISOString().slice(0, 10);
}

export default async function Page() {
  const [activities, posts] = await Promise.all([
    getLatestActivity("sonoverthinks", 5),
    getAllPosts(),
  ]);

  const recentPosts = posts.slice(0, 6);

  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-12">
      {/* Intro */}
      <section>
        <p className="text-ink-secondary leading-relaxed max-w-xl">
          This garden is my laboratory. A plain-text archive for long-term
          study, technical notes, and small experiments.
        </p>
      </section>

      {/* Recent Garden Notes */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between pb-2 border-b border-border">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Recent Notes
          </h2>
          <Link
            href="/garden"
            className="font-mono text-xs text-ink-muted hover:text-ink underline underline-offset-4 decoration-border hover:decoration-ink transition-colors"
          >
            all ({posts.length}) -&gt;
          </Link>
        </div>

        <ul className="divide-y divide-border">
          {recentPosts.map((post) => {
            const category = post.slug.includes("/")
              ? post.slug.split("/")[0]
              : "note";
            return (
              <li key={post.slug}>
                <Link
                  href={`/garden/${post.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-[110px_minmax(0,1fr)_auto] items-baseline gap-1 sm:gap-4 py-2.5 hover:bg-surface px-2 -mx-2 transition-colors"
                >
                  <span className="font-mono text-xs text-ink-muted">
                    {formatDate(post.meta.lastUpdated || post.meta.date)}
                  </span>
                  <span className="text-sm text-ink font-medium group-hover:underline underline-offset-4 truncate">
                    {post.meta.title}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {category}/
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Recent GitHub Activity */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between pb-2 border-b border-border">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Activity
          </h2>
          <a
            href="https://github.com/sonoverthinks"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-ink-muted hover:text-ink underline underline-offset-4 decoration-border hover:decoration-ink transition-colors"
          >
            github -&gt;
          </a>
        </div>

        {activities.length > 0 ? (
          <ul className="divide-y divide-border">
            {activities.map((activity) => (
              <li key={activity.id}>
                <a
                  href={activity.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 sm:grid-cols-[110px_minmax(0,1fr)] gap-1 sm:gap-4 py-2.5 hover:bg-surface px-2 -mx-2 transition-colors"
                >
                  <span className="font-mono text-xs text-ink-muted pt-0.5">
                    {getRelativeTime(activity.date)}
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-medium text-ink group-hover:underline underline-offset-4">
                      {activity.repo}
                    </span>
                    {activity.message && (
                      <p className="text-sm text-ink-secondary truncate mt-0.5">
                        {activity.message}
                      </p>
                    )}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-mono text-xs text-ink-muted py-2">
            no recent activity found.
          </p>
        )}
      </section>
    </main>
  );
}
