"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "./Icons";

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-white active:scale-[0.98]"
      >
        <Mail className="size-4" />
        Enviar e-mail
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm text-fg transition-colors hover:border-white/25 hover:bg-white/[0.04] active:scale-[0.98]"
      >
        {copied ? <Check className="size-4 text-ok" /> : <Copy className="size-4" />}
        {copied ? "Copiado!" : "Copiar e-mail"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "E-mail copiado para a área de transferência" : ""}
      </span>
    </div>
  );
}
