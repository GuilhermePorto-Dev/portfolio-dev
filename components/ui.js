import Reveal from "./Reveal";

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ id, className = "", children, ...props }) {
  return (
    <section id={id} className={`py-24 sm:py-32 ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro, id }) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-fg text-balance sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted text-pretty sm:text-lg">{intro}</p>}
    </Reveal>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]";

const buttonVariants = {
  primary: "bg-fg text-bg hover:bg-white",
  secondary: "border border-line-strong bg-white/[0.02] text-fg hover:border-white/25 hover:bg-white/[0.05]",
  ghost: "text-muted hover:text-fg",
};

export function Button({ href, variant = "primary", external = false, className = "", children, ...props }) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...externalProps} {...props}>
      {children}
    </a>
  );
}

export function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[0.72rem] text-muted">
      {children}
    </span>
  );
}
