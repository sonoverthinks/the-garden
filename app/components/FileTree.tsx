"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { TreeNode } from "@/lib/mdx";

function containsActivePath(node: TreeNode, pathname: string): boolean {
  if (node.slug && pathname === `/garden/${node.slug}`) {
    return true;
  }
  if (node.children) {
    return node.children.some((child) => containsActivePath(child, pathname));
  }
  return false;
}

function FileTreeNode({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const pathname = usePathname();
  const hasActiveChild = containsActivePath(node, pathname);
  const [isOpen, setIsOpen] = useState(hasActiveChild);

  if (!node.children) {
    const isActive = pathname === `/garden/${node.slug}`;
    const displayName = node.name.replace(/-/g, " ");

    return (
      <li>
        <Link
          href={`/garden/${node.slug}`}
          className={`flex items-baseline gap-1 py-1 font-mono text-xs transition-colors ${
            isActive ? "text-ink font-semibold" : "text-ink-muted hover:text-ink"
          }`}
        >
          <span className="w-2 shrink-0 text-ink" aria-hidden="true">
            {isActive ? ">" : ""}
          </span>
          <span
            className={
              isActive ? "underline underline-offset-4 decoration-ink" : ""
            }
          >
            {displayName}
          </span>
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="w-full text-left py-1 font-mono text-xs text-ink hover:text-ink-secondary flex items-center gap-1.5 cursor-pointer focus:outline-none"
      >
        <span className="text-ink-muted w-3 inline-block">
          {isOpen ? "-" : "+"}
        </span>
        <span className="font-medium">{node.name}/</span>
      </button>

      {isOpen && (
        <ul
          className={`ml-1.5 pl-2 border-l border-border space-y-0.5 ${
            depth > 0 ? "mt-0.5" : "mt-0.5 mb-1"
          }`}
        >
          {node.children.map((child) => (
            <FileTreeNode
              key={child.slug || child.name}
              node={child}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function FileTree({ tree }: { tree: TreeNode[] }) {
  return (
    <nav aria-label="Garden directory">
      <ul className="space-y-0.5">
        {tree.map((node) => (
          <FileTreeNode key={node.slug || node.name} node={node} />
        ))}
      </ul>
    </nav>
  );
}
