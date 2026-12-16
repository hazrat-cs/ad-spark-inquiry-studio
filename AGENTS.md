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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site copy, services, results and pricing live in `src/data/*.ts`; pages read from there. Why: one place to edit content.
- Page styling is the class-based CSS ported from the original site, kept in `src/styles.css` below the tokens. Why: keeps the imported design intact; extend those classes rather than restyling with utilities.
- Page images are Lovable asset pointers in `src/assets/*.asset.json`, never hot-linked from other sites. Why: third-party hosts can remove them.
- The contact form saves through the `submitEnquiry` server function (`src/lib/enquiries.functions.ts`) with the admin client; the `enquiries` table has no visitor policies. Why: visitors must never read enquiries.
- Validation rules for the form live in `src/lib/enquiry-schema.ts`, shared by browser and server. Why: one source of truth, covered by `src/test/enquiry-schema.test.ts`.
- Scroll-in animation is CSS only: one selector list under `@supports (animation-timeline: view())` in `src/styles.css`; add a new block's selector there, with no JavaScript that edits classes. Why: class edits before hydration caused React mismatch errors, and content must stay visible without support. Ancestors of revealed blocks use `overflow: clip`, never `hidden`, which would become their scroll timeline.
- Animate position with the `translate`/`scale` properties, not `transform`, on ported classes. Why: several of them already use `transform` for rotation.
- Plan fees are numbers per term in `src/data/pricing.ts`; savings and per-month equivalents come from `planQuote`, never typed by hand. The chosen term is the `term` search param on `/pricing`. Why: one figure to edit, covered by `src/test/pricing.test.ts`.
