# Traffic Engine design system v2

## Foundations
Premium operational B2B UI; navy navigation #10233B, teal action #087E76, neutral surface/background, semantic status colors. Use existing theme variables for light/dark/system; locally available system font, no external asset or font fetches. Four application icon identities (business building, studio palette, agency briefcase, control shield); app accent differences only on launcher icons. Do not create distinct visual systems.

## Components and hierarchy
- Shared header with product identity, language, theme, app navigation, attention, help and explicitly labeled demo role.
- Shared sidebar with app name, grouped icon+text links, active page; links preserve context. Mobile bottom bar shows high-frequency permitted tasks, More opens menu. Touch targets at least 40–44px for major controls; keyboard focus visible, safe-area padding on bottom nav.
- Page header has human-readable task title, explicit scope, brief purpose and next action when available. Scope selection is centralized. Use sections and visually separated task lists. A project change resets stale local forms.
- Primary teal action, outlined secondary, text links for navigation. Dialogs use native modal semantics, Esc, return focus and explicit close; dangerous actions retain existing confirmation. Tables retain semantic headers and horizontally scroll within their region; no body overflow.
- Common panel radius 14px, 16px base spacing, 15px app body, 28–38px page titles, 18px section titles; scale down responsively. Use appropriate icon labels, short headings, not color alone.
- Attention items show numeric counts only if derived from local records. Empty/error/loading states explicit. Existing demo boundary always visible; do not imply real charges or actions.
- All new strings in seven dictionaries. Preserve RTL-unrelated existing seven locale behavior, browser locale detection and saved choice; no network localization.

## Acceptance targets
Public launcher and four app shells, desktop and 375/390px mobile, dark and light, search and keyboard. Preserve existing actions and mock validation, roles and isolation. Screenshots are evidence, not human sign-off. Stage 8/9 applies the system to deep object editors, calendars and finance/QA detail views.

## Stage 9 components
Operational summary metrics, group tiles, device battery/status, QA readiness steps, job activity timeline, invoice inspector, finance navigation, connector cards and preference/install panels use the same Stage 7 tokens and Stage 8 object workflow styles. Safe-area insets, minimum mobile controls and responsive panels preserve the four-app shell. Mobile overflow tested at 375px and prior 390/768/1440 checks retained. No claim of comprehensive device/accessibility certification.
