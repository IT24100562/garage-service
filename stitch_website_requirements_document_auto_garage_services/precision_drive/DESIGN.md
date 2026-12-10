# Design System Strategy: Engineering Trust

This document outlines the visual language and structural logic for a high-end automotive service interface. It moves beyond the "grease-monkey" aesthetic, instead drawing inspiration from precision engineering and clinical garage environments. 

## 1. Creative North Star: The Precision Atelier
The North Star for this design system is **"The Precision Atelier."** Unlike a standard garage, an atelier is a place of expert craftsmanship. The UI must feel like a high-end diagnostic tool: authoritative, sterile but welcoming, and impeccably organized. We achieve this through "The Technical Offset"—using intentional asymmetry and generous whitespace to avoid the "boxed-in" feel of legacy automotive software.

## 2. Color & Tonal Depth
We utilize a sophisticated palette of deep navy and layered greys to evoke reliability.

### The "No-Line" Rule
**Prohibit 1px solid borders for sectioning.** Physical boundaries are a relic of low-resolution design. In this system, boundaries are defined exclusively through background shifts. For example, a `surface-container-low` section should sit directly against a `surface` background to define its territory.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, like stacked sheets of architectural vellum. 
- **Base Layer:** `surface` (#f9f9fb) for the main canvas.
- **Sectioning:** Use `surface-container-low` (#f3f3f5) for large content areas.
- **Actionable Containers:** Use `surface-container-lowest` (#ffffff) for primary cards to create a soft "pop" against the darker sections.

### Signature Textures
- **The "Engine Glow" Gradient:** For primary CTAs and Hero backgrounds, use a subtle linear gradient from `primary` (#00327d) to `primary-container` (#0047ab) at a 135-degree angle. This adds a "soul" to the technical blue, preventing it from looking flat or corporate.
- **Glassmorphism:** For floating navigation or modal overlays, use `surface-container-lowest` with 80% opacity and a `24px` backdrop-blur.

## 3. Typography: The Technical Voice
We pair the architectural strength of **Manrope** with the utilitarian clarity of **Inter**.

- **Display & Headlines (Manrope):** These are our "Brand Anchors." Manrope’s geometric nature feels engineered. Use `display-lg` (3.5rem) with `-0.02em` letter-spacing for high-impact editorial moments (e.g., "The Gold Standard of Engine Care").
- **Body & Labels (Inter):** Inter is our "Diagnostic Voice." It is used for all functional data. Use `body-md` (0.875rem) for service descriptions to maintain a clean, technical density.
- **The Contrast Ratio:** Always pair `on-surface` (#1a1c1d) with `surface` variants to ensure AAA accessibility, reflecting the "high-contrast dark text" required for readability in high-light garage environments.

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are forbidden. We use "Ambient Lift."

- **The Layering Principle:** Depth is achieved by stacking. Place a `surface-container-lowest` card (Pure White) on a `surface-container-high` section (#e8e8ea) to create a natural lift.
- **Ambient Shadows:** If a floating element (like a Quote Calculator) requires a shadow, use a 32px blur with 6% opacity, tinted with the `on-surface` color. 
- **The Ghost Border Fallback:** If a container requires more definition, use the `outline-variant` token at **15% opacity**. Never use a 100% opaque border.

## 5. Components

### Buttons: The "Interaction Engine"
- **Primary:** `primary-container` background with a subtle inner-glow (1px top-highlight). Shape: `md` (0.375rem) roundedness. Hover state: Shift to `primary` with a slight 2px vertical lift.
- **Tertiary:** No background, `on-surface` text with an underline that only appears on hover.

### Service Cards: The "Diagnostic Block"
- **Forbid Divider Lines.** Separate the "Service Name" from "Price" using a `spacing-8` (2rem) vertical gap or a subtle background shift to `surface-container-highest` for the price tag area.
- **Roundedness:** Apply `xl` (0.75rem) to the outer container for a modern, approachable feel.

### Input Fields: "Technical Entry"
- **Style:** Use a `surface-container-high` background with no border. Upon focus, transition the background to `surface-container-lowest` and add a `2px` bottom-bar in `primary`.
- **Labels:** Always use `label-md` in `on-surface-variant` (#434653) for a technical, "form-filling" aesthetic.

### Additional Automotive Components
- **The "Service Progress" Gauge:** A custom horizontal bar using `primary` for completed stages and `outline-variant` (at 20% opacity) for upcoming steps.
- **The "Quick-Dial" Floating Action:** A `primary` circle with a blurred `surface-tint` shadow for prominent emergency contact.

## 6. Do’s and Don’ts

### Do
- **Do** use asymmetrical layouts. Let a service image bleed off the edge of the screen while the text stays on the grid.
- **Do** use `spacing-20` (5rem) or `spacing-24` (6rem) for section breathing room. Reliability is communicated through "calm" whitespace.
- **Do** use `tertiary` (#651f00) sparingly for urgent "Service Required" alerts—it provides a sophisticated alternative to "Standard Red."

### Don’t
- **Don’t** use 1px dividers between list items. Use `spacing-4` padding and background shifts.
- **Don’t** use "pure black" (#000000). Always use `on-surface` (#1a1c1d) to keep the look premium and soft.
- **Don’t** use sharp 0px corners. Even a "technical" look requires the `sm` (0.125rem) or `md` (0.375rem) tokens to feel modern and high-end.