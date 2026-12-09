import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { WA_AUDIT_MESSAGE, waLink } from "@/lib/site";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-5 shrink-0", className)}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24ZM8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.37-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43l-.46-.01Z" />
    </svg>
  );
}

const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-base font-semibold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none";

export const btnPrimary = cn(btnBase, "bg-primary text-primary-foreground shadow-card hover:bg-primary/90");
export const btnOutline = cn(btnBase, "border border-primary/30 bg-background text-brand hover:bg-accent");
export const btnOnDark = cn(btnBase, "bg-background text-brand hover:bg-accent focus-visible:outline-background");
export const btnWhatsApp = cn(btnBase, "bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90");

export function WhatsAppButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a href={waLink(WA_AUDIT_MESSAGE)} target="_blank" rel="noopener noreferrer" className={cn(btnWhatsApp, className)}>
      <WhatsAppIcon />
      <span>{children}</span>
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center = true,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <p className="text-sm font-bold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      {sub ? <p className="mt-3 text-base text-muted-foreground sm:text-lg">{sub}</p> : null}
    </div>
  );
}
