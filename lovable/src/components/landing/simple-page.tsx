import type { ReactNode } from "react";

import { FloatingWhatsApp, Footer, Header, MobileActionBar } from "./layout";

/** Shell for short text pages (blog, privacy, terms). */
export function SimplePage({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-16 md:pb-0">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:py-20">
        <h1 className="text-4xl font-extrabold leading-tight">{title}</h1>
        {intro ? <p className="mt-4 text-lg text-muted-foreground">{intro}</p> : null}
        <div className="mt-8 space-y-6 leading-relaxed text-foreground/90 [&_h2]:text-xl [&_h2]:font-bold [&_p]:mt-2">
          {children}
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </div>
  );
}
