# V7.5.8 — Exact navigation timing curve

- Applied the client-supplied `cubic-bezier(0.09, 0.84, 0.16, 0.93)` curve to real section scrolling.
- Applied the same curve to the active navigation indicator.
- Scroll duration now scales with travel distance from 0.85 seconds up to a strict 4-second maximum.
- Preserved wheel/touch interruption and reduced-motion behavior.
