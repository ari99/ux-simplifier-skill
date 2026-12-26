---
name: Friendly Wrap
description: The friendly-wrap component lets you wrap text in a predictable way.
---

## Examples

```vue
<!-- live-example title="Long path" resizable -->
<gl-friendly-wrap
  text="app/assets/javascripts/vue_shared/components/projects/settings/access_tokens/access_token_table_row_actions.vue"
/>
```

## Code reference

The friendly-wrap component lets you wrap text in a predictable way by appending [`<wbr>`][] elements to specific break-symbols.

## Usage

### Default

By default, `GlFriendlyWrap` wraps text with slashes (`/`) as the break-symbol, which is especially
useful when displaying paths or URLs:

```vue
<!-- live-example title="Default slash symbol" -->
<gl-friendly-wrap text="/some/file/path" />
```

The code above renders to the following HTML:

```vue
<span class="gl-break-words">/<wbr>some/<wbr>file/<wbr>path</span>
```

### Custom symbols

Multiple custom break-symbols can be defined via the `GlFriendlyWrap` prop:

```vue
<!-- live-example title="Custom symbols" -->
<gl-friendly-wrap :symbols="[';', '-', '.']" text="some;text-that.needs;to-be.wrapped" />
```

Which renders to:

```vue
<span class="gl-break-words">some;<wbr>text-<wbr>that.<wbr>needs;<wbr>to-<wbr>be.<wbr>wrapped</span>
```

### Break words

Symbols can be words too:

```vue
<!-- live-example title="Word symbols" -->
<gl-friendly-wrap :symbols="['and']" text="it goes on and on and on and on" />
```

Which renders to:

```vue
<span class="gl-break-words">it goes on and<wbr> on and<wbr> on and<wbr> on</span>
```

### GlFriendlyWrap

<component-api component="GlFriendlyWrap"></component-api>

[`<wbr>`]: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/wbr
