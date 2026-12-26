---
name: Charts
extendedNotice:
  owners: group::optimize
  contactPreset: custom-dashboards-foundation
related:
  - popover
  - /data-visualization/single-stat
---

Charts help users quickly digest, visualize and see trends in their data.

## Overview

Our charts are built with resources from the [Apache ECharts](https://echarts.apache.org/) Open Source Library. Charts should be:

- Simple to understand, and easy to interact with.
- Have a consistent visual appearance, and be accessible on all screen sizes.

### General guidelines

When creating and utilizing charts, consider the following:

- Use chart titles, category and value labels as necessary to clarify the content being shown, with units in parentheses, if required. Note that units aren't always necessary, for example, in the case of counts.
- If there is more than one data series being displayed, add a legend to differentiate them.
- We have two legend types: default and tabular. The default legend option works best for simple charts. If a chart has many series, or if you want to display multiple values for a series (for example, average, median, and maximum), use the tabular chart legend for better readability.
- In legends, any text after the series name is optional. Use this space to add complementary information as needed, such as total or average values.
- Line and area charts use the series label with the rectangular color chip to match the line colors in the chart, while column and heat map charts use the square color chip to match the fill and stroke color of the elements in the visualization. The fill of the chip should match the fill of the column and the border of the chip should match the border of the column.
- Charts follow the data visualization recommendations for [color](/data-visualization/color).
- When hovering, detailed information on the data point is shown in a [popover](/components/popover).
- Represent gaps in continuous data with a dashed `$grey-300` line, and without a data point.

### Types

GitLab UI supports [column](https://design.gitlab.com/storybook?path=/story/charts-column-chart--default), [line](https://design.gitlab.com/storybook?path=/story/charts-line-chart--default), [area](https://design.gitlab.com/storybook?path=/story/charts-area-chart--default), [bar](https://design.gitlab.com/storybook?path=/story/charts-bar-chart--default), [scatter](https://design.gitlab.com/storybook?path=/story/charts-discrete-scatter-chart--default), [gauge](https://design.gitlab.com/storybook?path=/story/charts-gauge-chart--default) and [sparkline](https://design.gitlab.com/storybook?path=/story/charts-sparkline-chart--default) charts. In addition, there are other forms of data visualizations available (see, for example, the [overview](/data-visualization/overview) page for information on heat maps, and the [single stat](/data-visualization/single-stat) page for additional information on the single stat component).

When implementing a chart type that does not already have a GitLab UI component, you can use the [Chart](https://design.gitlab.com/storybook?path=/docs/charts-chart--docs) component alongside the [ECharts options](https://echarts.apache.org/en/api.html#echarts) to build your chart.

When choosing a chart type, first consider your data set. If you are hoping to show:

- A comparison of values across categories or across time, consider a column, bar, line or sparkline chart.
- A comparison between groups or to show how a whole is divided into parts, consider an area chart.
- A distribution of values or the relationship between them, consider a scatter chart.
- A value within a given range, consider a gauge chart.
- The composition of elements within the data set, consider a grouped or stacked column chart.

### Chart variations

While most charts only have a single x and y axis, two y-axis charts may occasionally be used. For example, when showing data sets at different orders of magnitude: issues closed, 10; issues opened, 10; total issues 1,000. In this instance, the second y-axis shows how the two data sets are related while ensuring the visualisation at both orders of magnitude is still usable and parsable.

<todo>Add example</todo>

## Column charts

Column charts are the default chart type, and they are used to compare values across categories. The categories are usually presented on the x-axis, with the values on the y-axis. Column charts are favored over pie charts because they more clearly communicate data.

The bars on a column chart are presented vertically rather than horizontally, and they can be stacked.

```vue
<!-- live-example title="Basic Column Chart" -->
<script>
export default {
  data() {
    return {
      bars: [
        {
          name: 'Full',
          data: [
            ['Joe', 1220],
            ['Sarah', 932],
            ['Tom', 901],
            ['Mary', 934],
            ['Mike', 1290],
            ['Ben', 1330],
            ['Jane', 1320],
          ],
        },
      ],
    };
  },
};
</script>

<template>
  <gl-column-chart
    :bars="bars"
    y-axis-title="Pushes per day"
    x-axis-title="User"
    x-axis-type="category"
  />
</template>
```

### Grouped and stacked column charts

It may sometimes be necessary to stack values in a column or to have groups of columns within your chart, for example when there are two dimensions of data (one nested within another) moving across time. Stacked columns can be either symmetric or asymmetric, meaning the number of stacks may or may not be equal across groups.

The `presentation` property allows you to change between a stacked and tiled presentation style. It is only setup to accept `stacked` or `tiled` as values, the default value is `stacked`.

The `stacked` presentation allows to view multiple series of the same stack as a single column, while `tiled` presents the information in multiple columns for each series of a stack.

`groupBy` is a property that defines how the data is going to be grouped by for each of the series that the `data` property provides. For example if the `data` property has a total of 3 series, with 7 elements each, `groupBy` could use a 7 element array to show 7 stacked bars or 7 groups of bars depending on the preference set by the `presentation` property.

```vue
<!-- live-example title="Stacked Column Chart" -->
<script>
export default {
  data() {
    return {
      bars: [
        { name: 'Fun 1', data: [58, 49, 38, 23, 27, 68, 38, 35, 7, 64, 65, 31] },
        { name: 'Fun 2', data: [8, 6, 34, 19, 9, 7, 17, 25, 14, 7, 10, 32] },
        { name: 'Fun 3', data: [67, 60, 66, 32, 61, 54, 13, 50, 16, 11, 47, 28] },
        { name: 'Fun 4', data: [8, 9, 5, 40, 13, 19, 58, 21, 47, 59, 23, 46] },
      ],
      groupBy: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    };
  },
};
</script>

<template>
  <gl-stacked-column-chart
    :bars="bars"
    :group-by="groupBy"
    presentation="stacked"
    x-axis-type="category"
    x-axis-title="January - December 2018"
    y-axis-title="Commits"
  />
</template>
```

#### Color in stacked and grouped charts

When utilizing stacked and grouped charts, you may choose not to follow the standard [color sequencing patterns](/data-visualization/color#color-sequence) when doing so provides an extra indicator that items in different groups are related. In addition, graded transparency may help to highlight differences in stacked variables while still differentiating stacks from groups in your chart.

Specific colors may be used when values in a chart have certain colors associated with them in the product; for example, merge request state or vulnerability status. Specific colors should, however, be used sparingly in favor of following the more general [color](/data-visualization/color) guidelines for data visualizations.

#### Using grouped and stacked column charts together

When there are three dimensions of data you want to display, it's also possible to group and stack columns in the same chart. If, for example, you want to display all merged MRs in one column, open and closed MRs together in a second column, and show both of these dimensions on the same chart, over time, you could display:

- Merged MRs in one column.
- Open and closed MRs in a separate, stacked column.
- Both columns of data across time (on the x-axis).

<note>Since a grouped and stacked chart already contains a lot of information, avoid using more than 5 values in each dimension.</note>

<todo>Add example</todo>

## Line charts

Line charts are used to display continuous data.

They are useful when you are looking to identify trends or to see larger patterns in your data, and to see how your data changes over time.

```vue
<!-- live-example title="Line Chart" -->
<script>
export default {
  data() {
    return {
      data: [
        {
          name: 'Requested',
          data: [
            ['Mon', 1184],
            ['Tue', 1346],
            ['Wed', 1035],
            ['Thu', 1226],
            ['Fri', 1421],
            ['Sat', 1347],
            ['Sun', 1035],
          ],
        },
        {
          name: 'Actual',
          data: [
            ['Mon', 1509],
            ['Tue', 1275],
            ['Wed', 1187],
            ['Thu', 1287],
            ['Fri', 1098],
            ['Sat', 1457],
            ['Sun', 1452],
          ],
        },
        {
          name: 'Predicted',
          data: [
            ['Mon', 1041],
            ['Tue', 1468],
            ['Wed', 1273],
            ['Thu', 1503],
            ['Fri', 1209],
            ['Sat', 1416],
            ['Sun', 1213],
          ],
        },
      ],
      option: {
        animation: false,
        xAxis: {
          name: 'Time',
          type: 'category',
        },
      },
    };
  },
};
</script>

<template>
  <gl-line-chart :data="data" :option="option" />
</template>
```

## Area charts

Area charts are used to represent "[cumulated totals](http://www.vizwiz.com/2012/10/stacked-area-chart-vs-line-chart-great.html) using numbers or percentages."

In instances where you want to see both the overall trend and the percent contribution, it is preferable to use a line chart rather than an area chart. It can be very difficult for our eyes to correctly assess the width of areas and how it trends.

```vue
<!-- live-example title="Area Chart" -->
<script>
export default {
  data() {
    return {
      data: [
        {
          name: 'First Series',
          data: [
            ['Mon', 1220],
            ['Tue', 932],
            ['Wed', 901],
            ['Thu', 934],
            ['Fri', 1290],
            ['Sat', 1330],
            ['Sun', 1320],
          ],
        },
      ],
      option: {
        xAxis: {
          name: 'Time',
          type: 'category',
        },
      },
    };
  },
};
</script>

<template>
  <gl-area-chart :data="data" :option="option" />
</template>
```

## Bar charts

Bar charts are a variation of column charts, where the columns are horizontal rather than vertical. It can be used for the same purposes as column charts, which is to compare values across categories.

```vue
<!-- live-example title="Bar Chart" -->
<script>
export default {
  data() {
    return {
      chartData: {
        Office: [
          [100, 'Jim'],
          [210, 'Dwight'],
          [300, 'Pam'],
          [340, 'Ryan'],
          [130, 'Kelly'],
          [50, 'David'],
          [90, 'Mike'],
          [10, 'Andy'],
          [50, 'Stanley'],
          [30, 'Erin'],
        ],
      },
    };
  },
};
</script>

<template>
  <gl-bar-chart
    :data="chartData"
    y-axis-title="User"
    x-axis-title="Pushes per day"
    x-axis-type="value"
  />
</template>
```

## Scatter charts

Scatter charts give a sense of the distribution and relative size of values.

```vue
<!-- live-example title="Scatter Chart" -->
<script>
export default {
  data() {
    return {
      chartData: [
        {
          type: 'scatter',
          data: [
            ['19 May', 6.95],
            ['20 May', 7.58],
            ['21 May', 8.81],
            ['22 May', 8.33],
            ['23 May', 9.96],
            ['24 May', 7.24],
            ['25 May', 4.26],
          ],
        },
      ],
    };
  },
};
</script>

<template>
  <gl-discrete-scatter-chart :data="chartData" y-axis-title="Pushes per day" x-axis-title="Date" />
</template>
```

## Gauge charts

Gauge charts highlight the current value within the range of possible values for the metric.

Some layout problems can be encountered with this component. Specifically, when the gauge chart's
axis labels or detail text have larger widths, they can overlap with the chart elements.

Also, when the containing element of the gauge chart has either of a small calculated `width` and
`height`, its axis width could become bulkier in relation to other chart elements. This is because
at this time [eCharts only allows for setting the axis line width in absolute units](https://echarts.apache.org/en/option.html#series-gauge.axisLine.lineStyle.width).

This issue is to be addressed by [https://gitlab.com/gitlab-org/gitlab-ui/-/issues/916](https://gitlab.com/gitlab-org/gitlab-ui/-/issues/916).

```vue
<!-- live-example title="Gauge Chart" -->
<script>
export default {
  data() {
    return {
      thresholds: [38, 82],
    };
  },
};
</script>

<template>
  <gl-gauge-chart :value="48" :min="0" :max="100" :thresholds="thresholds" :split-number="10" />
</template>
```

## Sparkline charts

Sparkline charts give a quick indication of trend and a summary of the current value. They are particularly useful when space is limited.

```vue
<!-- live-example title="Sparkline Chart" -->
<script>
export default {
  data() {
    return {
      chartData: [
        ['Mon', 10],
        ['Tue', 15],
        ['Wed', 9],
        ['Thu', 22],
        ['Fri', 29],
        ['Sat', 20],
        ['Sun', 18],
      ],
    };
  },
};
</script>

<template>
  <gl-sparkline-chart
    :data="chartData"
    :height="50"
    tooltip-label="tooltipLabel"
    :show-last-y-value="true"
  />
</template>
```

## Heatmaps

**Note** This component uses `<gl-legend>`, which should allow a user to click on any data point(s)
in the legend and make the corresponding data point(s) on the chart rendered disappear.
_See [area chart](https://design.gitlab.com/storybook?path=/story/charts-area-chart--default)
for an example_ For this particular chart, there is a [known issue](https://gitlab.com/gitlab-org/gitlab-ui/issues/352)
with the functionality of the legend, where clicking on it does nothing.

```vue
<!-- live-example title="Heatmap Chart" -->
<script>
export default {
  data() {
    return {
      chartData: [
        [0, 5, 5],
        [5, 2, 1],
        [2, 3, '-'],
        [3, 5, 4],
        [4, 0, 10],
        [5, 0, 4],
        [6, 0, 6],
      ],
      xAxisLabels: ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
      yAxisLabels: ['Sat', 'Fri', 'Thu', 'Wed', 'Tue', 'Mon', 'Sun'],
    };
  },
};
</script>

<template>
  <gl-heatmap
    :data-series="chartData"
    :x-axis-labels="xAxisLabels"
    :y-axis-labels="yAxisLabels"
    x-axis-name="Hour"
    y-axis-name="Day"
    :show-tooltip="true"
  />
</template>
```

## Interaction

### Chart popovers

By hovering over specific data points on charts, users will see a [popover](/components/popover/). The popovers for charts help provide users with more detailed information about both the values being hovered on and their corresponding positions on the x and y axes. The data displayed in the chart popovers is as follows:

- Popover header: x-axis value (x-axis title)
- Popover body: y-axis title, value

Hovering over any of the charts on this page reveals a visual example of how popover content is structured in charts. Placement is set to the right by default to avoid obstructing y-axis data but can be adjusted if doing so would make the chart easier to read. The popover placement should dynamically shift depending on the selected element and space available in the chart.

#### Text wrapping in chart popovers

The max-width of chart popovers is `512px`, with long chart values wrapping rather than truncating. When chart values in popovers wrap, break the word into two lines without using a hyphen.

### Chart legends

Chart data can be toggled on and off by clicking its related item in the legend.

### Disabling Legends

By default, to prevent the chart from disappearing, all legends can't be toggled off – the last
active legend will be disabled. To manually disable a legend, pass it the
`disabled` property in `seriesInfo`:

```js
seriesInfo = [
  {
    name: 'Example Legend',
    color: 'blue',
    disabled: true,
    type: 'line',
  },
];
```

### More options menu

A "more options" menu (vertical ellipses) can be used in the top righthand corner of charts. This provides users with access to additional chart functionality (such as copying chart embed code) which isn't directly displayed on or near the chart.

### Series label

Displays chart data series name as a label for chart legend, tooltip, etc.

```vue
<!-- live-example title="Series label" -->
<gl-chart-series-label color="#617ae2" type="solid">
  Series
</gl-chart-series-label>
```

### Tooltip

Uses GitLab UI's `popover` component in lieu of echart's tooltip.

```vue
<!-- live-example title="Tooltip" -->
<script>
export default {
  data() {
    return {
      chart: null,
      options: {},
      showTooltip: true,
      top: '50%',
      left: '0px',
    };
  },
  methods: {
    onCreated(chart) {
      this.chart = chart;
    },
  },
};
</script>

<template>
  <div class="gl-relative">
    <gl-chart :options="options" :height="100" @created="onCreated" />
    <gl-chart-tooltip v-if="chart" :chart="chart" :show="showTooltip" :top="top" :left="left">
      <template #title>
        <div>Example Title</div>
      </template>
      Example Content
    </gl-chart-tooltip>
  </div>
</template>
```

### Zoom bar

ECharts has a default mechanism for [zooming on charts](https://echarts.apache.org/en/option.html#dataZoom). A zoom bar gives users more control over how much data is displayed at any one time, and gives them the ability to dig into issues they are observing at a more granular level.

The zoom bar is not added to all charts by default and shouldn't be used in cases where the chart neatly fits its container. However, in instances where the chart would otherwise overflow its container or where there is a large amount of data for users to explore, the zoom bar should be introduced.

## Design specifications

Color, spacing, dimension, and layout specific information pertaining to this component can be viewed using the following links:

[Pajamas UI Kit →](https://www.figma.com/file/17NxNEMa7i28Is8sMetO2H/Data-Visualization?node-id=3%3A0)

[Line chart in Pajamas UI Kit →](https://www.figma.com/file/17NxNEMa7i28Is8sMetO2H/Data-Visualization?node-id=63%3A697)

## Code reference

### ECharts Wrapper

The chart component is a Vue component wrapper around [Apache ECharts](https://echarts.apache.org/en/api.html#echarts).
The chart component accepts width and height props in order to allow the user to make it responsive.

<note>When implementing a chart type that does not already have a GitLab UI component, you can use this component alonside the [ECharts options](https://echarts.apache.org/en/api.html#echarts) to build your chart. Each type of chart should still follow the general guidelines on this page.</note>

### EChart Lifecycle

This component emits the following events during the ECharts lifecycle:

- `created`: emitted after calling `echarts.init`
- `updated`: emitted after calling `echarts.setOption`

In all cases, the event payload is the
[echart instance](https://echarts.apache.org/en/api.html#echartsInstance).
