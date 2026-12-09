import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { auditRequestSchema } from "@/lib/audit";
import { submitAuditRequest } from "@/lib/audit.functions";
import { WA_AUDIT_MESSAGE, waLink } from "@/lib/site";

import { btnPrimary, WhatsAppButton } from "./whatsapp";

type Field = "shopName" | "city" | "mobile";
const empty: Record<Field, string> = { shopName: "", city: "", mobile: "" };

const fields: { name: Field; label: string; placeholder: string; autoComplete: string; type: string }[] = [
  { name: "shopName", label: "Shop name", placeholder: "e.g. Sharma Kirana Store", autoComplete: "organization", type: "text" },
  { name: "city", label: "City", placeholder: "e.g. Ahmedabad", autoComplete: "address-level2", type: "text" },
  { name: "mobile", label: "Mobile number (WhatsApp)", placeholder: "98765 43210", autoComplete: "tel", type: "tel" },
];

export function AuditForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState<{ shopName: string; city: string } | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);
  const submit = useServerFn(submitAuditRequest);
  const mutation = useMutation({ mutationFn: submit });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Guard against a second submit from Enter or a fast double-tap while the
    // first request is still in flight; the button's disabled state alone does
    // not stop a keyboard submit.
    if (mutation.isPending) return;
    const parsed = auditRequestSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "shopName" || key === "city" || key === "mobile") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(
      { data: values },
      {
        onError: () => {
          // Static hosting (socialriser.com) has no server function: hand the
          // same details to WhatsApp instead of losing the lead.
          setFallback(
            waLink(
              `Hi, I want a free Google visibility audit. Shop: ${parsed.data.shopName}, City: ${parsed.data.city}, Mobile: ${parsed.data.mobile}`,
            ),
          );
        },
        onSuccess: () => {
          setSent({ shopName: parsed.data.shopName, city: parsed.data.city });
          setValues(empty);
        },
      },
    );
  }

  return (
    <section id="audit">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Free audit</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
            Is Your Business Ready to Grow Online?
          </h2>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            Discover opportunities to improve your website, Google visibility and online customer reach. Get a
            personalised initial business audit from SocialRiser.
          </p>
          <ul className="mt-6 space-y-3 font-medium">
            {["What is working on your Google presence", "What is missing or incorrect", "What to fix first"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <CheckCircle2 className="size-5 shrink-0 text-brand" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          {sent ? (
            <div role="status" className="text-center">
              <CheckCircle2 className="mx-auto size-14 text-brand" aria-hidden="true" />
              <h3 className="mt-3 text-2xl font-extrabold">Thank you! We got your request.</h3>
              <p className="mt-2 text-muted-foreground">
                We will prepare the audit for {sent.shopName} ({sent.city}) and send the report to your WhatsApp
                number.
              </p>
              <WhatsAppButton className="mt-6 w-full">
                Chat on WhatsApp now
              </WhatsAppButton>
              <button
                type="button"
                onClick={() => setSent(null)}
                className="mt-2 min-h-11 px-3 text-sm font-semibold underline underline-offset-4"
              >
                Add another business
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-label="Free business audit form">
              <div className="space-y-4">
                {fields.map((f) => {
                  const error = errors[f.name];
                  return (
                    <div key={f.name}>
                      <label htmlFor={`audit-${f.name}`} className="block text-sm font-semibold">
                        {f.label}
                      </label>
                      <input
                        id={`audit-${f.name}`}
                        name={f.name}
                        type={f.type}
                        inputMode={f.name === "mobile" ? "tel" : "text"}
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        maxLength={f.name === "mobile" ? 20 : f.name === "city" ? 60 : 100}
                        value={values[f.name]}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, [f.name]: e.target.value }));
                          // Clear this field's error as soon as the visitor starts correcting it.
                          if (error) setErrors((prev) => ({ ...prev, [f.name]: undefined }));
                        }}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={error ? `audit-${f.name}-error` : undefined}
                        className="mt-1.5 block min-h-12 w-full rounded-xl border border-input bg-background px-4 text-base placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive"
                      />
                      {error ? (
                        <p id={`audit-${f.name}-error`} className="mt-1.5 text-sm font-semibold text-destructive">
                          {error}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              {mutation.isError ? (
                <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm font-semibold text-destructive">
                  We could not save your request here. Please{" "}
                  <a className="underline" href={fallback ?? waLink(WA_AUDIT_MESSAGE)} target="_blank" rel="noopener noreferrer">
                    message us on WhatsApp
                  </a>
                  .
                </p>
              ) : null}
              <button type="submit" disabled={mutation.isPending} className={`${btnPrimary} mt-6 w-full disabled:opacity-70`}>
                {mutation.isPending ? "Sending…" : "Get My Free Business Audit"}
              </button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                We only use your details to prepare and send your audit. We never share them with anyone else. See our{" "}
                <Link to="/privacy" className="underline underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
