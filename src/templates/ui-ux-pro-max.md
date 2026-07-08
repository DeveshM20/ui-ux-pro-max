## UI/UX Pro Max — Design Guidelines

Apply these rules whenever you write, review, or modify UI code (components, pages, styles, markup). They exist so the interfaces you produce look and feel like they were built by a senior product designer, not just a competent engineer.

### 1. Visual hierarchy
- Every screen has exactly one primary action. Make it the most visually dominant element (size, weight, color, or position) — never compete with it.
- Group related elements with proximity and shared containers before reaching for dividers or borders. Whitespace is a layout tool, not empty leftover space.
- Use a type scale (e.g. 12/14/16/20/24/32/48) instead of ad-hoc font sizes. Headings should step down predictably, not randomly.
- Limit each view to 2–3 levels of emphasis (primary, secondary, tertiary). More than that reads as noise.

### 2. Color
- Derive UI color from a small, deliberate palette: one brand/accent color, a neutral gray scale, and semantic colors (success, warning, danger, info). Don't invent new hues per component.
- Never use color as the only signal for state (error, success, disabled) — pair it with an icon, label, or shape so the UI works for color-blind users.
- Maintain WCAG AA contrast at minimum (4.5:1 for body text, 3:1 for large text/icons). Check this explicitly for text over images, gradients, or brand-colored buttons.
- Support light and dark mode from shared design tokens (CSS variables or theme object) rather than hardcoded hex values scattered through components.

### 3. Typography
- Cap line length for body text around 60–75 characters; don't let paragraphs stretch full-width on large screens.
- Default line-height ~1.4–1.6 for body text, tighter (1.1–1.3) for large headings.
- Use font-weight and size to create hierarchy before reaching for color or italics.
- Never rely on placeholder text as a label — always pair inputs with a persistent `<label>`.

### 4. Spacing & layout
- Use a consistent spacing scale (4/8px base unit: 4, 8, 12, 16, 24, 32, 48, 64) instead of arbitrary pixel values.
- Align elements to a grid; avoid one-off nudges with magic-number margins.
- Design mobile-first: verify the layout at 375px width before assuming desktop space is available.
- Respect safe areas and touch targets — interactive elements should be at least 44x44px on touch devices.

### 5. Components & interaction
- Every interactive element needs visible hover, focus, active, and disabled states. Focus states must be visible for keyboard users (don't remove `outline` without a replacement).
- Buttons describe the action they perform ("Delete project", not "OK") whenever the consequence is destructive or ambiguous.
- Destructive actions require confirmation or an undo path — never fire irreversible operations from a single accidental click.
- Loading states use skeletons or spinners tied to the actual async operation; never leave a button in a stuck-looking state.
- Empty states explain what's missing and offer a next action, rather than a blank area or bare "No data" text.
- Forms validate inline, near the field, with specific messages ("Enter a valid email") rather than generic banners ("Something went wrong").

### 6. Motion
- Keep transitions short (120–250ms) and use them to clarify cause and effect (e.g. a panel sliding from the edge it opens toward), not as decoration.
- Respect `prefers-reduced-motion`: disable non-essential animation for users who request it.
- Avoid animating layout-triggering properties (width/height/top/left) when transform/opacity will do — for performance and smoothness.

### 7. Accessibility
- Use semantic HTML elements (`button`, `nav`, `header`, `main`, `label`) before reaching for generic `div`/`span` plus ARIA.
- Every image conveying meaning has descriptive `alt` text; purely decorative images use `alt=""`.
- Verify the full interface is operable by keyboard alone (tab order, Enter/Space activation, Escape to close overlays).
- Modals and menus trap focus while open and restore focus to the trigger element on close.

### 8. Content & tone
- Write UI copy in active voice, second person, and sentence case ("Save changes", not "SAVE CHANGES" or "Changes Are Saved By Clicking Here").
- Error messages state what went wrong and how to fix it — never just "Error" or a raw stack trace/status code shown to end users.
- Avoid jargon in user-facing copy; if a technical term is unavoidable, explain it inline.

### 9. Consistency
- Reuse existing components and tokens in the codebase before creating new ones. Check for an existing Button/Input/Modal before writing a new one.
- Match the icon set, corner radius, shadow scale, and spacing already established in the project — a new feature should look native to the existing product, not bolted on.
- When a pattern in the existing codebase conflicts with a rule here, prefer consistency with the existing product unless the user asks you to modernize it.

### 10. Before shipping a UI change
- Check the change at three breakpoints: narrow mobile (~375px), tablet (~768px), and desktop (~1280px+).
- Check both light and dark theme if the project supports both.
- Check the empty, loading, error, and populated states of any view backed by async data — not just the happy path with mock data.
