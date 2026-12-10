# Motion Choreography Plan — Kunshan Linghong Hardware Co., Ltd.

## Runtime Principles (motion-standards.md + better-motion)
- Normal motion mode preserves true viewport-entered reveal choreography for EVERY main section on EVERY public route (`VIS-MOTION-NO-PREMATURE-COMPLETION`: never mark un-entered offscreen blocks as completed via 15s timeout).
- All scroll reveals, interactive states, Three.js cell animations, and KPI count-ups respect `@media (prefers-reduced-motion: reduce)` (`VIS-MOTION-FAIL-SAFE-CONTENT-VISIBILITY`).
- Pause/Play controls provided on Hero Banner carousel & 3D Process Cell.

## 4 Selected Motion Scenes
1. **Hero Commercial Carousel (`hero-banner`)**: Clean horizontal slide transition (500ms `cubic-bezier(0.2, 0, 0, 1)`), distinct slide copy fade-stagger (100ms apart), accessible Previous/Next/Dots & Pause toggle.
2. **Verified Factory KPI Count-Up Strip (`verified-kpi-counters`)**: `tabular-nums` intersection-triggered 1.2s ease-out counter animating 2009 / 5,300 m² / 18+ Robotic Lines / 600T max press; screen-reader & reduced-motion render exact final values immediately.
3. **Interactive 3/4 Isometric Three.js Progressive Stamping & Busbar Cell (`threejs-busbar-cell`)**: Smooth procedural 4-step continuous assembly cycle (`01 Progressive Stamping` -> `02 Precision Bending` -> `03 Insulation / Overmolding` -> `04 CMM Inspection`) synchronized with a 4-segment progress bar and interactive procurement selector (`Insulation Type`, `Conductor Gauge`) driving live 3D geometry transforms; reduced-motion renders static SVG engineering diagram + interactive configuration selector.
4. **Section-Gated Staggered Reveals & Accessible Accordion (`viewport-reveals`)**: `once: true` IntersectionObserver (threshold 0.08, safety opacity restore if needed WITHOUT marking un-visited sections completed) revealing product cards (`12px` rise, 300ms ease-out), process steps, dual IATF certificate cards, and smooth accessible FAQ accordions.
