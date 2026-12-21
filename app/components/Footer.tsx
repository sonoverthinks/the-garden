export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-bg mt-16">
      <div className="max-w-3xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-ink-muted">
        <span>© 2026 son dao</span>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/sonoverthinks"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink underline underline-offset-4 decoration-border hover:decoration-ink transition-colors"
          >
            github
          </a>
          <a
            href="https://x.com/sonoverthinks"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink underline underline-offset-4 decoration-border hover:decoration-ink transition-colors"
          >
            x
          </a>
        </div>
      </div>
    </footer>
  );
}
