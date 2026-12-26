---
name: Tailwind overview
related:
  - /product-foundations/css
  - /product-foundations/design-tokens
---

All Tailwind utilities can be viewed, by category, in the [utilities reference](#utilities-reference). To search for design token values, view the [design token directory](/product-foundations/design-tokens-directory).

For guidance on applying these utilities, see [CSS](/product-foundations/css).

## How to read a class name

A utility is a small, single-purpose CSS class that does one thing, like setting a top margin or a text color. Every `gl-` utility applies one [design token](/product-foundations/design-tokens), so instead of writing CSS you compose styles from values the design system has already decided on. We use [Tailwind](https://tailwindcss.com) to generate the classes, so their format and naming come from Tailwind.

Every class name is built from parts. Take `gl-mt-4`:

- `gl-` is the GitLab prefix. Every utility starts with it.
- `mt` is the property: `margin-top`. Most properties are either the CSS name itself (`flex`) or a one-letter abbreviation of it (`m` for margin, `p` for padding). Properties that can apply to one side add a letter for the side: `mt` is `margin-top`, `py` is padding on the top and bottom, `rounded-b` is the radius on the bottom corners.
- `4` is the value: step `4` on the [spacing scale](/product-foundations/spacing#design-tokens), which is `0.75rem` (`12px`). It is not a pixel count or a multiplier.

The same pattern applies to other utilities:

- `gl-bg-feedback-danger`: `bg` sets `background-color`, and `feedback-danger` is the semantic design token [`feedback.danger.background.color`](/product-foundations/design-tokens#feedback).
- `gl-py-5`: `py` sets padding on the top and bottom (that is, the `y` axis), and `5` is step `5` on the spacing scale (`1rem`, `16px`).
- `gl-text-lg`: `text` sets `font-size` here, and `lg` is an alias for step `400` on the [type scale](/product-foundations/type-fundamentals#code-reference). The same `text` prefix also carries text color, as in `gl-text-subtle`, so the suffix tells you which property a `gl-text-*` class sets.

The suffix is always a token, so every scale is finite. There is no class for `13px` because there is no token for `13px`. See [don't use arbitrary values](/product-foundations/css#dont-use-arbitrary-values) for what to do instead.

<note>If you already know Tailwind: our scale is remapped onto our spacing tokens and is not the stock Tailwind scale. In stock Tailwind, `mt-4` is `1rem` (`16px`). In ours, `gl-mt-4` is `0.75rem` (`12px`). Look classes up in the [utilities reference](#utilities-reference) rather than on Tailwind's own site.</note>

### Tailwind and Figma use the same variables

A class like `gl-text-default` and a Figma variable like `text-color-default` are the same design token expressed twice, once in code and once in design. When you apply a utility, you're using the value a designer picks from the [design tokens library in Figma](/product-foundations/design-tokens-using#in-design).

### Start from the design decision

To find a class, work forwards from the value rather than guessing at a name. If a design calls for `16px` of padding on all sides, the [spacing tokens table](/product-foundations/spacing#design-tokens) says `16px` is step `5`, and the pattern above says padding on all sides is `gl-p-*`. That gives `gl-p-5`. The [spacing utilities reference](/product-foundations/tailwind-utilities-spacing) lists every generated spacing class with its value if you want to confirm it.

If no utility exists for the value you need, see [reach for a token when no utility exists](/product-foundations/css#reach-for-a-token-when-no-utility-exists).

## Utilities reference

Every utility class that GitLab's Tailwind configuration generates, and the CSS it sets, by category:

- [Layout](/product-foundations/tailwind-utilities-layout)
- [Flexbox and grid](/product-foundations/tailwind-utilities-flexbox-and-grid)
- [Spacing](/product-foundations/tailwind-utilities-spacing)
- [Sizing](/product-foundations/tailwind-utilities-sizing)
- [Typography](/product-foundations/tailwind-utilities-typography)
- [Backgrounds](/product-foundations/tailwind-utilities-backgrounds)
- [Borders](/product-foundations/tailwind-utilities-borders)
- [Effects](/product-foundations/tailwind-utilities-effects)
- [Filters](/product-foundations/tailwind-utilities-filters)
- [Tables](/product-foundations/tailwind-utilities-tables)
- [Transitions and animation](/product-foundations/tailwind-utilities-transitions-and-animation)
- [Transforms](/product-foundations/tailwind-utilities-transforms)
- [Interactivity](/product-foundations/tailwind-utilities-interactivity)
- [SVG](/product-foundations/tailwind-utilities-svg)
- [Accessibility](/product-foundations/tailwind-utilities-accessibility)

<tailwind-config-viewer></tailwind-config-viewer>
