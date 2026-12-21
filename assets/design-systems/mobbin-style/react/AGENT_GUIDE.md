---
name: mobbin-style-ui
description: Use the local Mobbin-inspired React UI kit for minimal light interfaces, with explicit source provenance and complete interactive states.
---

Read README.md and tokens/tokens.json. Import components from @mtkit/mobbin-ui and styles from @mtkit/mobbin-ui/styles.css. Prefer Button, IconButton, Card subcomponents, SearchInput, Tabs subcomponents, Badge and Header over reimplementing primitives. Keep tokens semantic, the primary CTA black, cards 24px, controls 44px, and the default theme light. Use only the included Lucide icons. System font is an explicit substitution for Saans. Preserve disabled/loading/error and keyboard support. New status colors and behaviors are implementation additions, not Mobbin official specifications. Do not copy the sample resource names as user data. Read the .prompt.md next to a component when extending it. Use npm run dev to inspect the local interactive preview; npm test and npm run build verify changes.
