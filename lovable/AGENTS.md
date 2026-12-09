<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Landing sections live in `src/components/landing/`; `src/routes/index.tsx` only composes them. Why: keeps the route file small and each section editable alone.
- All WhatsApp links are built with `waLink(WA_AUDIT_MESSAGE)` from `src/lib/site.ts`; no per-button messages. Why: the number and pre-filled text are set in one place.
- The audit form saves through `submitAuditRequest` (`src/lib/audit.functions.ts`) into `public.audit_requests` using the server admin client; the table has no visitor-facing access. Why: leads must be stored but never readable from the browser.
- Form rules are the zod schema in `src/lib/audit.ts`, shared by the form and the server function. Why: one source of truth for validation.
- The primary color is brand blue with white `text-primary-foreground`; blue text on light backgrounds uses `text-brand`; WhatsApp buttons alone use `bg-whatsapp` with `text-whatsapp-foreground`. Why: contrast, and green stays reserved for WhatsApp.
- `Header`, `Footer`, `FloatingWhatsApp` (desktop) and `MobileActionBar` (phones; hides while `#audit` is on screen, pages pad their bottom for it) live in `src/components/landing/layout.tsx` and link to home sections with `<Link to="/" hash="...">`; text pages use `SimplePage`. Why: the same nav works from every route.
- Contact details and social links are constants in `src/lib/site.ts`. Why: set in one place.
- Photos live as real files in `src/assets/` (downloaded from Lovable CDN 2026-12-09) so the static socialriser.com build is self-contained; `*.asset.json` pointers remain as provenance.
- Keep the shared Logo component's light mark sourced from the favicon SVG and use its reversed SVG variant on dark backgrounds. Why: navigation and browser branding stay consistent without changing surrounding page colors.
