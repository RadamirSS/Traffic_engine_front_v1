# Traffic Engine — redesigned release candidate

## Candidate
Stage 9 branch feature/stage-9-control-mobile-release contains Stage 7 and 8 through stacked PRs #7, #8 and #9. Verified application/test SHA 006e552357a4715262b358423cb8722bd875f272; [CI](https://github.com/RadamirSS/Traffic_engine_front_v1/actions/runs/50078532829). Git-linked Vercel preview READY on that SHA, [demo entry](https://traffic-engine-front-v1-ih00a8dws-radamirs-projects-fe4c51cc.vercel.app/demo). Preview may require the owner's Vercel login; authenticated HTTP checks passed. Current main remains de3ea4cbcc405e16a24ec3908e53d1164f650e42. No production alias changed.

## What to verify
1. Open Business App; complete onboarding, verify demo website, edit services, create campaign, approve content and review calendar/results.
2. Open Studio; prepare a campaign, edit publication preview, submit, approve and schedule simulated placement; inspect analytics.
3. Open Agency; inspect only granted client, report/export, revoke grant and verify disappearance.
4. Open Control Center; choose project and authorize fixed sandbox, filter device group, queue valid test, simulate execution, open linked report/device, check monitoring and emergency stop. QA only; no real device actions.
5. Open finance; select business, choose simulated plan, review invoice and transaction history, filter status, inspect internal QA costs separately. Open integrations and filter, simulate connection and sync; inspect status and log.
6. Switch languages/themes and mobile width. In /demo or settings, find installation help. Supported browser may offer install prompt; iOS uses Share/Add to Home Screen. Reopen through /demo; local storage behavior depends on browser/origin. Disconnect internet and navigate: offline notice, reconnect and retry. Existing loaded screens are not a fully offline application.
7. Record owner usability feedback and sign-off; independent task testing remains required. Automated tests are regression evidence, not human acceptance.

## Technical release gate
- 46 unit and 23 Chromium scenarios passed; all 39 screenshot attachments and Playwright report archived. Frozen install, lint, typecheck, build passed. Local browser test covers all four app families; Vercel authenticated HTTP smoke verifies /demo, /admin/devices, /manifest.webmanifest and /sw.js.
- No new dependencies, storage schema or mutation command. Existing version 5 local data retained; preview origin has independent storage.
- Manifest starts /demo; valid 180/192/512 PNG icons; service worker caches only /offline.html and bypasses cache for navigation. No application HTML, API/RSC or record caching; no external traffic.
- Final owner and independent task review, native device/installed PWA verification, broader accessibility and linguistic review remain open. No live integrations, actual payment, backend authentication or production services.

## Promotion and rollback
Do not merge/rebase stacked branches without resolving order. After owner acceptance, integrate #7 then #8 then #9 preserving contents (retarget as appropriate), verify exact combined main candidate and all CI gates. Stage and verify production deployment before promoting; confirm actual domain responds and deployment SHA. Do not silently overwrite previous production demo. Rollback by reverting release merge commits or reverting production deployment; no database migration. If reverting from PWA candidate on same origin, remove service worker registration via a controlled retiring worker or clear browser site data if approved; do not delete stored records automatically. No release promotion authorized in this step.

## Publication authorization — 2026-12-18
The owner explicitly requested integration of all three redesign stages into main and production deployment at the existing stable URL. Since the stacked head contains every prior commit and the tested application tree, integrate PR #9 directly onto main in one merge to avoid intermediate production releases. Verify the resulting tree, CI and Vercel production deployment SHA; verify public HTTP routes. This supersedes the earlier candidate-only promotion restriction, not the separate usability and backend limitations.
