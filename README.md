# AI Growth Advisor v2

Independent portfolio prototype using TensorPass AI Connect, not an official TensorPass product. V2 retains the tested V1 SDK version (0.1.23) and the original `AiConnect`, `connect`, `subscribe`, `session.chat` and `disconnect` integration. The interface, onboarding, prompts, formatting, optional analytics and export are new.

## Run locally on Windows

Extract to a local folder (not Google Drive or a synced folder). In VS Code, open the inner folder containing package.json. Run `npm install` and `npm run dev`, then open the localhost URL printed by Vite. Use Node.js 22.12 or newer. If V1 is running, press Ctrl+C in its terminal first. Keep V1 as a backup. Install AI Wallet from TensorPass's official site and approve the V2 site if asked. Try the sample brief and generate a real plan. No owner API key is required for the original single-answer SDK flow. Use fictional/non-confidential business details.

## PDF export

After generating a plan, click Export PDF. In the browser print dialog select Save as PDF. The print stylesheet hides the landing page and form and prints the generated playbook. This uses browser PDF printing, not a PDF server. Copy preserves the original Markdown text. Formatting supports headings, lists and bold using text nodes, not arbitrary HTML.

## Optional GA4

Analytics is OFF by default and makes no requests without a valid ID and visitor opt-in. To enable the option, copy `.env.example` to `.env.local`, set `VITE_GA_MEASUREMENT_ID=G-...` to your own GA4 web stream ID, and restart Vite (or set the variable on Vercel and rebuild). Open Privacy & analytics and choose Allow analytics. Disable GA4 Enhanced Measurement in your web stream if you only want these explicit events. Review your privacy notice and consent requirements before public deployment. Turning analytics off stops this demo's subsequent GA4 events; it does not delete previously collected data or necessarily remove cookies already set by Google. The SDK/provider and Google have their own privacy policies. No brief, prompt, response, account identifier or provider name is passed in custom events. GA4 still processes normal browser/device data. No analytics endpoint or credentials are included.

Suggested events: page_view, business_brief_completed (first nonempty offer committed in a page session), ai_connect_started, ai_connect_completed (transition to connected including restored sessions), ai_connect_failed, growth_plan_started, growth_plan_generated, first_plan_generated (once per page load, not per lifetime user), growth_plan_failed, growth_plan_copied, pdf_export_opened (print dialog opened, not confirmed file saved), sample_brief_used. Events before opt-in are not replayed. No real user data or conversion results are included. Use a closed funnel with growth_plan_generated as activation, and interpret restored connections separately from new approvals. Consider retention cohorts after sufficient consented traffic.

## Deploy

`npm run build` creates `dist/`. Publish source on GitHub (exclude node_modules, dist, private information and local env files). Import the repository in Vercel, use Vite preset, build command npm run build and output directory dist. No environment variable is required unless enabling analytics. Test the live HTTPS site with AI Wallet, as approval may differ by origin. Add a short demo and actual observations to your portfolio.

## Test checklist

- Test on desktop and mobile widths; sample brief and all six deliverables.
- Check no-wallet, disconnected, connected, failed generation and successful generation states.
- Copy and export PDF (Save as PDF) after successful output.
- With a configured GA4 ID, verify no tag requests before consent; then use GA4 Realtime/DebugView or network tools to check events after opt-in. Verify no private brief information in event payloads.
- Retest after deployment. Do not claim a live V2 integration test before actually generating a response.

SDK docs: https://tensorpass.app/docs/quickstart/javascript · https://github.com/tensorpass/aiconnect
