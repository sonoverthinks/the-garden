import Link from "next/link";
import { getGardenTree } from "@/lib/mdx";
import FileTree from "@/app/components/FileTree";

export default function GardenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tree = getGardenTree();

  return (
    <div className="relative max-w-3xl mx-auto px-6 py-12 min-h-[calc(100vh-10rem)]">
      <aside className="hidden xl:block absolute top-12 bottom-12 right-full mr-8 w-48">
        <div className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto pr-4 border-r border-border">
          <div className="flex items-baseline justify-between mb-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Directory
            </span>
            <Link
              href="/garden"
              className="font-mono text-xs text-ink-muted hover:text-ink underline underline-offset-4 decoration-border hover:decoration-ink"
            >
              index
            </Link>
          </div>
          <FileTree tree={tree} />
        </div>
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
