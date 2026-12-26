# Source

https://cloudscape.design/components/mixed-line-bar-chart/?tabId=usage

Cloudscape Design System
Get started
Foundation
Components
Patterns
Demos
AI
GitHub 
Components
Action card
AI components
Alert
Anchor navigation
App layout
App layout toolbar
Attribute editor
Autosuggest
Badge
Board components
Box
Breadcrumb group
Button
Button dropdown
Button group
Calendar
Cards
Charts
Charts (Legacy)
Bar chart
Line chart
Area chart
Mixed line and bar chart
Pie and donut charts
Checkbox
Code editor
Code view
Collection preferences
Collection select filter
Column layout
Container
Content layout
Control group
Copy to clipboard
Date input
Date picker
Date range picker
Dialog
Divider
Drawer
Dropdown
Error boundary
Expandable section
File uploading components
Flashbar
Form
Form field
Grid
Header
Help panel
Icon
Icon provider
Input
Item card
Key-value pairs
Link
List
Live region
Modal
Multiselect
Navigable group
Option list
Pagination
Panel layout
Popover
Progress bar
Property filter
Radio button
Radio group
S3 resource selector
Segmented control
Select
Side navigation
Skeleton
Slider
Space between
Spinner
Split panel
Status indicator
Steps
Table
Table atomic components
Tabs
Tag editor
Text content
Text filter
Text area
Tiles
Time input
Toggle
Toggle button
Token
Token group
Tooltip
Top navigation
Tree view
Truncated text
Tutorial components
Wizard
Cloudscape Design System
Components
Charts (Legacy)
Mixed line and bar chart
Cloudscape Design System
Components
Charts (Legacy)
Mixed line and bar chart
Mixed line and bar chart

Visualizes different, but related, series of data on a single chart.

Get design library
Browse code
Consider using new charts powered by Highcharts
The chart components on this page are now considered “legacy” and are replaced by new chart components powered by Highcharts. Cloudscape will continue to support legacy chart components, but we highly recommend that you consider using the new chart components which are more flexible and feature-rich. Keep in mind that Highcharts is a commercial third-party library, so you need to acquire the appropriate licenses. For more information, refer to the new charts page and the charts migration guide.
Playground
API
Testing
Usage
On this section
General guidelines
Features
Writing guidelines
Accessibility guidelines
About this page
Published: February 22, 2021
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Show time units on the X axis.
Use for categorical data only.
Skip axis labels for time series in regular intervals to avoid an overwhelming number of labels.
Try to limit the number of items in a metric breakdown to seven to help conserve space. Priority should be given to the content that adds value to the user.
Don't
Don’t use a filter when the visualization has only one metric or data series.
Don’t use a legend when there is only one metric on the chart and the data shown is explained in the chart title.
Don't truncate a data series name if the entire string is necessary to identify the data presented.
Don't use a mixed line and bar chart when all data series are the same type of metric. For example: Average network load for two instances.
In chart series detail don't add links to both metric key and metric value. Instead, pick one or the other.
Features
Data area

The data area is where the data is visualized. 

The data area is delineated by the X and Y axes, which provide context to the data series represented in the data area.

The data area can contain a single data series, or multiple data series. The data area can also include thresholds.

If there are gaps in the data, then these should show as gaps in the data series.

A mixed chart shows one data series as bars and one or more data series as lines. This provides the ability to visualize related data series that share axis labels and helps users differentiate the data thanks to the distinct visual representation styles.

For example: A chart that shows total data transferred using bars (to emphasize the measure of volume) and the average amount transferred as a line (to emphasize the measure of change over time).

Data area

The data area is where data is visualized. 

The data area is delineated by the X and Y axes, which provide context to the data series represented.

The data area can contain a single data series, multiple data series, and thresholds.

Axis labels

Axis labels provide context for the visualized data in the data area.

Axis labels are placed in two locations:

Y axis labels: Shown to the left of the Y axis and often used for sequential values.

X axis labels: Shown below the X axis and often used for time intervals.

There are two types of axis labels:

Numerical: Values are quantitative and continual.

For example: 0, 10K, 20K, 30K

Categorical: Grouping of data that does not have a typical order.

For example: different types of resource instances.

Axis titles - optional

Axis titles provide additional explanation for axis labels. For example, for axis labels that contain temperature intervals, an axis title could be the following: Temperature in Celsius.


If a set of axis labels is self-explanatory, such as a date interval, then the axis title isn’t needed.

Zero baseline - optional

Using a zero baseline adds greater visual emphasis in the data visualization. For example, a visualization showing revenue should have the zero baseline emphasized because it delineates the threshold between positive and negative revenue.


In most cases, the zero baseline should be emphasized. However, there are two exceptions:

When zero is not a meaningful threshold

For example: F° temperature scale.

When relative changes are more meaningful to emphasize than absolute

For example: a stock chart.

Legend - optional

The legend displays more information about the data that appears in the data area.

Legend title –The legend title provides additional context to the legend. It’s not required when legend items are self-explanatory or the chart title provides sufficient context.

Legend items – Each data series in the data area also has a legend item, which shows the style (color, design) of the element and the data series name.

The legend is optional if the chart includes only one metric and the chart title or other metadata explains the data shown.


Details popover - optional

Provides additional information on specific data points using a popover. Information about a segment such as the name and value are displayed as key value pairs, use links or text. More key-value pairs can also be displayed to better understand the breakdown of a segment's data.

There are two main ways to interact with the details popover:

On hover: When a user hovers on the data area, the popover shows the name and value for each data point.

On select: If a user selects the data area, the popover fixes in position. This works well for assistive devices and devices without hover states.

Metric breakdown and drill down
When there is additional information that makes up a metric, these can be displayed as key-value pairs that are nested under a metric that is made up of related child metrics.

This can be either be listed as key-value pairs or placed in an expandable section to conserve space. For example:

A nested grouping of related child services under a parent key of other services.

A list of accounts that contribute to a combined metric value of its parent.

With links, you can provide access to a break down of more details on a new page.

Link in the Key: Add an external link, which opens details in a new page.
For example linking to a specific account to view customer details.

Link in the Value: Add an external link to a value to provide a drill down into the value. For example, linking to a full page table to view a filtered list of accounts that are in an error state.

Sizes
The details popover supports all popover sizes. Use the appropriate popover size based on the amount of information you want to display, such as the length of associated labels.

Popover footer
To enable additional actions and drill down on the selected metric you can use the footer area of the popover. Use the footer to add:

Actions: Up to two buttons. When you have more than two buttons group these in a button dropdown to conserve space.

Drill down: Drill down functionality such as filters and text. See chart metric drill down for further information.

Thresholds - optional

A threshold is a dashed line shown on a chart’s data area that helps define the metrics immediately preceding or following it. A threshold is a fixed number and does not change across the chart. It can be plotted against the X or Y axis as needed. For information about customizing the threshold color, see threshold color.

Responsive sizing

Charts have a default set height. However, the width is dynamic and resizes to fill its container.

Built-in filter - optional

The chart component has a built-in filter so users can select what data metrics show on the chart. By default, all data metrics in the source data are selected to show on the chart. Use a filter when the source dataset has three or more data metrics.

Additional filters - optional

To support users’ data exploration needs, you can add more filters in the chart component. For example: A date picker so users can filter data based on different periods of time.

States
Loading

The state of fetching data prior to the visualization being displayed. Show loading state text when the component is in this state.

Error

The state of the component when it fails to fetch data. Display error state text and provide a recovery action as a recovery mechanism.

No match

The state of visualization when there is no data to display after a user applied filters. Display no match state text and provide an action button to revert to the default state of the visualization.

Empty

The state of the component when there is no data to display. It could occur when the source data set has no metrics. Display empty state text when the component is in this state.

Writing guidelines
General writing guidelines

Use sentence case, but continue to capitalize proper nouns and brand names correctly in context.

Use end punctuation, except in headers and buttons. Don’t use exclamation points.

Use present-tense verbs and active voice.

Don't use please, thank you, ellipsis (...), ampersand (&), e.g., i.e., or etc. in writing.

Avoid directional language.

For example: use previous not above, use following not below.

Use device-independent language.

For example: use choose or select not click.

Component-specific guidelines

Avoid truncating any parts of data series names that could be important in differentiating it from other data series.

Chart title

Use nouns to describe what the visualization contains.

For example: Revenue or CPU utilization

Axis titles - optional

Axis titles should be concise, typically from 1 to 3 words.

If relevant, include the axis label’s unit in the axis title.

For example: Billed (USD)

Axis labels

When writing date and times, follow the guidelines for timestamps.

Use common abbreviations to reduce visual complexity and make the visualization easier to scan.

For example: Sun instead of Sunday, and Jan instead of January

Include relevant typographic symbols with label numbers, such as currency denomination or degree symbol for temperature (when appropriate).

For example: $10 or F°

Legend title - optional

Use nouns to describe what items the legend contains.

For example: Instance types or Browsers

Loading state

Use this text Loading chart

Follow the guidelines for loading states.

Error state

Error message

Use this text: The data couldn't be fetched. Try again later.

Recovery action

Use this text: Retry

Empty state

No data available

Use this text: No data available

Zero results state

For the message, use this text: No data available

For the button, use this text: Reset filters

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

For the default filter, follow the guidelines for multiselect accessibility.

Use an accessible color palette for visualizations. Follow the guidelines for data visualization color.

Alternative text for chart description

Provide alternative text for the chart. This is only referenced by screen readers or when a user hovers over the chart area with their pointer.

Use the format: [Chart type] showing the [data displayed]. If applicable, also include the timeframe for the data displayed.

For example: Chart showing the number of resource errors in the last 6 months.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
