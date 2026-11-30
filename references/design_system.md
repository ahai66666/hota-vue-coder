# HOTA Design System

## Token Architecture (four layers + EP skin)

| Layer | File | Scope | Role |
|---|---|---|---|
| Primitive | `assets/style/base.css` | `:root` + `.dark` | Brand, neutral and functional palettes, typography, radii and spacing |
| Semantic (light) | `assets/style/light.css` | `:root` | `--color-*` role tokens mapped to primitives (default theme) |
| **Theme (AI-facing)** | `assets/style/theme.css` | `:root` | **The layer custom CSS writes against first** — semantic aliases |
| Semantic (dark) | `assets/style/dark.css` | `.dark` | Dark-mode values for the full semantic set — overrides light via cascade order |
| EP base | `assets/style/element/base.css` | `:root` + `.dark` | Element Plus official base styles + ICT 3.1 `--el-*` variable bridge (light & dark) |
| EP skin | `assets/style/element/{component}.css` | global + `.dark` | ICT 3.1 per-component skin files — one css per EP component, auto-loaded alphabetically after `base.css` |

Custom CSS uses the THEME layer first. Dark mode is free: any token reference auto-flips under `.dark`. Element Plus components flip via the `element/base.css` bridge + `element/{component}.css` skin files (same single-track `.dark` class).

## Tokens

### Primary / Brand

The action brand token is \`--brand: #000000\`. Semantic action colors use black in light mode and neutral white in dark mode for contrast. Hover, active, disabled and selection colors use the neutral palette. The chart palette also uses `--brand-20` (#8ABEF3).

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | #000000 / #FFFFFF | Primary buttons, links, selected tabs |
| `--on-primary` | #FFFFFF / #000000 | Text/icons on primary action fills |
| `--primary-hover` | #2a2a2a / #F3f3f3 | Primary button hover |
| `--primary-active` | #191919 / #dfdfdf | Primary button pressed |
| `--primary-disabled` | #aeaeae / #595959 | Primary button disabled |
| `--primary-container` | #F3f3f3 / translucent white | Light brand bg: selected rows, brand chips |
| `--on-primary-container` | #191919 | Text on primary-container |
| `--primary-fixed` | #000000 | Fixed brand color (all-mode) |
| `--primary-fixed-dim` | #000000 | Fixed block pressed/hover |
| `--on-primary-fixed` | #FFFFFF | Fixed block primary text |
| `--on-primary-fixed-variant` | #FFFFFF | Fixed block secondary text |

### Surface & Content

| Token | Value | Usage |
|-------|-------|-------|
| `--surface` | #F3f3f3 | Page background |
| `--surface-dim` | #FFFFFF | Dimmer page section |
| `--surface-bright` | #FFFFFF | Brightest surface |
| `--on-surface` | #191919 | Primary text |
| `--surface-variant` | #F3f3f3 | Secondary container bg (search input) |
| `--surface-accent-subtle` | `--blue-60` at 5% opacity | Table headers and segmented control tracks |
| `--on-surface-variant` | #777777 | Secondary text, placeholder, date, subtitle |
| `--surface-container-lowest` | #F3f3f3 | Bottom layer — page body |
| `--surface-container-low` | #FFFFFF | Sub-bottom — frosted glass containers |
| `--surface-container` | #FFFFFF | Mid-level — cards |
| `--surface-container-high` | #FFFFFF | Upper — floating menu panels |
| `--surface-container-highest` | #FFFFFF | Top — modals, highest z-level |

### Inverse (dark snackbars/toasts)

| Token | Value | Usage |
|-------|-------|-------|
| `--inverse-surface` | #191919 | Dark toast/snackbar surface |
| `--inverse-on-surface` | #FFFFFF | Text on inverse surface |
| `--inverse-on-surface-variant` | #FFFFFF | Secondary text on inverse surface |
| `--inverse-primary` | #0067D1 | Brand action on inverse surface |

### Functional Colors

| State | Main | On | Container | On-container |
|-------|------|----|-----------|--------------|
| Error | `--error` #E02128 | `--on-error` #FFFFFF | `--error-container` #FEE7E8 | `--on-error-container` #191919 |
| Success | `--success` #09AA71 | `--on-success` #FFFFFF | `--success-container` #E7FBF2 | `--on-success-container` #191919 |
| Critical | `--critical` #F4840C | `--on-critical` #FFFFFF | `--critical-container` #FEF5E8 | `--on-critical-container` #191919 |
| Warning | `--warning` #FCC800 | `--on-warning` #FFFFFF | `--warning-container` #FEFCE0 | `--on-warning-container` #191919 |
| Info | `--info` #2070F3 | `--on-info` #FFFFFF | `--info-container` #EEF3FE | `--on-info-container` #191919 |

Usage: solid state chip → bg `--error` + text `--on-error`; soft badge → text `--error` on bg `--error-container`. Dark mode flips automatically.

### Content, Links & Scrim

A text link with a trailing arrow uses `--on-surface` at rest, `--blue-50` on hover, and `--blue-60` when pressed. Its text and arrow use `--spacing-0` for the gap, share the same color, and stay without an underline on hover or press.

| Token | Value | Usage |
|-------|-------|-------|
| `--text-placeholder` | #aeaeae | Placeholder text |
| `--text-disabled` | #c9c9c9 | Disabled content |
| `--text-inverse-disabled` | #FFFFFF | Disabled content on dark |
| `--interactive-link` | `--blue-50` (#2070F3) | Link text |
| `--interactive-link-hover` | `--blue-60` (#1F55B5) | Link hover |
| `--interactive-link-active` | `--blue-70` (#1B3F86) | Link pressed |
| `--interactive-link-visited` | #715AFB | Visited link |
| `--interactive-link-disabled` | #aeaeae / #c9c9c9 | Disabled link |
| `--scrim` | rgba(22,30,38,0.3) | Modal & drawer mask |
| `--outline` | #c9c9c9 | Default stroke (inputs, cards) |
| `--outline-variant` | #dfdfdf | Weak stroke |
| `--divider` | `--gray-10` (#DFDFDF), both themes | Separator lines, including table rows and splitter bars |
| `--focus-ring` | #000000 / #F3f3f3 | Keyboard-focus outline color |
| `--selected` | #000000 / #F3f3f3 | Selected item border/indicator |

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-inline` | 8px | Horizontal gap (button icon↔text, flex row gap) |
| `--spacing-stack` | 12px | Vertical gap (form Label↔Input, flex column gap) |
| `--spacing-gutter` | 16px | Grid gap between cards |
| `--spacing-inset` | 24px | Inner padding of containers |
| `--spacing-section` | 16px | Gap between page sections |
| `--spacing-page` | 32px | Page edge padding |

The root font size is 16px. The design scale's 0.5 step uses the CSS name `--spacing-0-5`.

| Token | CSS value | At 16px root |
|---|---:|---:|
| `--spacing-0` | 0 | 0px |
| `--spacing-0-5` | 0.125rem | 2px |
| `--spacing-1` | 0.25rem | 4px |
| `--spacing-2` | 0.5rem | 8px |
| `--spacing-3` | 0.75rem | 12px |
| `--spacing-4` | 1rem | 16px |
| `--spacing-5` | 1.25rem | 20px |
| `--spacing-6` | 1.5rem | 24px |
| `--spacing-7` | 2rem | 32px |
| `--spacing-8` | 2.5rem | 40px |
| `--spacing-9` | 3rem | 48px |
| `--spacing-10` | 3.5rem | 56px |
| `--spacing-11` | 4rem | 64px |
| `--spacing-12` | 4.5rem | 72px |
| `--spacing-13` | 5rem | 80px |

### Shadows

Scale (`--shadow-*` defined in light/dark layers, auto-deepens in dark):

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-none` | none | No shadow |
| `--shadow-sm` | 0 1px 6px rgba(0,0,0,0.08) | Initial shadow |
| `--shadow-base` | 0 4px 12px rgba(0,0,0,0.16) | Button/card hover lift |
| `--shadow-md` | 0 8px 24px rgba(0,0,0,0.08) | Medium shadow |
| `--shadow-lg` | 0 8px 24px rgba(0,0,0,0.16) | Dropdowns, floating panels |
| `--shadow-xl` | 0 16px 48px rgba(0,0,0,0.16) | Modal dialogs |
| `--shadow-r-sm` / `--shadow-t-sm` / `--shadow-l-base` / `--shadow-l-md` | — | Directional shadows (right/top/left) |

Semantic aliases (theme layer):

| Token | = | Usage |
|-------|---|-------|
| `--shadow-card` | `--shadow-sm` | Cards |
| `--shadow-popover` | `--shadow-lg` | Popovers, tooltips |
| `--shadow-modal` | `--shadow-xl` | Modals |

### Icon Stroke Width

Use the rendered icon’s width and height to choose the stroke width. The standard sizes are 24, 20, 16, and 12px.

| Icon size | Stroke width |
|---|---:|
| 24 × 24px | 1.5px |
| 20 × 20px | 1.25px |
| 16 × 16px | 1px |
| 12 × 12px | 0.75px |

For the tree expand/collapse control, the 12 × 12px icon uses a 0.75px stroke inside its 16 × 16px click target.

### Fixed Component Dimensions

Use spacing tokens for gaps, margins, and padding. For fixed widths or heights from 2px to 100px, use the size scale. Each `--size_levelN` equals `2 × N` pixels, for levels 1 through 50. Choose the level by the required dimension and reference it from a named component or layout token.

| Dimension | Size token | Example |
|-----------|------------|---------|
| 2px | `--size_level1` | First level |
| 24px | `--size_level12` | `--button-height-small` |
| 28px | `--size_level14` | `--button-height-medium`, the default button size |
| 32px | `--size_level16` | `--button-height-large` and `--input-height-default` |
| 36px | `--size_level18` | `--menu-option-height` for dropdown options |
| 48px | `--size_level24` | Header height and collapsed navigation width |
| 100px | `--size_level50` | Last level |

Use `size="large"` for a 32px button, the default or `size="default"` for a 28px button, and `size="small"` for a 24px button. Apply these heights to primary, secondary, icon-only, and icon-with-text buttons. For icon-only buttons, use `hota-icon-button` to make the button square. Add `text` for the transparent variant. The bordered variant uses the default secondary button appearance. Primary buttons use `--gray-0` text and a `--gray-90` background at rest, `--gray-80` on hover, and `--gray-100` when pressed. Secondary and outlined buttons use `--gray-0` at rest and on hover, and `--gray-05` when pressed.

Single-line text inputs, autocomplete, numeric and IP address inputs, selects, cascaders, and date/time pickers use `--input-height-default` at their default size. Tag inputs and multiple selects can grow when their contents wrap. Textareas size to their rows and resize settings.

The cascader, autocomplete, and select option lists use `--spacing-1` on all sides, `--spacing-0-5` between rows, and `--spacing-2` on each row's left and right sides. Use `--radius-lg` for the panel and `--radius-base` for individual options.

### Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-none` | 0px | Full-width banners, edge-to-edge |
| `--radius-xs` | 2px | Tiny controls (Checkbox) |
| `--radius-base` | 4px | Default — inputs, buttons, tags |
| `--radius-md` | 6px | Segmented control container, default and large |
| `--radius-lg` | 8px | Large — cards |
| `--radius-full` | 999px | Pills, circles (avatars) |
| `--radius-badge` | 4px | Badges, unread dots |
| `--radius-action` | 4px | Buttons, toggles |
| `--radius-container` | 8px | Cards, panels |
| `--radius-overlay` | 8px | Modals, drawers, popovers |

### Border & Outline Width

| Token | Value | Usage |
|-------|-------|-------|
| `--border-width-thin` | 1px | Default stroke |
| `--border-width-thick` | 2px | State indicator — active tab bar |
| `--outline-width-focus` | 1px | Focus ring width (`:focus-visible`) |
| `--outline-offset-gap` | 2px | Gap between element and focus ring |

### Typography

Use numbered role tokens with the CSS `font` shorthand. Each token sets weight, size, line height and family.

```css
font: var(--font-headline-3); /* 16px, Medium 600, line height 1.5 */
```

| Token | Size | Weight | Line height | Usage |
|---|---:|---|---:|---|
| `--font-display-5` | 60px | Medium 600 | 1.25 | Hero title |
| `--font-display-4` | 48px | Medium 600 | 1.375 | Hero subtitle |
| `--font-display-3` | 36px | Medium 600 | 1.375 | Dashboard metrics |
| `--font-display-2` | 30px | Medium 600 | 1.375 | Prominent metrics and section titles |
| `--font-display-1` | 24px | Medium 600 | 1.5 | Compact metrics |
| `--font-headline-5` | 20px | Medium 600 | 1.5 | Page title |
| `--font-headline-4` | 18px | Medium 600 | 1.5 | Card title |
| `--font-headline-3` | 16px | Medium 600 | 1.5 | Form or small card title |
| `--font-headline-2` | 14px | Medium 600 | 1.5 | Small group heading |
| `--font-headline-1` | 12px | Medium 600 | 1.666667 (20px) | Compact group heading |
| `--font-body-3` | 16px | Regular 400 | 1.5 | Large body text |
| `--font-body-2` | 14px | Regular 400 | 1.5 | Default body, table data and form labels |
| `--font-body-1` | 12px | Regular 400 | 1.666667 (20px) | Helper text and secondary information |
| `--font-caption-2` | 12px | Regular 400 | 1.625 | Timestamps and table annotations |
| `--font-caption-1` | 10px | Regular 400 | 1.8 | Fine print |

The old lettered role names are compatibility aliases. Use numbered tokens in new pages.

Weights: `--font-weight-light` 300 · `--font-weight-normal` 400 · `--font-weight-medium` 600 (aliases `--font-weight-semibold`) · `--font-weight-semibold` 600 · `--font-weight-bold` 700.
Line heights: `--line-height-xs` 1.25 · `--line-height-sm` 1.375 · `--line-height-base` 1.5 · `--line-height-md` 1.625 · `--line-height-relaxed` 1.666667 · `--line-height-lg` 1.8.
Font family: `var(--font-family)` (already on `body` — do not re-declare).

Raw scale: `--font-size-sm(10) / base(12) / md(14) / lg(16) / xl(18) / 2xl(20) / 3xl(24) / 4xl(28) / 30(30) / 5xl(36) / 6xl(48) / 7xl(60) / 8xl(72)`.

### Chart colors

Chart palette is token-driven (`--color-chart-1` … `--color-chart-25`, defined in light/dark layers) — the built-in `<Chart>` reads them at runtime, keep consistent per-category mapping across charts. Set `option.color` only when the user explicitly requests custom colors.

The first twelve colors follow this order in both themes: `--blue-50` → `--cyan-40` → `--indigo-50` → `--brand-20` → `--pink-30` → `--green-40` → `--yellow-60` → `--mint-40` → `--purple-30` → `--rose-40` → `--orange-30` → `--red-40`.

## Design Rules

1. **Semantic first:** brand, interaction, text, border and error/warning/critical/success/info states must use corresponding semantic tokens — no arbitrary color substitution.
2. **Non-semantic colors only for visual richness:** data classification, chart series, illustrations, decorative backgrounds — control quantity, keep consistent mapping.
3. **Semantic wins over decorative:** never change state meaning or text readability for visual richness.
4. **Chart colors:** follow the built-in `<Chart>` token palette, keep consistent per-category mapping.
5. **Text & icons by function:** use semantic color tokens; `inverse-*` only on dark backgrounds.
6. **Default light:** pages default to light theme — do NOT auto-generate dark sidebars.
7. **No shadow + border combo:** never use `box-shadow` and `border` on the same element — see Layout & Elevation / Content Card.
8. **No accent strips:** no left-border colored accent strips on cards or alerts — see Layout & Elevation / Content Card.
9. **Token first:** prefer tokens over raw values; use raw hex/px only when the requirement specifies an exact value.
10. **Machine-enforced:** build.mjs CSS lint FAILs on unknown `var(--*)` names and `:root`/`.dark` blocks; hardcoded hex triggers a WARN.
11. **Custom per-mode values:** for values tokens can't express (custom colors, images, gradients): base rule = light value, dark value via `.dark .yourComponentRoot { ... }` descendant override.

## Layout & Elevation

### Page Skeleton

Use `--layout-header-height`, `--layout-side-nav-width` and `--layout-side-nav-collapsed-width` for the shared layout dimensions. Component visual styles use the HOTA theme roles for colors, spacing, radius and typography. Map Element Plus defaults in the shared component styles when a HOTA role applies.

- **Header:** height `48px`, `var(--surface-container-highest)` — carries global nav only; Brand identity, primary nav, global tools and user area stay stable.
- **Side nav:** default light `var(--surface-container-highest)`; expanded `248px`, collapsed `48px`. Collapsed state keeps icons, Tooltip and selected state. Multi-level nav only when the information architecture truly needs it.
- **Page background:** `var(--surface-container-lowest)`.

- **Content grid:** When a page has fixed-width left navigation, reserve its width first and apply the 24-column grid inside the available main content area. Without navigation, use the available content width. Set the inline margin to `--layout-grid-margin` (`--spacing-6`) and the column gutter to `--layout-grid-gutter` (`--spacing-4`).

### Content Card

- Use a semantic container, SectionCard, or Element Plus Card as appropriate for the page layout.
- **SectionCard:** use `--gray-0` for the white background and `--spacing-4` for padding on all sides. The upper-left title uses `--font-headline-3` and primary text color for a white surface. For a content-only card, provide the default slot alone and use the same padding and background. The `actions` slot is in the upper right, and the default slot holds content below the header with a `--spacing-4` gap.
- Pattern: `background: var(--surface-container-highest); border-radius: var(--radius-container); box-shadow: var(--shadow-card);` — no structural border when shadow is present.
- No left-border colored accent strips — use `var(--*-container)` background instead.
- Avoid meaningless nesting; keep consistent structure for same-type cards. Primary actions go in page/section action area; Footer only for secondary actions.

### Elevation Levels

- **Level 0 (canvas):** `var(--surface-container-lowest)`, no shadow — the page background.
- **Level 1 (active containers):** `var(--surface-container-highest)` + `var(--shadow-card)` — cards, tables, navigations, drawers.
- **Level 2 (inner sub-regions):** `var(--surface-variant)` — inside Level 1 cards, separates internal functional blocks (inner lists, nested form areas).

## Responsive & Adaptive

- Reference canvas: 1920 × 1080. Root font-size stays 16px at all widths; reflow content rather than scaling text or controls.
- Mobile `<768px`. Tablet `768–1024px`. Desktop `>1024px`.

## Scenario Rules

**Form layout:** Use stacked labels above fields by default (`label-position="top"`). Use left-side labels and controls on the right for configuration and purchase flows (`label-position="left"`).

**Typography in specific elements:**
- Table content: color `var(--on-surface)`, font `var(--font-body-2)`.
- Element Plus Card title: color `var(--on-surface)`, font `var(--font-headline-4)`. SectionCard follows the layout rule above.

**Component selection:**
- Top nav and side nav must use `el-menu` — never `el-tabs`; no `el-checkbox`, `el-radio` or `el-tag` inside nav items.
- Card top-right mutually exclusive view switching uses `el-segmented` or a filter `el-dropdown` (e.g. inside chart card action areas); same-level content sections use `el-tabs`.
- Table row selection uses el-table `type="selection"` column — never hand-draw `el-checkbox` columns.
- Keyword search uses `el-input` with a search `Icon` in the `#suffix` slot (right side) — do not create a non-existent Search component.
- Use actual Element Plus 2.13.5 API and the supported subset in runtime-contract.md. Asset contracts live in assets.md and asset-catalog.json; there is no separate pending component-spec directory.
