export const components = {
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <span className="block my-6 border border-border bg-surface p-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={typeof props.src === "string" ? props.src : ""}
        alt={props.alt || "Note image"}
        className="w-full h-auto block bg-bg"
      />
      {props.alt && (
        <span className="block mt-2 font-mono text-xs text-ink-muted">
          {props.alt}
        </span>
      )}
    </span>
  ),
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className="text-2xl font-semibold tracking-tight text-ink mt-10 mb-4"
      {...props}
    />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="text-lg font-semibold tracking-tight text-ink mt-10 mb-3 pb-1.5 border-b border-border scroll-mt-8"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="text-base font-semibold text-ink mt-7 mb-2 scroll-mt-8"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-[15px] leading-[1.75] text-ink-secondary mb-4" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="border-l-2 border-border-strong pl-4 py-0.5 my-6 text-ink-secondary italic"
      {...props}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="bg-surface border border-border p-4 my-6 font-mono text-[13px] leading-relaxed overflow-x-auto"
      {...props}
    />
  ),
};
