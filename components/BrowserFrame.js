import { Lock } from "./Icons";

// Moldura de navegador minimalista para capturas e demonstrações.
export default function BrowserFrame({ url, locked = false, children }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-[#0d0e12] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-3 border-b border-line px-3.5 py-2.5" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-[60%] items-center gap-1.5 truncate rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[0.68rem] text-subtle">
          {locked && <Lock className="size-3 shrink-0" />}
          <span className="truncate">{url}</span>
        </div>
        <div className="w-[42px]" />
      </div>
      {children}
    </div>
  );
}
