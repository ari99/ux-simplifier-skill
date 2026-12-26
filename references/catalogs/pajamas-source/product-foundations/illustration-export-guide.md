---
name: Exporting illustrations
---

Illustrations are exported from the [illustration file in Figma](https://www.figma.com/file/1ui9w228X0S5WxaD0SRdIA/Illustration-library) as SVG, then edited so every color and stroke width references an illustration design token. The design tokens are what let an illustration switch between light and dark mode.

## Export from Figma

1. Select the illustration's frame. Name the frame to match the file name: lowercase, hyphen-separated, and ending in the size abbreviation (`-lg`, `-md`, `-sm`).
1. Make sure the frame is cropped to the artwork, as described in the [illustration creation guide](/product-foundations/illustration-creation-guide).
1. Export as SVG into `packages/gitlab-svgs/illustrations/`, or into one of its subdirectories.
1. Check that the root `<svg>` element has a `viewBox` that matches its `width` and `height`, for example `viewBox="0 0 144 144"`. Some exports leave it out, and without it the illustration won't scale.

## Replace hex values with design tokens

Replace each hard-coded `fill`, `stroke`, and `stroke-width` value with a CSS custom property that references the matching `--gl-illustration-*` design token, and keep the original value as the fallback:

```svg
<!-- Before -->
<rect width="144" height="144" rx="72" fill="#E7E4F2"/>
<path d="…" fill="#fff" stroke="#171321" stroke-width="2"/>

<!-- After -->
<rect width="144" height="144" rx="72" fill="var(--gl-illustration-base-fill-color, #e7e4f2ff)"/>
<path d="…" fill="var(--gl-illustration-fill-color-default, #ffffff)" stroke="var(--gl-illustration-stroke-color-default, #171321ff)" stroke-width="var(--gl-illustration-stroke-width-default, 2)"/>
```

- Use lowercase 8-digit hex (`#rrggbbaa`) for color fallbacks. White is the exception and uses `#ffffff`, which matches the existing illustrations.
- Tokenize `stroke-width` too. The default width is `2` in light mode and `1.5` in dark mode.
- A hex value can map to more than one design token. For example, `#aea5d6` is the neutral status fill, the strong accent fill, and the strong accent stroke. Choose the design token by what the element means, not by its color.

These values cover most product illustrations:

| Exported value       | Element                                   | Design token                                   |
| -------------------- | ----------------------------------------- | ---------------------------------------------- |
| `#e7e4f2`            | Background container shape                | `--gl-illustration-base-fill-color`            |
| `#ffffff` / `#fff`   | Default object fill                       | `--gl-illustration-fill-color-default`         |
| `#171321`            | Object stroke                             | `--gl-illustration-stroke-color-default`       |
| `2` (`stroke-width`) | Object stroke width                       | `--gl-illustration-stroke-width-default`       |
| `#d0c5e2`            | Secondary element, supporting surface     | `--gl-illustration-accent-fill-color-subtle`   |
| `#aea5d6`            | Emphasized element                        | `--gl-illustration-accent-fill-color-strong`   |
| `#aea5d6`            | Neutral status                            | `--gl-illustration-status-fill-color-neutral`  |
| `#aea5d6`            | Connecting, motion, or unpopulated stroke | `--gl-illustration-accent-stroke-color-strong` |
| `#6fdac9`            | Success or active status                  | `--gl-illustration-status-fill-color-success`  |
| `#6fdac9`            | Teal accent fill                          | `--gl-illustration-accent-fill-color-teal`     |
| `#fca326`            | Warning status                            | `--gl-illustration-status-fill-color-warning`  |
| `#ff9d73`            | Danger status                             | `--gl-illustration-status-fill-color-danger`   |
| `#ff9d73`            | Orange accent fill                        | `--gl-illustration-accent-fill-color-orange`   |

For the full list, including the isometric design tokens, along with descriptions and dark-mode values, see `packages/gitlab-ui/src/tokens/contextual/illustration.tokens.json`. If an exported value doesn't match any design token, the illustration is using a color outside the palette. Fix it in Figma rather than adding a hex value to the SVG.

## Optimize and verify

1. Optimize the file with `yarn run svgo ./path/to/illustration.svg` from `packages/gitlab-svgs`. If you optimize with SVGOMG or a Figma plugin instead, do it _before_ replacing the hex values, or check afterwards that the `var()` references weren't changed.
1. Search the file for remaining hex values. Only design token fallbacks should be left:

   ```shell
   grep -oE '(fill|stroke)="#[0-9a-fA-F]+"' path/to/illustration.svg
   ```

1. Run `yarn run dev` and check the illustration in both light and dark mode. Any element that doesn't change color still has a hard-coded value.
