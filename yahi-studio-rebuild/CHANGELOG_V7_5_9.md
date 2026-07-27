# V7.5.9 — Refined navigation easing and exact section alignment

- Softened the supplied navigation curve from `cubic-bezier(0.09, 0.84, 0.16, 0.93)` to `cubic-bezier(0.11, 0.76, 0.20, 0.95)`.
- Reduced the normal distance-to-duration multiplier while preserving the 4-second hard maximum.
- Navigation now stops at each section’s true top edge, so the section divider aligns with the top of the viewport instead of stopping below the floating navigation bar.
- Applied the same refined easing to the active navigation indicator and labels.
- Native hash alignment now follows the same zero-offset section positioning.
