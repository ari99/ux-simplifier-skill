---
name: Color
---

## Color use

There are two color palettes used in the product:

1. [UI](#ui) - For all surfaces, content, and user interface (UI) elements.
1. [Data visualization](/data-visualization/color) - For all data visualization, including charts and graphs.

Colors are [constant design tokens](/product-foundations/design-tokens#constant-design-tokens) that keep use predictable and consistent. The main function of color is to optimize the visual presentation of content by establishing a meaningful hierarchy, indicating interaction, and communicating meaning. The following principles help to think about color use consistently.

### Design principles

The same palettes are used for light and dark UI, though they may be applied differently in each. The following principles and considerations apply generally, and to light and dark UI respectively.

- Surfaces are top lit by a single, invisible, pure white light source.
- Surfaces reflect light and don't emit it or glow.
- Forward elements are lighter and receding ones are darker.
- UI elements, like buttons and alerts, rely on chromatic hues and neutrals for meaning and hierarchy, and adapt contrast based on the surface.

| Light UI                                                                                                                   | Dark UI                                                                                                                                                     |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Surfaces are made of light materials and text uses darker colors.                                                          | Surfaces are made of dark materials and text uses lighter colors. Some elements will feel dimmed, while others feel inverted.                               |
| Shadows and borders are stronger indicators of depth than brightness.                                                      | Brightness is a stronger indicator of depth than shadows or borders.                                                                                        |
| More color may be needed to indicate meaning or draw attention to an element as more light is being cast from the display. | Color stands out more in dark UI, and as a result, less of it may be needed to convey the same meaning or draw the same amount of attention as in light UI. |

## UI

We have five primary chromatic color ramps that include a total 55 colors for use across the application. These colors give flexibility during the design process, while also providing a harmonious palette that looks consistent and in-line with our brand styles.

Though deciding which color to use depends on the situation, here are some general guidelines for using the chromatic hues:

### Blue

Blue indicates a current or active state. It communicates management, progress, connectivity, or organization.

<design-tokens-color-palette group="blue"></design-tokens-color-palette>

### Green

Green indicates success. It communicates save, create, add, available, done, approved, or resolved.

<design-tokens-color-palette group="green"></design-tokens-color-palette>

### Orange

Orange indicates attention is required. It communicates warning, pending, missing, or impeded progress.

<design-tokens-color-palette group="orange"></design-tokens-color-palette>

### Red

Red indicates a problem. It communicates a critical state, destructive action, error, failure, removal, stop, or decline.

<design-tokens-color-palette group="red"></design-tokens-color-palette>

### Purple

Purple is not assigned meaning in the same way the other chromatic hues are, and instead is associated with the GitLab brand. It communicates an affinity with the brand, and is used for things like illustrations or company-related announcements in the product.

<design-tokens-color-palette group="purple"></design-tokens-color-palette>

### Neutral

Neutrals are primarily used for surfaces and within components to help differentiate hierarchy. Use shades of gray as backgrounds, borders, and shadows to emphasize areas or set them apart.

<design-tokens-color-palette group="neutral"></design-tokens-color-palette>

### Alpha

Alpha colors are used only to effectively shade an element in relation to the surface below. See [blend modes and opacity](#blend-modes-and-opacity).

#### Dark

<design-tokens-color-palette group="alpha" subgroup="dark"></design-tokens-color-palette>

#### Light

<design-tokens-color-palette group="alpha" subgroup="light"></design-tokens-color-palette>

## Themes

A user may choose a [navigation theme](https://docs.gitlab.com/user/profile/preferences/#change-the-navigation-theme) to customize the appearance of the navigation in GitLab.

## Interactive states

Color changes can be used to emphasize user actions. When used, they must be combined with other visual feedback. For example, `:focus` color changes are normally accompanied with a focus ring.

Typical state changes (light UI):

- `:hover` a color becomes one step darker than at rest.
- `:focus` a color becomes one step darker than at rest, matching `:hover` color.
- `:active` a color becomes two steps darker than at rest.
- Where there aren't enough steps to follow this pattern, prioritize `:hover` and `:focus` becoming a step darker.

<figure-img alt="Example button state color changes" label="Interactive color state example" src="/img/color-interactive.svg">
  <template #caption>
    A primary confirm button example with a <code>color.blue.500</code> fill at rest (1), a <code>color.blue.600</code> fill for hover and focus (2, 3), and a <code>color.blue.700</code> fill when active (4). The color changes are combined with other visual feedback (cursor, focus ring) to communicate information about the interactive state.
  </template>
</figure-img>

## Blend modes and opacity

It's preferred to used solid colors (no transparency or effects) for the highest level of predictability and consistency. However, there are limited instances where transparency (alpha) or `mix-blend-mode` can be used. For example, a component or element that can be placed on multiple surface colors, where the surface color may conflict with the component color or reduce contrast below a [satisfactory contrast ratio](/accessibility/visual#contrast).

A [tertiary button](/components/button#categories) is one component that uses a `mix-blend-mode` because the background on hover can be the same, or have similar lightness to, the surface color. Likewise, the chevron icons in the [navigation sidebar](/patterns/navigation-sidebar) in GitLab use `mix-blend-mode` to maintain at least a 3:1 contrast ratio against various theme background colors.

If a specific hex value is desired, use a solid color instead of approximating it with transparency or a blend mode.

## Accessibility

### Text presentation

At GitLab, we are dedicated to continually improving the accessibility of the application. Pajamas satisfies the [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/TR/2008/REC-WCAG20-20081211/#visual-audio-contrast-contrast) AA level for normal text. Learn more in [Accessibility](/accessibility/a11y).

- **Normal text** - Text that is smaller than `18pt` (`24px`) or `14pt` bold (`18.5px`) and must have a contrast ratio of at least 4.5:1.
- **Large text** - Text that is at least `18pt` (`24px`) or `14pt` bold (`18.5px`) and must have a contrast ratio of at least 3:1.
- **AAA** - Pass 7:1+.
- **AA** - Pass 4.5:1+.
- **AA+** - Pass, large text only 3:1+.
- **F** - Doesn't pass.

Contrast ratios for each color step are calculated against light (`color.neutral.0`/`#fff`) and dark (`color.neutral.950`/`#18171d`) foreground colors. The `50–400` steps all meet a 4.5:1 contrast ratio or higher against `color.neutral.950` (`#18171d`) or darker, while the `500–950` steps all meet a 4.5:1 contrast ratio against `color.neutral.10` (`#fbfafd`) or lighter.

Color should never be the only visual means of communicating information ([WCAG 1.4.1](https://www.w3.org/WAI/WCAG21/Understanding/use-of-color)).

## Code reference

Color is where the difference between a [constant and a semantic design token](/product-foundations/design-tokens#categories) matters most, because it's the property that changes between color modes. A constant such as `color.neutral.10` is the same value in every mode; a semantic token such as `background.color.subtle` is the same _role_ in every mode. Styling with semantic utilities is what makes dark mode work without a second set of styles.

### Utilities

| Property           | Utilities                                                                                                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`            | `gl-text-default`, `gl-text-subtle`, `gl-text-strong`, `gl-text-heading`, `gl-text-link`, `gl-text-disabled`, `gl-text-success`, `gl-text-warning`, `gl-text-danger`                                     |
| `background-color` | `gl-bg-default`, `gl-bg-subtle`, `gl-bg-strong`, `gl-bg-section`, `gl-bg-overlap`, `gl-bg-overlay`, `gl-bg-disabled`                                                                                     |
| Status             | `gl-bg-status-*` and `gl-text-status-*` for `neutral`, `info`, `success`, `warning`, `danger`, `brand`                                                                                                   |
| Feedback           | `gl-bg-feedback-*` and `gl-text-feedback-*` for the same set, plus `gl-text-feedback-strong`                                                                                                             |
| `fill`             | `gl-fill-icon-default`, `gl-fill-icon-subtle`, `gl-fill-icon-strong`, `gl-fill-icon-link`, `gl-fill-icon-info`, `gl-fill-icon-warning`, `gl-fill-icon-danger`, `gl-fill-icon-success`, `gl-fill-current` |
| `border-color`     | See [border](/product-foundations/border#code-reference)                                                                                                                                                 |

Choosing between status and feedback isn't a visual decision — see [choosing between feedback and status](/product-foundations/design-tokens#choosing-between-feedback-and-status).

### Use semantic color utilities

<do>

```vue
<!-- live-example expanded color-mode="dark" title="Semantic surface" -->
<div class="gl-bg-subtle gl-p-4 gl-text-default">Pipeline #1234</div>
```

</do>

<dont>

```vue
<!-- live-example expanded color-mode="dark" title="Color scale surface" -->
<div class="gl-bg-neutral-10 gl-p-4 gl-text-gray-900">Pipeline #1234</div>
```

</dont>

Color scale utilities such as `gl-bg-white`, `gl-text-gray-500`, and `gl-border-blue-500` are deprecated for styling. They're constants, so they don't change between modes: the example above stays a light surface with dark text in dark mode, which usually means unreadable text inside an otherwise dark page. In SCSS, the `@gitlab/no-gl-deprecated-design-tokens` stylelint rule reports them.

Hex values and `style` attributes have the same problem, with the added cost that nothing links them back to the design system.

### Match intent, not appearance

A semantic token names a role. Pick the token whose role matches the element, not the one whose current value you like.

<do>

```vue
<!-- live-example expanded title="Tokens matched to intent" -->
<p class="gl-text-danger">Pipeline failed</p>
<p class="gl-text-subtle">Ran 3 minutes ago</p>
```

</do>

<dont>

```vue
<!-- live-example expanded title="Token matched to appearance" -->
<p class="gl-text-danger">Ran 3 minutes ago</p>
```

</dont>

Using `danger` for de-emphasized text works only for as long as `danger` happens to be the color you wanted. It also lies to anyone reading the code, and to any tooling that reasons about states.

### Pair foreground with background

A background utility on its own leaves the text color inherited from an ancestor. That's fine on the generic surfaces, where the semantic text colors are designed to sit on any of them, but not when you change to a status or feedback surface.

<do>

```vue
<!-- live-example expanded color-mode="dark" title="Paired foreground and background" -->
<div class="gl-bg-feedback-danger gl-p-3 gl-text-feedback-danger">Deploy to production failed</div>
```

</do>

<dont>

```vue
<!-- live-example expanded color-mode="dark" title="Unpaired foreground and background" -->
<div class="gl-bg-feedback-danger gl-p-3">Deploy to production failed</div>
<div class="gl-bg-feedback-danger gl-p-3 gl-text-white">Deploy to production failed</div>
```

</dont>

The first case inherits whatever text color came from above, which isn't guaranteed to have enough contrast against the new surface in both modes. The second looks like it hard-codes white, but `gl-text-white` is a legacy alias that resolves to `neutral-0` in light mode and `neutral-900` in dark — as the dark preview shows, the text renders near-black on the dark surface and disappears.

For which background, border, and text combinations are intended to go together, see [content containers](/product-foundations/layout#content-containers) and the [container combinations](/product-foundations/design-tokens#containers) table.

### Color icons through the component

`GlIcon` defaults to `fill: currentColor`, so an icon takes the text color of its container. That's usually what you want — the icon and its label stay in step.

<do>

```vue
<!-- live-example expanded title="Icon colored by variant" -->
<gl-icon name="warning" variant="warning" />
```

</do>

<dont>

```vue
<!-- live-example expanded title="Icon colored by a text utility" -->
<gl-icon name="warning" class="gl-text-orange-500" />
```

</dont>

Use the `variant` prop to color an icon independently; it applies the matching `gl-fill-icon-*` token. For raw inline SVG that isn't a `GlIcon`, apply `gl-fill-icon-*` directly. `fill` and `color` are different properties: a text color utility only reaches an SVG that inherits `currentColor`.

### Don't rely on color alone

Color must never be the only means of conveying information ([WCAG 1.4.1](https://www.w3.org/WAI/WCAG21/Understanding/use-of-color)). Pair a color change with an icon, text, or another visual cue, and check contrast against the surface the element actually sits on — see [contrast](/accessibility/visual#contrast).

Interactive state changes follow the same rule: a `:hover` or `:focus` color change needs another affordance alongside it, such as the focus ring. See [interactive states](#interactive-states).

### Transparency

Prefer solid colors. Transparency and `mix-blend-mode` are for the narrow cases where an element must sit on several different surfaces and still meet contrast — see [blend modes and opacity](#blend-modes-and-opacity). If you want a specific resulting color, use that color rather than approximating it with an alpha value over an assumed background.

### Common pitfalls

#### Two color utilities for the same property

```vue
<!-- live-example expanded title="Two color utilities" -->
<span class="gl-text-danger gl-text-subtle">Which color is this?</span>
```

One of them does nothing, and which one is decided by the compiled stylesheet rather than by the order in the class attribute. Decide what the text is. See [declare each property once](/product-foundations/css#declare-each-property-once) for how your editor can flag these as you type.

#### A `dark:` override instead of a semantic token

```vue
<div class="gl-bg-neutral-10 dark:gl-bg-neutral-900">…</div>
```

This is two constants and a mode switch reimplementing `gl-bg-subtle`. It won't pick up token changes, and it needs another override for every mode added later. If a semantic token exists for the role, use it; if you must override, override a semantic token with a specific color token, never with another semantic token. See [dark mode overrides](/product-foundations/design-tokens-using#dark-mode-overrides).

#### A color scale utility used to reach a contextual value

```vue
<!-- live-example expanded title="Button rebuilt from constants" -->
<button class="gl-bg-blue-500 gl-p-3 gl-text-white">Run pipeline</button>
```

This is a button rebuilt from constants. Use the [button](/components/button) component, or if you're building a genuinely new interactive element, the `action.*` tokens described in [actions](/product-foundations/design-tokens#actions), which cover every state in every mode.
