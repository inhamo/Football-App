# Castle PSL app — 50-source design review

Reviewed 18 July 2026. These references were used as principles, not as a visual template. The resulting direction is **Zimbabwe Matchday Editorial**: emotional photography and club identity in hero areas; calm, aligned, accessible data everywhere else.

## Native mobile foundations

1. [Apple — Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles): start with purpose, hierarchy and consistency.
2. [Apple — Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility): make the primary experience perceivable and adaptable from the beginning.
3. [Apple — Typography](https://developer.apple.com/design/human-interface-guidelines/typography): preserve legibility, hierarchy and Dynamic Type behavior.
4. [Apple — Color](https://developer.apple.com/design/human-interface-guidelines/color): use color for meaning and identity, never as the only signal.
5. [Apple — Layout](https://developer.apple.com/design/human-interface-guidelines/layout): keep important content inside predictable safe areas.
6. [Apple — Navigation and search](https://developer.apple.com/design/human-interface-guidelines/navigation-and-search): preserve location and make back behavior obvious.
7. [Apple — Motion](https://developer.apple.com/design/human-interface-guidelines/motion): motion should explain state and respect Reduce Motion.
8. [Apple — Loading](https://developer.apple.com/design/human-interface-guidelines/loading): communicate progress without blocking people longer than necessary.
9. [Material 3 — Foundations](https://m3.material.io/foundations): build decisions from a reusable system rather than screen-by-screen decoration.
10. [Material 3 — Color overview](https://m3.material.io/styles/color/overview): separate primary, surface and semantic roles.
11. [Material 3 — Typography overview](https://m3.material.io/styles/typography/overview): use a deliberate, limited type scale.
12. [Material 3 — Layout overview](https://m3.material.io/foundations/layout/understanding-layout/overview): use responsive structure, margins and panes.
13. [Material 3 — Navigation bar](https://m3.material.io/components/navigation-bar/overview): keep top-level destinations few, stable and labeled.
14. [Material 3 — Tabs](https://m3.material.io/components/tabs/overview): tabs switch peer content and must clearly expose selection.
15. [Material 3 — Lists](https://m3.material.io/components/lists/overview): align repeating content to stable columns and touch rows.
16. [Material 3 — Motion overview](https://m3.material.io/styles/motion/overview): use motion to show relationships, not to decorate.

## Accessibility and implementation

17. [WCAG 2.2](https://www.w3.org/TR/WCAG22/): target AA as a baseline.
18. [WAI — Contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): body text needs reliable foreground/background contrast.
19. [WAI — Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html): controls, borders and states also need contrast.
20. [WAI — Use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html): pair color with text, shape or position.
21. [WAI — Target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum): protect touch accuracy with size or spacing.
22. [WAI — Target size enhanced](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced): aim for 44×44 on important touch controls.
23. [WAI — Focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible): focus must remain easy to locate.
24. [WAI — Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html): preserve content without squeezing it illegibly; scroll data tables when necessary.
25. [WAI — Text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html): layouts must survive increased spacing.
26. [React Native — Accessibility](https://reactnative.dev/docs/accessibility): provide roles, labels and native assistive behavior.
27. [React Native — Performance](https://reactnative.dev/docs/performance): protect frame rate and keep expensive work off interaction frames.
28. [React Native — Images](https://reactnative.dev/docs/images): size, bundle and cache imagery deliberately.
29. [React Native — Text](https://reactnative.dev/docs/text): keep text inside Text components and handle scaling intentionally.
30. [Expo — Using custom fonts](https://docs.expo.dev/develop/user-interface/fonts/): bundle fonts so typography is available offline and predictable.
31. [Expo — Assets](https://docs.expo.dev/develop/user-interface/assets/): bundle critical images to avoid slow remote-image screens.

## Mature product systems

32. [Carbon — Productive typography](https://carbondesignsystem.com/elements/typography/type-sets/): compact product typography should remain systematic and readable.
33. [Carbon — Data tables](https://carbondesignsystem.com/components/data-table/style/): use fixed row rhythm, aligned columns and minimum column spacing.
34. [Carbon — Spacing](https://carbondesignsystem.com/elements/spacing/overview/): use a finite spacing scale.
35. [Carbon — Color usage](https://carbondesignsystem.com/elements/color/usage/): assign colors semantic jobs.
36. [Atlassian — Applying typography](https://atlassian.design/foundations/typography/applying-typography): concise headings, readable sizes and hierarchy through tokens.
37. [Atlassian — Spacing](https://atlassian.design/foundations/spacing): consistent spatial rhythm improves density and predictability.
38. [Atlassian — Color](https://atlassian.design/foundations/color): distinguish text, surface, border and interaction roles.
39. [Atlassian — Accessibility](https://atlassian.design/foundations/accessibility): accessibility belongs in components and design review.
40. [Fluent 2 — Motion](https://fluent2.microsoft.design/motion): keep motion functional, natural, consistent and brief.
41. [Fluent 2 — Typography](https://fluent2.microsoft.design/typography): establish a disciplined hierarchy that works at product density.
42. [Fluent 2 — Color](https://fluent2.microsoft.design/color): let neutrals do most of the work and reserve accents for meaning.
43. [U.S. Web Design System — Design tokens](https://designsystem.digital.gov/design-tokens/): encode type, color and spacing decisions into reusable tokens.
44. [U.S. Web Design System — Typography](https://designsystem.digital.gov/components/typography/): treat typography as both micro- and macro-layout.
45. [GOV.UK — Typography](https://design-system.service.gov.uk/styles/typography/): make information plain, readable and scannable.

## Football product patterns

46. [Premier League — Official app](https://www.premierleague.com/en/pl-app): connect matchday, verified scores, statistics, stories and fantasy through stable top-level navigation.
47. [Premier League — Fantasy FAQ](https://www.premierleague.com/en/about/faq/fantasy): make fixtures, tables, stats and fantasy research cross-navigable.
48. [Sofascore — Match and player coverage](https://www.sofascore.com/): drill from a match into line-ups, players, form and competition context.
49. [Sofascore — Line-up redesign](https://www.sofascore.com/news/sofascores-redesigned-lineup-feature-take-match-analysis-to-the-next-level): make every player in a line-up a rich analytical entry point.
50. [OneFootball — App structure](https://onefootballsupport.zendesk.com/hc/en-us/articles/4412970161937-What-does-the-OneFootball-app-offer): separate match data, news and followed entities while preserving deep links.

## Decisions applied

- One family, Archivo, with real bundled weights from Regular through Black.
- Neutral canvas and white data surfaces; Castle red only for identity, selection and primary action.
- 8-point spacing rhythm, 10–12px component radii, and fewer decorative cards.
- Stable badge/name/time columns for fixtures; horizontally scrollable full tables.
- Minimum 44px touch areas for important actions.
- Every squad row is an actionable player-profile link with a visible chevron and accessibility label.
- Local critical assets and restrained loading behavior; no remote images on season screens.
- Expressive heroes for stories, clubs and players; restrained typography for stats and match data.
