# Lovable merge notes

Code exported from Lovable project `socialriser-grow` (https://socialriser-grow.lovable.app)
into this `lovable/` folder, preserving the existing Next.js studio site at repo root.

- `.env` was NOT committed. See `.env.example` for required keys (Supabase).
- Image binaries referenced by `*.asset.json` files (6 industry JPGs, 2 client-work WebPs)
  could not be downloaded from Lovable (403); only the asset reference JSON is included.
  Re-upload those images or export via Lovable GitHub sync to restore them.
- Real client work in portfolio: Adiyash Fitness (adiyashfitness.in) and
  Modern Ladies Parlour (modernladiesparlor.in) — not demos.

## Live on socialriser.com (2026-12-09)
- Workflow builds lovable/ with bun, prerenders static HTML, publishes
  lovable/.output/public to `deploy` branch -> Hostinger.
- Images downloaded from the live Lovable site into src/assets/ (real files,
  replacing *.asset.json pointers) so the static build is self-contained.
- Audit form: server function on Lovable; on static hosting it falls back to
  a WhatsApp deep link with the same details (no secrets in repo; Supabase
  table blocks anon access by design).
- Rollback: old Next.js site is intact at repo root; tag `pre-lovable-live`
  marks the last old-site commit. Restore by reverting the workflow build
  steps to root `npm ci && npm run build` publishing `out/`.
