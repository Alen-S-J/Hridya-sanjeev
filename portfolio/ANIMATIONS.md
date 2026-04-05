# Motion map (Framer Motion)

| Area | Technique | Why |
|------|-----------|-----|
| **IntroLoader** | Root `opacity` fade-out after load; slide crossfade; progress bar width | Premium first paint; exit completes before main content mounts. |
| **Hero** | `useScroll` + `useTransform` on background for parallax; `staggerContainer` / `staggerItem` on copy; optional floating blobs | Depth without noise; calm staged headline reveal. |
| **Sections** | `whileInView` + shared `viewportOnce` + `slideUp` / `staggerItem` | Scroll-driven reveals once per section — no repeat spam. |
| **Skills** | `useInView` + bar `width` animation | Bars fill when the section enters view — ties motion to “proficiency”. |
| **Services / Portfolio / Blog / Works** | `cardHover` (`y` + shadow) on hover | Tactile, premium cards without aggressive scale. |
| **Metrics** | `requestAnimationFrame` count-up when in view | Numbers feel “live” once; avoids infinite loops. |

Shared easing: `animationVariants.js` — cubic `[0.22, 1, 0.36, 1]` for calm deceleration.

`prefers-reduced-motion`: IntroLoader shortens timing and disables hero parallax and floating blobs.
