---
name: Single stat
extendedNotice:
  owners: group::optimize
  contactPreset: custom-dashboards-foundation
related:
  - /data-visualization/charts
  - /components/dashboard-panel
---

The single stat component displays the title and value of a metric.

## Examples

```vue
<!-- live-example title="Single stat" -->
<gl-single-stat title="Single stat" value="100" variant="neutral" />
```

## Usage

A single stat can be used by itself or side-by-side with other single stats to display a topical set of metrics. There are a number of variations to allow for additional context or representation of the metric.

### When to use a single stat

- To show an overview of how a metric is performing.
- To show multiple metrics around a similar topic side-by-side.

### When not to use single stat

- To display standard text or labels.
- To display the same metric over a period of time (use a [chart](/data-visualization/charts) instead).

## Demo

### Simple

The default pattern for displaying a metric.

```vue
<!-- live-example title="Simple" -->
<gl-single-stat title="Single stat" value="100000" variant="neutral" />
```

### Title icon

A single stat with a title icon to convey extra meaning to the metric.

```vue
<!-- live-example title="Title icon" -->
<gl-single-stat title="Single stat" value="100" variant="neutral" title-icon="hourglass" />
```

### Meta icon

A single stat with an icon which can be used to convey status or trend.

```vue
<!-- live-example title="Meta icon" -->
<gl-single-stat title="Single stat" value="100" variant="neutral" meta-icon="check-circle" />
```

### Badge

A single stat with a badge which can be used to convey status or trend in more detail.

```vue
<!-- live-example title="Badge" -->
<gl-single-stat
  title="Single stat"
  value="100"
  variant="info"
  meta-text="through the roof"
  meta-icon="rocket"
/>
```

The `meta-tooltip` prop adds a [tooltip](/components/tooltip) to the badge for additional context that doesn't fit in the badge text. When it's set, the badge is wrapped in a focusable button so the tooltip is reachable by keyboard and pointer. See the [tooltip guidelines](/components/tooltip#guidelines) for what belongs in a tooltip.

```vue
<!-- live-example title="Badge with a tooltip" -->
<gl-single-stat
  title="Single stat"
  value="100"
  variant="success"
  meta-text="20%"
  meta-icon="trend-up"
  meta-tooltip="Percentage change compared to the previous time period"
/>
```

### Description

A single stat with a description to add context to the metric.

```vue
<!-- live-example title="Description" -->
<gl-single-stat title="Single stat" value="100" variant="neutral" description="Additional text" />
```

The description wraps onto a maximum of two lines. When the text exceeds two lines, it's truncated and the full text is shown in a [tooltip](/components/tooltip). See [content truncation and overflow](/product-foundations/layout#content-truncation-and-overflow).

Drag the example below wider to see the truncation and tooltip resolve once the text fits.

```vue
<!-- live-example resizable="0" title="Truncated description" -->
<gl-single-stat
  title="Single stat"
  value="100"
  variant="neutral"
  description="This is a very long description that wraps onto a second line and will be truncated when it exceeds two lines"
/>
```

### Supplementary content

A single stat with supplementary content, which renders below the value and above the description. The default slot accepts content such as a [progress bar](/components/progress-bar) or a trend indicator.

```vue
<!-- live-example resizable="0" title="Supplementary content" -->
<gl-single-stat title="Single stat" value="25" variant="neutral">
  <gl-progress-bar :value="25" height="8px" />
</gl-single-stat>
```

Supplementary content can be combined with a description.

```vue
<!-- live-example resizable="0" title="Supplementary content with a description" -->
<gl-single-stat title="Single stat" value="25" variant="neutral" description="Out of 100 items">
  <gl-progress-bar :value="25" height="8px" />
</gl-single-stat>
```

### Link

A single stat that navigates to detailed information about a metric.

<todo issue="https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/issues/1555">Complete design spec and add "linked" single stat example.</todo>

## Design specifications

Color, spacing, dimension, and layout information can be viewed in the [Pajamas UI Kit →](https://www.figma.com/file/17NxNEMa7i28Is8sMetO2H/Data-Visualization?node-id=275%3A731)

## Code reference

The single stat component is used to show a single value. The color of the meta icon / badge is
determined by the `variant` prop, which can be one of `success`, `warning`, `danger`, `info`,
or `neutral` (default).

The `description` prop renders through [`GlTruncate`](/components/utility-truncate) using the `lines` and `with-tooltip` props, so the full text is shown
in a tooltip only when the text is actually truncated.

Content passed to the default slot renders between the value and the description.

The `meta-tooltip` prop wraps the badge in a `button` element, which is what makes the tooltip keyboard accessible.

### Hover state

You can make the component focusable by adding a `tabindex=0` attribute to it. This will also apply
a hover state to the component.

### GlSingleStat

<story-viewer component="charts-single-stat" title="GlSingleStat" view-mode="docs"></story-viewer>
