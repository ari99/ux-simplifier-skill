# Source

https://atlassian.design/components/tokens

Skip to:
Top Bar
Sidebar
Main Content
Design system
News
Search
Theme
Get started
Foundations
Components

Forms and input

Button
Calendar
Checkbox
Comment
Date time picker
Dropdown menu
Dropdown menu
Beta
Focus ring
Caution
Form
Radio
Range
Select
Text area
Text field
Toggle

Images and icons

Avatar
Avatar group
Icon
Image
Object
Logo
Tile

Labels

Badge
Date label
Lozenge
Tag
Tag group

Layout and structure

Page
Caution
Page header
Panel

Loading

Progress bar
Skeleton
Spinner

Messaging

Banner
Empty state
Flag
Inline message
Modal dialog
Spotlight
Section message

Navigation

Breadcrumbs
Link
Menu
Caution
Navigation system
Pagination
Tabs

Overlays and layering

Drawer
Caution
Inline dialog
Caution
Popup
Tooltip

Primitives

Overview
Box
Inline
Stack
Flex
Grid
Bleed
XCSS
Caution
Responsive
Text
MetricText
Pressable
Anchor
Focusable

Status indicators

Progress indicator
Progress tracker

Text and data display

Code
Dynamic table
Heading
Inline edit
Table
Caution
Table tree
Visually hidden

Libraries

CSS
Beta
CSS reset
Design tokens
Entry Points
Beta
Motion
Popper
Portal
Deprecated
Pragmatic drag and drop

Tooling

App provider
Beta
ESLint plugin
Storybook addon
Stylelint plugin
UI Styling Standard

Deprecated

Atlassian navigation
Deprecated
Blanket
Deprecated
Layout grid
Deprecated
Onboarding (spotlight)
Deprecated
Page layout
Deprecated
Side navigation
Deprecated
Rovo UI
Tools
AMP Patterns
Release phases
Contact us
Design tokens
Design tokens are the single source of truth to name and store design decisions.
Neutral selected-state tokens

When the platform-dst-tokens-finesse feature flag is enabled, color tokens for selected states use neutral colors instead of blue.

All tokens
Code
Examples
Changelog
All tokens
Token picker
Filters 
1
JavaScript syntax
Exact search
Border
Width
Token and description
Value
border.width

The default width for all standard component borders and dividers.

Introduced v1.5.2
1px
border.width.dropindicator

Use for the stroke of a drop-target outline or insertion line. Pair with color.border.dropindicator for an accepting target or color.border.dropindicator.warning for a blocked instruction.

Introduced v20.16.0
2px
border.width.selected

Use for the width of a border or visual indicator that communicates selection, such as an active tab or a chosen item. Pair with color.border.selected. Do not use as a substitute for a separate keyboard focus indicator.

Introduced v6.1.0
2px
border.width.focused

Use for the width of the focus ring on an interactive element that currently has keyboard or input focus. Pair with color.border.focused. When the element is also selected, keep the selection indicator and add the focus ring.

Introduced v6.1.0
2px
Color
Background
Token and description
Light value
Dark value
color.background.accent.lime.subtlest
Lime100
Lime1000
color.background.accent.lime.subtlest.hovered
Lime200
Lime900
color.background.accent.lime.subtlest.pressed
Lime250
Lime850

Use for for backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v1.6.0
color.background.accent.lime.subtler
Lime200
Lime900
color.background.accent.lime.subtler.hovered
Lime250
Lime850
color.background.accent.lime.subtler.pressed
Lime300
Lime800

Use for for backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v1.6.0
color.background.accent.lime.subtle
Lime400
Lime800
color.background.accent.lime.subtle.hovered
Lime300
Lime850
color.background.accent.lime.subtle.pressed
Lime250
Lime900

Use for vibrant for backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v1.6.0
color.background.accent.lime.bolder
Lime700
Lime400
color.background.accent.lime.bolder.hovered
Lime800
Lime300
color.background.accent.lime.bolder.pressed
Lime850
Lime250

Use for for backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v1.6.0
color.background.accent.red.subtlest
Red100
Red1000
color.background.accent.red.subtlest.hovered
Red200
Red900
color.background.accent.red.subtlest.pressed
Red250
Red850

Use for red backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.red.subtler
Red200
Red900
color.background.accent.red.subtler.hovered
Red250
Red850
color.background.accent.red.subtler.pressed
Red300
Red800

Use for red backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.red.subtle
Red400
Red800
color.background.accent.red.subtle.hovered
Red300
Red850
color.background.accent.red.subtle.pressed
Red250
Red900

Use for vibrant red backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.red.bolder
Red700
Red400
color.background.accent.red.bolder.hovered
Red800
Red300
color.background.accent.red.bolder.pressed
Red850
Red250

Use for red backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.orange.subtlest
Orange100
Orange1000
color.background.accent.orange.subtlest.hovered
Orange200
Orange900
color.background.accent.orange.subtlest.pressed
Orange250
Orange850

Use for orange backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.orange.subtler
Orange200
Orange900
color.background.accent.orange.subtler.hovered
Orange250
Orange850
color.background.accent.orange.subtler.pressed
Orange300
Orange800

Use for orange backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.orange.subtle
Orange400
Orange800
color.background.accent.orange.subtle.hovered
Orange300
Orange850
color.background.accent.orange.subtle.pressed
Orange250
Orange900

Use for vibrant orange backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.orange.bolder
Orange700
Orange400
color.background.accent.orange.bolder.hovered
Orange800
Orange300
color.background.accent.orange.bolder.pressed
Orange850
Orange250

Use for orange backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.yellow.subtlest
Yellow100
Yellow1000
color.background.accent.yellow.subtlest.hovered
Yellow200
Yellow900
color.background.accent.yellow.subtlest.pressed
Yellow250
Yellow850

Use for yellow backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.yellow.subtler
Yellow200
Yellow900
color.background.accent.yellow.subtler.hovered
Yellow250
Yellow850
color.background.accent.yellow.subtler.pressed
Yellow300
Yellow800

Use for yellow backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.yellow.subtle
Yellow300
Yellow800
color.background.accent.yellow.subtle.hovered
Yellow400
Yellow850
color.background.accent.yellow.subtle.pressed
Yellow250
Yellow900

Use for vibrant yellow backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.yellow.bolder
Yellow700
Yellow400
color.background.accent.yellow.bolder.hovered
Yellow800
Yellow300
color.background.accent.yellow.bolder.pressed
Yellow850
Yellow250

Use for yellow backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.green.subtlest
Green100
Green1000
color.background.accent.green.subtlest.hovered
Green200
Green900
color.background.accent.green.subtlest.pressed
Green250
Green850

Use for green backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.green.subtler
Green200
Green900
color.background.accent.green.subtler.hovered
Green250
Green850
color.background.accent.green.subtler.pressed
Green300
Green800

Use for green backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.green.subtle
Green400
Green800
color.background.accent.green.subtle.hovered
Green300
Green850
color.background.accent.green.subtle.pressed
Green250
Green900

Use for vibrant green backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.green.bolder
Green700
Green400
color.background.accent.green.bolder.hovered
Green800
Green300
color.background.accent.green.bolder.pressed
Green850
Green250

Use for green backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.teal.subtlest
Teal100
Teal1000
color.background.accent.teal.subtlest.hovered
Teal200
Teal900
color.background.accent.teal.subtlest.pressed
Teal250
Teal850

Use for teal backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.teal.subtler
Teal200
Teal900
color.background.accent.teal.subtler.hovered
Teal250
Teal850
color.background.accent.teal.subtler.pressed
Teal300
Teal800

Use for teal backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.teal.subtle
Teal400
Teal800
color.background.accent.teal.subtle.hovered
Teal300
Teal850
color.background.accent.teal.subtle.pressed
Teal250
Teal900

Use for vibrant teal backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.teal.bolder
Teal700
Teal400
color.background.accent.teal.bolder.hovered
Teal800
Teal300
color.background.accent.teal.bolder.pressed
Teal850
Teal250

Use for teal backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.blue.subtlest
Blue100
Blue1000
color.background.accent.blue.subtlest.hovered
Blue200
Blue900
color.background.accent.blue.subtlest.pressed
Blue250
Blue850

Use for blue backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.blue.subtler
Blue200
Blue900
color.background.accent.blue.subtler.hovered
Blue250
Blue850
color.background.accent.blue.subtler.pressed
Blue300
Blue800

Use for blue backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.blue.subtle
Blue400
Blue800
color.background.accent.blue.subtle.hovered
Blue300
Blue850
color.background.accent.blue.subtle.pressed
Blue250
Blue900

Use for vibrant blue backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.blue.bolder
Blue700
Blue400
color.background.accent.blue.bolder.hovered
Blue800
Blue300
color.background.accent.blue.bolder.pressed
Blue850
Blue250

Use for blue backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.purple.subtlest
Purple100
Purple1000
color.background.accent.purple.subtlest.hovered
Purple200
Purple900
color.background.accent.purple.subtlest.pressed
Purple250
Purple850

Use for purple backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.purple.subtler
Purple200
Purple900
color.background.accent.purple.subtler.hovered
Purple250
Purple850
color.background.accent.purple.subtler.pressed
Purple300
Purple800

Use for purple backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.purple.subtle
Purple400
Purple800
color.background.accent.purple.subtle.hovered
Purple300
Purple850
color.background.accent.purple.subtle.pressed
Purple250
Purple900

Use for vibrant purple backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.purple.bolder
Purple700
Purple400
color.background.accent.purple.bolder.hovered
Purple800
Purple300
color.background.accent.purple.bolder.pressed
Purple850
Purple250

Use for purple backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.magenta.subtlest
Magenta100
Magenta1000
color.background.accent.magenta.subtlest.hovered
Magenta200
Magenta900
color.background.accent.magenta.subtlest.pressed
Magenta250
Magenta850

Use for magenta backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.magenta.subtler
Magenta200
Magenta900
color.background.accent.magenta.subtler.hovered
Magenta250
Magenta850
color.background.accent.magenta.subtler.pressed
Magenta300
Magenta800

Use for magenta backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.magenta.subtle
Magenta400
Magenta800
color.background.accent.magenta.subtle.hovered
Magenta300
Magenta850
color.background.accent.magenta.subtle.pressed
Magenta250
Magenta900

Use for vibrant magenta backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.magenta.bolder
Magenta700
Magenta400
color.background.accent.magenta.bolder.hovered
Magenta800
Magenta300
color.background.accent.magenta.bolder.pressed
Magenta850
Magenta250

Use for magenta backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.accent.gray.subtlest
Neutral200
DarkNeutral300
color.background.accent.gray.subtlest.hovered
Neutral300
DarkNeutral350
color.background.accent.gray.subtlest.pressed
Neutral400
DarkNeutral400

Use for gray backgrounds when there is no meaning tied to the color. Reserved for when you only want a hint of color.

Introduced v0.7.0
color.background.accent.gray.subtler
Neutral300
DarkNeutral400
color.background.accent.gray.subtler.hovered
Neutral400
DarkNeutral500
color.background.accent.gray.subtler.pressed
Neutral500
DarkNeutral600

Use for gray backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.gray.subtle
Neutral500
DarkNeutral500
color.background.accent.gray.subtle.hovered
Neutral400
DarkNeutral400
color.background.accent.gray.subtle.pressed
Neutral300
DarkNeutral350

Use for vibrant gray backgrounds when there is no meaning tied to the color, such as colored tags.

Introduced v0.7.0
color.background.accent.gray.bolder
Neutral700
DarkNeutral700
color.background.accent.gray.bolder.hovered
Neutral800
DarkNeutral800
color.background.accent.gray.bolder.pressed
Neutral900
DarkNeutral900

Use for gray backgrounds when there is no meaning tied to the color, and the background needs to pass min 3:1 contrast requirements.

Introduced v0.7.0
color.background.code.added.highlight

Use for highlighted added code lines.

Introduced v16.0.0
Green100
Green1000
color.background.code.added.line

Use for added code lines.

Introduced v16.0.0
Green200A40
Green900A70
color.background.code.default

Use for the default background of code blocks and code diffs.

Introduced v16.0.0
Neutral0
DarkNeutral100
color.background.code.gutter

Use for the background of code gutters.

Introduced v16.0.0
Neutral200
DarkNeutral200
color.background.code.highlight

Use for highlighted unchanged code lines.

Introduced v16.0.0
Neutral200
DarkNeutral200
color.background.code.removed.highlight

Use for highlighted removed code lines.

Introduced v16.0.0
Red100
Red1000
color.background.code.removed.line

Use for removed code lines.

Introduced v16.0.0
Red200A40
Red900A70
color.background.disabled

Use for backgrounds of elements in a disabled state.

Introduced v0.0.15
Neutral200A
DarkNeutral300A
color.background.draghandle
Blue700
Blue400
color.background.draghandle.hovered
Blue800
Blue300
color.background.draghandle.pressed
Blue900
Blue200

Use for the resting background of a filled drag or resize handle. Pair a filled grip with color.icon.inverse. Handles revealed on hover can be transparent at rest.

Introduced v20.10.0
color.background.droptarget
Blue100
Blue1000
color.background.droptarget.hovered
Blue200
Blue900

Use for the background of available drop destinations when the experience highlights eligible targets during a drag operation. Use color.background.droptarget.hovered for the current receiving destination. Ordinary pointer hover does not activate this state. Keep persistent selection, keyboard focus, and reserved placeholder space separate; preserve maintained insertion, combine, and nested-group treatments.

Introduced v20.10.0
color.background.input
Neutral0
DarkNeutral200
color.background.input.hovered
Neutral100
DarkNeutral250
color.background.input.pressed
Neutral0
DarkNeutral200

Use for background of form UI elements, such as text fields, checkboxes, and radio buttons.

Introduced v0.6.0
color.background.inverse.subtle
#00000029
#FFFFFF29
color.background.inverse.subtle.hovered
#0000003D
#FFFFFF3D
color.background.inverse.subtle.pressed
#00000052
#FFFFFF52

Use for backgrounds of elements on a bold background, such as in the buttons on spotlight cards.

Introduced v0.8.3
color.background.neutral
Neutral200A
DarkNeutral200A
color.background.neutral.hovered
Neutral300A
DarkNeutral300A
color.background.neutral.pressed
Neutral400A
DarkNeutral400A

The default background for neutral elements, such as default buttons.

Introduced v0.6.0
color.background.neutral.subtle
transparent
transparent
color.background.neutral.subtle.hovered
Neutral200A
DarkNeutral200A
color.background.neutral.subtle.pressed
Neutral300A
DarkNeutral300A

Use for the background of elements that appear to have no background in a resting state, such as subtle buttons and menu items.

Introduced v0.6.0
color.background.neutral.bold
Neutral1000
DarkNeutral1000
color.background.neutral.bold.hovered
Neutral900
DarkNeutral900
color.background.neutral.bold.pressed
Neutral800
DarkNeutral800

A vibrant background option for neutral UI elements, such as announcement banners.

Introduced v0.6.0
color.background.selected
Blue100
Blue1000
color.background.selected.hovered
Blue200
Blue900
color.background.selected.pressed
Blue300
Blue800

Use for the background of an element that communicates selection, such as a selected navigation item, or the opened state of a dropdown trigger. Use color.background.selected.hovered or color.background.selected.pressed when interacting with a selected element. Selection is distinct from keyboard focus and hover alone.

Introduced v0.6.2
color.background.selected.bold
Blue700
Blue400
color.background.selected.bold.hovered
Blue800
Blue300
color.background.selected.bold.pressed
Blue900
Blue200

Use for the bold background of selected controls, such as checked checkboxes and selected radio buttons. Pair with color.text.inverse or color.icon.inverse for foreground content. Do not use for primary actions or keyboard focus alone.

Introduced v0.6.2
color.background.brand.subtlest
Blue100
Blue1000
color.background.brand.subtlest.hovered
Blue200
Blue900
color.background.brand.subtlest.pressed
Blue250
Blue850

Use for the background of elements used to reinforce our brand, but with less emphasis.

Introduced v1.13.0
color.background.brand.bold
Blue700
Blue400
color.background.brand.bold.hovered
Blue800
Blue300
color.background.brand.bold.pressed
Blue850
Blue250

Use for the background of elements used to reinforce our brand, but with more emphasis.

Introduced v0.6.0
color.background.brand.boldest
Blue1000
Blue100
color.background.brand.boldest.hovered
Blue900
Blue200
color.background.brand.boldest.pressed
Blue850
Blue250

Use for the background of elements used to reinforce our brand, that need to stand out a lot.

Introduced v1.13.0
color.background.danger
Red100
Red1000
color.background.danger.hovered
Red200
Red900
color.background.danger.pressed
Red250
Red850

Use for backgrounds communicating critical information, such in error section messages.

Introduced v0.6.0
color.background.danger.subtler
Red200
Red900
color.background.danger.subtler.hovered
Red250
Red850
color.background.danger.subtler.pressed
Red300
Red800

Use for backgrounds of danger lozenges and badges to ensure accessibility and desired visual appearance.

Introduced v8.1.0
color.background.danger.subtle

Background colour for non-interactive elements communicating critical danger information (e.g. semantic badges, status pills, callout chips). Sits between subtler and bold in visual emphasis. Not for interactive surfaces — see color.background.danger.bold or color.background.danger.subtler for interactive states.

Introduced v13.2.0
Red300
Red800
color.background.danger.bold
Red700
Red400
color.background.danger.bold.hovered
Red800
Red300
color.background.danger.bold.pressed
Red850
Red250

A vibrant background option for communicating critical information, such as in danger buttons and error banners.

Introduced v0.6.0
color.background.warning
Orange100
Orange1000
color.background.warning.hovered
Orange200
Orange900
color.background.warning.pressed
Orange250
Orange850

Use for backgrounds communicating caution, such as in warning section messages.

Introduced v0.6.0
color.background.warning.subtler
Orange200
Orange900
color.background.warning.subtler.hovered
Orange250
Orange850
color.background.warning.subtler.pressed
Orange300
Orange800

Use for backgrounds of warning lozenges and badges to ensure accessibility and desired visual appearance.

Introduced v8.1.0
color.background.warning.subtle

Background colour for non-interactive elements communicating caution (e.g. status pills, callout chips). Sits between subtler and bold in visual emphasis. Not for interactive surfaces — see color.background.warning.bold or color.background.warning.subtler for interactive states.

Introduced v13.2.0
Orange250
Orange800
color.background.warning.bold
Orange300
Orange300
color.background.warning.bold.hovered
Orange400
Orange400
color.background.warning.bold.pressed
Orange500
Orange500

A vibrant background option for communicating caution, such as in warning buttons and warning banners.

Introduced v0.6.0
color.background.success
Lime100
Lime1000
color.background.success.hovered
Lime200
Lime900
color.background.success.pressed
Lime250
Lime850

Use for backgrounds communicating a favorable outcome, such as in success section messages.

Introduced v0.6.0
color.background.success.subtler
Lime200
Lime900
color.background.success.subtler.hovered
Lime250
Lime850
color.background.success.subtler.pressed
Lime300
Lime800

Use for backgrounds of success lozenges and badges to ensure accessibility and desired visual appearance.

Introduced v8.1.0
color.background.success.subtle

Background colour for non-interactive elements communicating success (e.g. semantic badges, status pills, callout chips). Sits between subtler and bold in visual emphasis. Not for interactive surfaces — see color.background.success.bold or color.background.success.subtler for interactive states.

Introduced v13.2.0
Lime300
Lime800
color.background.success.bold
Lime700
Lime400
color.background.success.bold.hovered
Lime800
Lime300
color.background.success.bold.pressed
Lime850
Lime250

A vibrant background option for communicating a favorable outcome, such as in checked toggles.

Introduced v0.6.0
color.background.discovery
Purple100
Purple1000
color.background.discovery.hovered
Purple200
Purple900
color.background.discovery.pressed
Purple250
Purple850

Use for backgrounds communicating change or something new, such as in discovery section messages.

Introduced v0.6.0
color.background.discovery.subtler
Purple200
Purple900
color.background.discovery.subtler.hovered
Purple250
Purple850
color.background.discovery.subtler.pressed
Purple300
Purple800

Use for backgrounds of discovery lozenges and badges to ensure accessibility and desired visual appearance.

Introduced v8.1.0
color.background.discovery.subtle

Background colour for non-interactive elements communicating discovery (e.g. semantic badges, status pills, callout chips). Sits between subtler and bold in visual emphasis. Not for interactive surfaces — see color.background.discovery.bold or color.background.discovery.subtler for interactive states.

Introduced v13.2.0
Purple300
Purple800
color.background.discovery.bold
Purple700
Purple400
color.background.discovery.bold.hovered
Purple800
Purple300
color.background.discovery.bold.pressed
Purple850
Purple250

A vibrant background option communicating change or something new, such as in onboarding spotlights.

Introduced v0.6.0
color.background.information
Blue100
Blue1000
color.background.information.hovered
Blue200
Blue900
color.background.information.pressed
Blue250
Blue850

Use for backgrounds communicating information or something in-progress, such as in information section messages.

Introduced v0.6.0
color.background.information.subtler
Blue200
Blue900
color.background.information.subtler.hovered
Blue250
Blue850
color.background.information.subtler.pressed
Blue300
Blue800

Use for backgrounds of information lozenges and badges to ensure accessibility and desired visual appearance.

Introduced v8.1.0
color.background.information.subtle

Background colour for non-interactive elements communicating information (e.g. semantic badges, status pills, callout chips). Sits between subtler and bold in visual emphasis. Not for interactive surfaces — see color.background.information.bold or color.background.information.subtler for interactive states.

Introduced v13.2.0
Blue300
Blue800
color.background.information.bold
Blue700
Blue400
color.background.information.bold.hovered
Blue800
Blue300
color.background.information.bold.pressed
Blue850
Blue250

A vibrant background option for communicating information or something in-progress.

Introduced v0.6.0
Border
Token and description
Light value
Dark value
color.border

Use to visually group or separate UI elements, such as flat cards or side panel dividers.

Introduced v0.6.0
Neutral300A
DarkNeutral300A
color.border.accent.lime

Use for lime borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v1.6.0
Lime600
Lime500
color.border.accent.lime.subtle

Use for decorative lime borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Lime300
Lime800
color.border.accent.red

Use for red borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Red600
Red500
color.border.accent.red.subtle

Use for decorative red borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Red300
Red800
color.border.accent.orange

Use for orange borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Orange600
Orange500
color.border.accent.orange.subtle

Use for decorative orange borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Orange300
Orange800
color.border.accent.yellow

Use for yellow borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Yellow600
Yellow500
color.border.accent.yellow.subtle

Use for decorative yellow borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Yellow300
Yellow800
color.border.accent.green

Use for green borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Green600
Green500
color.border.accent.green.subtle

Use for decorative green borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Green300
Green800
color.border.accent.teal

Use for teal borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Teal600
Teal500
color.border.accent.teal.subtle

Use for decorative teal borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Teal300
Teal800
color.border.accent.blue

Use for blue borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Blue600
Blue500
color.border.accent.blue.subtle

Use for decorative blue borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Blue300
Blue800
color.border.accent.purple

Use for purple borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Purple600
Purple500
color.border.accent.purple.subtle

Use for decorative purple borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Purple300
Purple800
color.border.accent.magenta

Use for magenta borders on non-bold backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Magenta600
Magenta500
color.border.accent.magenta.subtle

Use for decorative magenta borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Magenta300
Magenta800
color.border.accent.gray

Use for borders on non-bold gray accent backgrounds.

Introduced v0.10.5
Neutral600
DarkNeutral600
color.border.accent.gray.subtle

Use for decorative gray borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Neutral400
DarkNeutral400
color.border.code

Use for code block and code diff borders.

Introduced v16.0.0
Neutral300A
DarkNeutral300A
color.border.disabled

Use for borders of elements in a disabled state.

Introduced v0.6.0
Neutral200A
DarkNeutral200A
color.border.dropindicator

Use for the outline of an active, eligible drop target or a before/after insertion indicator. Geometry distinguishes an accepting area from relative insertion. Keep keyboard focus separate. Prefer maintained drag-and-drop indicators and preserve their component-owned treatments; reserved placeholder space alone does not require this feedback.

Introduced v20.10.0
Blue700
Blue500
color.border.dropindicator.warning

Use for a drop-target outline or insertion indicator communicating a blocked drop instruction. Keep rejection and the displayed operation consistent; do not pair with an accepting drop-target background. Preserve maintained indicator warning treatments and separate keyboard focus.

Introduced v20.10.0
Orange600
Orange500
color.border.focused

Use for the focus ring or border of an element that currently has keyboard or input focus. Do not use to indicate selection or hover alone. When an element is both selected and focused, keep its selected treatment and add a separate focus indicator.

Introduced v0.6.0
Blue500
Blue300
color.border.focused.inverse

Use for the focus ring of an element on a darker fill (palette steps 600 to 1000), such as color.background.brand.bold or color.background.neutral.bold, where color.border.focused does not meet 3:1 contrast.

Introduced v20.16.0
Neutral0
DarkNeutral100
color.border.focused.bold

Use for the focus ring of an element on a lighter coloured fill (palette steps 100 to 500), where color.border.focused does not meet 3:1 contrast.

Introduced v20.16.0
Neutral1000
DarkNeutral1200
color.border.input

Use for borders of form UI elements, such as text fields, checkboxes, and radio buttons.

Introduced v0.6.0
Neutral500
DarkNeutral600
color.border.input.search

Use for the border of search inputs.

Introduced v16.12.0
Neutral300A
DarkNeutral300A
color.border.inverse

Use for borders on bold backgrounds.

Introduced v0.6.0
Neutral0
DarkNeutral0
color.border.selected

Use for borders or visual indicators that communicate selection, such as the active tab or a selected menu item, or the opened state of a dropdown trigger. Do not use as a keyboard focus indicator; use color.border.focused for focus and preserve the selected treatment when both states apply.

Introduced v0.6.2
Blue700
Blue400
color.border.brand

Use for borders or visual indicators of elements that reinforce our brand, such as logos or primary buttons.

Introduced v0.6.0
Blue700
Blue400
color.border.danger

Use for borders communicating critical information, such as the borders on invalid text fields.

Introduced v0.6.0
Red600
Red500
color.border.danger.subtle

Use for decorative danger borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Red300
Red800
color.border.warning

Use for borders communicating caution.

Introduced v0.6.0
Orange600
Orange500
color.border.warning.subtle

Use for decorative warning borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Orange300
Orange800
color.border.success

Use for borders communicating a favorable outcome, such as the borders on validated text fields.

Introduced v0.6.0
Lime600
Lime500
color.border.success.subtle

Use for decorative success borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Lime300
Lime800
color.border.discovery

Use for borders communicating change or something new, such as the borders in onboarding spotlights.

Introduced v0.6.0
Purple600
Purple500
color.border.discovery.subtle

Use for decorative discovery borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Purple300
Purple800
color.border.information

Use for borders communicating information or something in-progress.

Introduced v0.6.0
Blue600
Blue500
color.border.information.subtle

Use for decorative information borders that do not need to meet 3:1 contrast requirements.

Introduced v13.2.0
Blue300
Blue800
color.border.bold

A neutral border option that passes min 3:1 contrast ratios.

Introduced v0.10.8
Neutral600
DarkNeutral600
Text
Token and description
Light value
Dark value
color.text

Use for primary text, such as body copy, sentence case headers, and buttons.

Introduced v0.6.0
Neutral1000
DarkNeutral1000
color.text.accent.lime

Use for lime text on subtlest and subtler lime accent backgrounds when there is no meaning tied to the color.

Introduced v1.8.0
Lime800
Lime300
color.text.accent.lime.bolder

Use for lime text on subtle lime accent backgrounds when there is no meaning tied to the color.

Introduced v1.8.0
Lime900
Lime200
color.text.accent.red

Use for red text on subtlest and subtler red accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Red800
Red300
color.text.accent.red.bolder

Use for red text on subtle red accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Red900
Red200
color.text.accent.orange

Use for orange text on subtlest and subtler orange accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Orange800
Orange300
color.text.accent.orange.bolder

Use for orange text on subtle orange accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Orange900
Orange200
color.text.accent.yellow

Use for yellow text on subtlest and subtler yellow accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Yellow800
Yellow300
color.text.accent.yellow.bolder

Use for yellow text on subtle yellow accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Yellow900
Yellow200
color.text.accent.green

Use for green text on subtlest and subtler green accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Green800
Green300
color.text.accent.green.bolder

Use for green text on subtle green accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Green900
Green200
color.text.accent.teal

Use for teal text on subtlest and subtler teal accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Teal800
Teal300
color.text.accent.teal.bolder

Use for teal text on subtle teal accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Teal900
Teal200
color.text.accent.blue

Use for blue text on subtlest and subtler blue accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Blue800
Blue300
color.text.accent.blue.bolder

Use for blue text on subtle blue accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Blue900
Blue200
color.text.accent.purple

Use for purple text on subtlest and subtler purple accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Purple800
Purple300
color.text.accent.purple.bolder

Use for purple text on subtle purple accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Purple900
Purple200
color.text.accent.magenta

Use for magenta text on subtlest and subtler magenta accent backgrounds when there is no meaning tied to the color.

Introduced v0.6.0
Magenta800
Magenta300
color.text.accent.magenta.bolder

Use for magenta text on subtle magenta accent backgrounds when there is no meaning tied to the color.

Introduced v0.7.0
Magenta900
Magenta200
color.text.accent.gray

Use for text on non-bold gray accent backgrounds, such as colored tags.

Introduced v0.10.5
Neutral800
DarkNeutral800
color.text.accent.gray.bolder

Use for text and icons on gray subtle accent backgrounds.

Introduced v0.10.5
Neutral1100
DarkNeutral1100
color.text.code.accent.1

Use for an additional syntax-highlighting text color.

Introduced v16.0.0
Magenta800
Magenta300
color.text.code.accent.2

Use for an additional syntax-highlighting text color.

Introduced v16.0.0
Blue800
Blue300
color.text.code.comments

Use for comments in syntax-highlighted code.

Introduced v16.0.0
Neutral800
DarkNeutral800
color.text.code.default

Use for default text in code blocks and code diffs.

Introduced v16.0.0
Neutral800
DarkNeutral800
color.text.code.functions

Use for functions in syntax-highlighted code.

Introduced v16.0.0
Green800
Green300
color.text.code.gutter

Use for line numbers and other code gutter text.

Introduced v16.0.0
Neutral700
DarkNeutral700
color.text.code.keywords

Use for language keywords in syntax-highlighted code.

Introduced v16.0.0
Red800
Red300
color.text.code.numbers

Use for numeric values in syntax-highlighted code.

Introduced v16.0.0
Yellow800
Yellow300
color.text.code.operators

Use for operators and punctuation in syntax-highlighted code.

Introduced v16.0.0
Neutral1000
DarkNeutral1000
color.text.code.strings

Use for string values in syntax-highlighted code.

Introduced v16.0.0
Lime800
Lime300
color.text.code.tags

Use for tags in syntax-highlighted code.

Introduced v16.0.0
Orange800
Orange400
color.text.disabled

Use for text in a disabled state.

Introduced v0.0.15
Neutral400A
DarkNeutral400A
color.text.inverse

Use for text on bold backgrounds.

Introduced v0.6.0
Neutral0
DarkNeutral100
color.text.selected

Use for text that communicates selection, such as the active tab or a selected navigation item, or the opened state of a dropdown trigger. On bold selected backgrounds, use color.text.inverse instead. Do not use for unselected links, brand emphasis, or hover alone. Keep the selected text treatment when the element also has focus.

Introduced v0.6.0
Blue700
Blue400
color.text.brand

Use for text that reinforces our brand.

Introduced v0.6.0
Blue700
Blue400
color.text.danger

Use for critical text, such as input field error messaging.

Introduced v0.0.15
Red800
Red300
color.text.danger.bolder

Use for text on top of danger semantic labels to ensure accessibility and desired visual appearance.

Introduced v8.1.0
Red900
Red200
color.text.warning

Use for text to emphasize caution, such as in moved lozenges.

Introduced v0.0.15
Orange800
Orange300
color.text.warning.inverse

Use for text when on bold warning backgrounds.

Introduced v0.6.0
Neutral1000
DarkNeutral100
color.text.warning.bolder

Use for text on top of warning semantic labels to ensure accessibility and desired visual appearance.

Introduced v8.1.0
Orange900
Orange200
color.text.success

Use for text to communicate a favorable outcome, such as input field success messaging.

Introduced v0.0.15
Lime800
Lime300
color.text.success.bolder

Use for text on top of success semantic labels to ensure accessibility and desired visual appearance.

Introduced v8.1.0
Lime900
Lime200
color.text.discovery

Use for text to emphasize change or something new, such as in new lozenges.

Introduced v0.0.15
Purple800
Purple300
color.text.discovery.bolder

Use for text on top of discovery semantic labels to ensure accessibility and desired visual appearance.

Introduced v8.1.0
Purple900
Purple200
color.text.information

Use for informative text or to communicate something is in progress, such as in-progress lozenges.

Introduced v0.6.0
Blue800
Blue300
color.text.information.bolder

Use for text on top of information semantic labels to ensure accessibility and desired visual appearance.

Introduced v8.1.0
Blue900
Blue200
color.text.subtlest

Use for tertiary text, such as meta-data, breadcrumbs, input field placeholder and helper text.

Introduced v0.6.0
Neutral700
DarkNeutral700
color.text.subtle

Use for secondary text, such as navigation, subtle button links, input field labels, and all caps subheadings.

Introduced v0.6.0
Neutral800
DarkNeutral800
Icon
Token and description
Light value
Dark value
color.icon

Use for icon-only buttons, or icons paired with color.text

Introduced v0.6.0
Neutral1000
DarkNeutral1000
color.icon.accent.lime

Use for lime icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v1.6.0
Lime600
Lime500
color.icon.accent.red

Use for red icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Red700
Red600
color.icon.accent.orange

Use for orange icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Orange600
Orange500
color.icon.accent.yellow

Use for yellow icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Yellow600
Yellow300
color.icon.accent.green

Use for green icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Green600
Green500
color.icon.accent.teal

Use for teal icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Teal600
Teal500
color.icon.accent.blue

Use for blue icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Blue600
Blue500
color.icon.accent.purple

Use for purple icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Purple600
Purple500
color.icon.accent.magenta

Use for magenta icons on non-bold backgrounds when there is no meaning tied to the color, such as file type icons.

Introduced v0.6.0
Magenta600
Magenta500
color.icon.accent.gray

Use for icons on non-bold gray accent backgrounds, such as file type icons.

Introduced v0.10.5
Neutral600
DarkNeutral600
color.icon.disabled

Use for icons in a disabled state.

Introduced v0.6.0
Neutral400A
DarkNeutral400A
color.icon.inverse

Use for icons on bold backgrounds.

Introduced v0.6.0
Neutral0
DarkNeutral100
color.icon.selected

Use for icons that communicate selection, such as icons in selected navigation items, or the opened state of a dropdown trigger. On bold selected backgrounds, use color.icon.inverse instead. Do not use for brand emphasis or hover alone. Keep the selected icon treatment when the element also has focus.

Introduced v0.6.2
Blue700
Blue400
color.icon.brand

Use for icons that reinforce our brand.

Introduced v0.6.0
Blue700
Blue400
color.icon.danger

Use for icons communicating critical information, such as those used in error handing.

Introduced v0.6.0
Red700
Red500
color.icon.warning

Use for icons communicating caution, such as those used in warning section messages.

Introduced v0.6.0
Orange600
Orange300
color.icon.warning.inverse

Use for icons when on bold warning backgrounds.

Introduced v0.6.0
Neutral1000
DarkNeutral100
color.icon.success

Use for icons communicating a favorable outcome, such as those used in success section messaged.

Introduced v0.6.0
Lime600
Lime500
color.icon.discovery

Use for icons communicating change or something new, such as discovery section messages.

Introduced v0.6.0
Purple600
Purple500
color.icon.information

Use for icons communicating information or something in-progress, such as information section messages.

Introduced v0.6.0
Blue600
Blue500
color.icon.subtlest

Use for icons paired with color.text.subtlest

Introduced v1.54.0
Neutral700
DarkNeutral700
color.icon.subtle

Use for icons paired with color.text.subtle

Introduced v0.6.0
Neutral800
DarkNeutral800
Link
Token and description
Light value
Dark value
color.link
Blue700
Blue400
color.link.pressed
Blue800
Blue300

Use for links in a default or hovered state. Add an underline for hovered states.

Introduced v0.6.0
color.link.visited
Purple800
Purple300
color.link.visited.pressed
Purple900
Purple200

Use for visited links.

Introduced v1.23.0
Interaction
Token and description
Light value
Dark value
color.interaction.hovered

Use as a background overlay for elements in a hovered state when their background color cannot change, such as avatars.

Introduced v0.6.0
#00000029
#ffffff33
color.interaction.pressed

Use as a background overlay for elements in a pressed state when their background color cannot change, such as avatars.

Introduced v0.6.0
#00000052
#ffffff5c
Skeleton
Token and description
Light value
Dark value
color.skeleton

Use for skeleton loading states

Introduced v0.8.0
Neutral200A
DarkNeutral200A
color.skeleton.subtle

Use for the pulse or shimmer effect in skeleton loading states

Introduced v0.8.0
Neutral100A
DarkNeutral100A
Blanket
Token and description
Light value
Dark value
color.blanket

Use for the screen overlay that appears with modal dialogs

Introduced v0.0.15
Neutral500A
#10121499
color.blanket.selected

Use as a translucent blanket to communicate selection when changing the background of the selected content is not possible, such as selected Editor blocks. The content beneath remains visible. Do not use to indicate keyboard focus or hover alone.

Introduced v0.6.0
#388BFF14
#1D7AFC14
color.blanket.danger

Use as an overlay to communicate danger states when a simple background color change isn't possible, such as deletion of Editor block elements

Introduced v0.6.0
#EF5C4814
#E3493514
Chart
Token and description
Light value
Dark value
color.chart.categorical.1
Blue600
Blue500
color.chart.categorical.1.hovered
Blue700
Blue400

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.categorical.2
Lime500
Lime400
color.chart.categorical.2.hovered
Lime600
Lime300

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.categorical.3
Purple500
Purple400
color.chart.categorical.3.hovered
Purple600
Purple300

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.categorical.4
Orange500
Orange400
color.chart.categorical.4.hovered
Orange600
Orange300

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.categorical.5
Blue800
Blue800
color.chart.categorical.5.hovered
Blue900
Blue700

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.categorical.6
Purple700
Purple700
color.chart.categorical.6.hovered
Purple800
Purple600

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.categorical.7
Teal500
Teal500
color.chart.categorical.7.hovered
Teal600
Teal400

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.categorical.8
Orange700
Orange600
color.chart.categorical.8.hovered
Orange850
Orange250

For data visualisation only. Follow numbered sequence.

Introduced v0.13.3
color.chart.lime.bold
Lime600
Lime500
color.chart.lime.bold.hovered
Lime700
Lime400

For data visualisation only.

Introduced v1.8.0
color.chart.lime.bolder
Lime700
Lime400
color.chart.lime.bolder.hovered
Lime800
Lime300

For data visualisation only.

Introduced v1.8.0
color.chart.lime.boldest
Lime800
Lime300
color.chart.lime.boldest.hovered
Lime900
Lime200

For data visualisation only.

Introduced v1.8.0
color.chart.neutral
Neutral500
DarkNeutral600
color.chart.neutral.hovered
Neutral600
DarkNeutral700

A secondary color for data visualisation or to communicate 'to-do' statues.

Introduced v0.13.3
color.chart.red.bold
Red500
Red600
color.chart.red.bold.hovered
Red600
Red500

For data visualisation only.

Introduced v0.13.3
color.chart.red.bolder
Red600
Red500
color.chart.red.bolder.hovered
Red700
Red400

For data visualisation only.

Introduced v0.13.3
color.chart.red.boldest
Red800
Red300
color.chart.red.boldest.hovered
Red900
Red200

For data visualisation only.

Introduced v0.13.3
color.chart.orange.bold
Orange600
Orange500
color.chart.orange.bold.hovered
Orange700
Orange400

For data visualisation only.

Introduced v0.13.3
color.chart.orange.bolder
Orange700
Orange400
color.chart.orange.bolder.hovered
Orange800
Orange300

For data visualisation only.

Introduced v0.13.3
color.chart.orange.boldest
Orange850
Orange250
color.chart.orange.boldest.hovered
Orange900
Orange200

For data visualisation only.

Introduced v0.13.3
color.chart.yellow.bold
Yellow600
Yellow500
color.chart.yellow.bold.hovered
Yellow700
Yellow400

For data visualisation only.

Introduced v0.13.3
color.chart.yellow.bolder
Yellow700
Yellow400
color.chart.yellow.bolder.hovered
Yellow800
Yellow300

For data visualisation only.

Introduced v0.13.3
color.chart.yellow.boldest
Yellow800
Yellow300
color.chart.yellow.boldest.hovered
Yellow900
Yellow200

For data visualisation only.

Introduced v0.13.3
color.chart.green.bold
Green600
Green500
color.chart.green.bold.hovered
Green700
Green400

For data visualisation only.

Introduced v0.13.3
color.chart.green.bolder
Green700
Green400
color.chart.green.bolder.hovered
Green800
Green300

For data visualisation only.

Introduced v0.13.3
color.chart.green.boldest
Green800
Green300
color.chart.green.boldest.hovered
Green900
Green200

For data visualisation only.

Introduced v0.13.3
color.chart.teal.bold
Teal600
Teal500
color.chart.teal.bold.hovered
Teal700
Teal400

For data visualisation only.

Introduced v0.13.3
color.chart.teal.bolder
Teal700
Teal400
color.chart.teal.bolder.hovered
Teal800
Teal300

For data visualisation only.

Introduced v0.13.3
color.chart.teal.boldest
Teal800
Teal300
color.chart.teal.boldest.hovered
Teal900
Teal200

For data visualisation only.

Introduced v0.13.3
color.chart.blue.bold
Blue500
Blue600
color.chart.blue.bold.hovered
Blue600
Blue500

For data visualisation only.

Introduced v0.13.3
color.chart.blue.bolder
Blue600
Blue500
color.chart.blue.bolder.hovered
Blue700
Blue400

For data visualisation only.

Introduced v0.13.3
color.chart.blue.boldest
Blue800
Blue300
color.chart.blue.boldest.hovered
Blue900
Blue200

For data visualisation only.

Introduced v0.13.3
color.chart.purple.bold
Purple500
Purple600
color.chart.purple.bold.hovered
Purple600
Purple500

For data visualisation only.

Introduced v0.13.3
color.chart.purple.bolder
Purple600
Purple500
color.chart.purple.bolder.hovered
Purple700
Purple400

For data visualisation only.

Introduced v0.13.3
color.chart.purple.boldest
Purple800
Purple300
color.chart.purple.boldest.hovered
Purple900
Purple200

For data visualisation only.

Introduced v0.13.3
color.chart.magenta.bold
Magenta500
Magenta600
color.chart.magenta.bold.hovered
Magenta600
Magenta500

For data visualisation only.

Introduced v0.13.3
color.chart.magenta.bolder
Magenta600
Magenta500
color.chart.magenta.bolder.hovered
Magenta700
Magenta400

For data visualisation only.

Introduced v0.13.3
color.chart.magenta.boldest
Magenta800
Magenta300
color.chart.magenta.boldest.hovered
Magenta900
Magenta200

For data visualisation only.

Introduced v0.13.3
color.chart.gray.bold
Neutral500
DarkNeutral600
color.chart.gray.bold.hovered
Neutral600
DarkNeutral700

For data visualisation only.

Introduced v0.13.3
color.chart.gray.bolder
Neutral600
DarkNeutral700
color.chart.gray.bolder.hovered
Neutral700
DarkNeutral800

For data visualisation only.

Introduced v0.13.3
color.chart.gray.boldest
Neutral800
DarkNeutral800
color.chart.gray.boldest.hovered
Neutral900
DarkNeutral900

For data visualisation only.

Introduced v0.13.3
color.chart.brand
Blue600
Blue500
color.chart.brand.hovered
Blue700
Blue400

Our primary color for data visualisation. Use when only one color is required.

Introduced v0.13.3
color.chart.danger
Red600
Red600
color.chart.danger.hovered
Red700
Red500

For data visualisation communicating negative information, such as 'off track'.

Introduced v0.13.3
color.chart.danger.bold
Red850
Red250
color.chart.danger.bold.hovered
Red900
Red300

A stronger emphasis option of color.chart.danger.

Introduced v0.13.3
color.chart.warning
Orange500
Orange500
color.chart.warning.hovered
Orange600
Orange400

For data visualisation communicating caution, such as 'at risk' statuses.

Introduced v0.13.3
color.chart.warning.bold
Orange700
Orange300
color.chart.warning.bold.hovered
Orange800
Orange200

A stronger emphasis option of color.chart.warning.

Introduced v0.13.3
color.chart.success
Lime500
Lime500
color.chart.success.hovered
Lime600
Lime400

For data visualisation communicating positive information, such as 'on track'.

Introduced v0.13.3
color.chart.success.bold
Lime700
Lime300
color.chart.success.bold.hovered
Lime800
Lime200

A stronger emphasis option of color.chart.success.

Introduced v0.13.3
color.chart.discovery
Purple500
Purple500
color.chart.discovery.hovered
Purple600
Purple400

For data visualisation communicating 'new' statuses.

Introduced v0.13.3
color.chart.discovery.bold
Purple800
Purple300
color.chart.discovery.bold.hovered
Purple700
Purple200

A stronger emphasis option of color.chart.discovery.

Introduced v0.13.3
color.chart.information
Blue600
Blue500
color.chart.information.hovered
Blue700
Blue400

For data visualisation communicating low priority or in-progress statuses.

Introduced v0.13.3
color.chart.information.bold
Blue800
Blue300
color.chart.information.bold.hovered
Blue900
Blue200

A stronger emphasis option of color.chart.information.

Introduced v0.13.3
Rovo
Token and description
Light value
Dark value
color.rovo.background.brand.bold
Neutral1200
DarkNeutral1200
color.rovo.background.brand.bold.hovered
Neutral1100
DarkNeutral1100
color.rovo.background.brand.bold.pressed
Neutral1000
DarkNeutral1000

Background color for Rovo brand emphasis.

Introduced v8.2.0
color.rovo.border.lime

Use for Rovo lime borders.

Introduced v13.1.1
Lime600
Lime500
color.rovo.border.saffron

Use for Rovo saffron borders.

Introduced v13.1.1
Orange400
Orange400
color.rovo.border.blue

Use for Rovo blue borders.

Introduced v13.1.1
Blue700
Blue600
color.rovo.border.purple

Use for Rovo purple borders.

Introduced v13.1.1
Purple600
Purple500
color.rovo.icon.lime

Use for Rovo lime icons.

Introduced v13.1.1
Lime600
Lime500
color.rovo.icon.saffron

Use for Rovo saffron icons.

Introduced v13.1.1
Orange400
Orange400
color.rovo.icon.blue

Use for Rovo blue icons.

Introduced v13.1.1
Blue700
Blue600
color.rovo.icon.purple

Use for Rovo purple icons.

Introduced v13.1.1
Purple600
Purple500
Elevation
Surface
Token and description
Light value
Dark value
elevation.surface
Neutral0
DarkNeutral100
elevation.surface.hovered
Neutral200
DarkNeutral200
elevation.surface.pressed
Neutral300
DarkNeutral250

Use as the primary background for the UI.

Introduced v0.6.0
elevation.surface.container
Neutral100A
DarkNeutral100A
elevation.surface.container.hovered
Neutral200A
DarkNeutral200A
elevation.surface.container.pressed
Neutral300A
DarkNeutral250A

Use as a neutral container surface background.

Introduced v13.3.0
elevation.surface.overlay
Neutral0
DarkNeutral250
elevation.surface.overlay.hovered
Neutral200
DarkNeutral300
elevation.surface.overlay.pressed
Neutral300
DarkNeutral350

Use for the background of elements that sit on top of they UI, such as modals, dialogs, dropdown menus, floating toolbars, and floating single-action buttons. Also use for the background of raised cards in a dragged state. Combine with elevation.shadow.overlay.

Introduced v0.6.0
elevation.surface.raised
Neutral0
DarkNeutral200
elevation.surface.raised.hovered
Neutral200
DarkNeutral250
elevation.surface.raised.pressed
Neutral300
DarkNeutral300

Use for the background of cards that can be moved, such as Jira cards on a Kanban board. Combine with elevation.shadow.raised.

Introduced v0.6.0
elevation.surface.sunken

A secondary background for the UI commonly used for grouping items, such as Jira cards in columns.

Introduced v0.6.0
Neutral100
DarkNeutral0
Rovo
Token and description
Light value
Dark value
elevation.rovo.surface.overlay
Neutral100
DarkNeutral200
elevation.rovo.surface.overlay.hovered
Neutral200
DarkNeutral250
elevation.rovo.surface.overlay.pressed
Neutral300
DarkNeutral300

Use for Rovo overlay surface backgrounds.

Introduced v13.3.0
Shadow
Token and description
Light value
Dark value
elevation.shadow.overflow

Use to create a shadow when content scrolls under other content.

Introduced v0.6.0
0px 0px 8px rgba(30, 31, 33, 0.16)
0px 0px 1px rgba(30, 31, 33, 0.12)
0px 0px 12px rgba(1, 4, 4, 0.56)
0px 0px 1px rgba(1, 4, 4, 0.5)
elevation.shadow.overflow.perimeter

Use only when elevation.shadow.overflow is not technically feasible to implement. Pair with elevation.shadow.overflow.spread to replicate the overflow shadow.

Introduced v0.10.32
#1E1F211f
#01040480
elevation.shadow.overflow.spread

Use only when elevation.shadow.overflow is not technically feasible to implement. Pair with elevation.shadow.overflow.perimeter to replicate the overflow shadow.

Introduced v0.10.32
#1E1F2129
#0104048f
elevation.shadow.overlay

Use for the box shadow of elements that sit on top of the UI, such as modals, dropdown menus, flags, and inline dialogs. Combine with elevation.surface.overlay Also use for the box shadow of raised cards in a dragged state.

Introduced v0.6.0
0px 8px 12px rgba(30, 31, 33, 0.15)
0px 0px 1px rgba(30, 31, 33, 0.31)
0px 0px 0px rgba(189, 189, 189, 0.12)
0px 8px 12px rgba(1, 4, 4, 0.36)
0px 0px 1px rgba(1, 4, 4, 0.5)
elevation.shadow.raised

Use for the box shadow of raised card elements, such as Jira cards on a Kanban board. Combine with elevation.surface.raised

Introduced v0.6.0
0px 1px 1px rgba(30, 31, 33, 0.25)
0px 0px 1px rgba(30, 31, 33, 0.31)
0px 0px 0px rgba(0, 0, 0, 0)
0px 1px 1px rgba(1, 4, 4, 0.5)
0px 0px 1px rgba(1, 4, 4, 0.5)
Font
Heading
Token and description
Preview
font.heading.xxlarge

For overlapping brand with app promotions, such as marketplace content. Migrate instances of H900 to Heading XXL.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Heading XXL

font.heading.xlarge

For overlapping brand with app promotions, such as marketplace content. Migrate instances of H800 to Heading XL.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Heading XL

font.heading.large

App page titles, such as forms. Migrate instances of H700 to Heading L.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Heading L

font.heading.medium

Headers in large components, such as modal dialogs. Migrate instances of H600 to Heading M.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Heading M

font.heading.small

For headers in small components where space is limited. Migrate instances of H500 to Heading S.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Heading S

font.heading.xsmall

For headers in small components where space is limited. Migrate instances of H400 to Heading XS.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Heading XS

font.heading.xxsmall

For headers in fine print or tight spaces. Use sparingly. Migrate instances of H100, H200 and H300 to Heading XXS.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Heading XXS

Body
Token and description
Preview
font.body.large

For long-form text, such as in blogs.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Body L

font.body

Use in short descriptions or labels. The default size for text in components. Migrate instances of Paragraph Default and UI Text to Body M.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Body

font.body.small

Use in secondary level content such as fine print or semantic messaging. Use sparingly. Migrate instances of Small text to Body S.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Body S

Metric
Token and description
Preview
font.metric.large

Use to emphasize a number within a large donut.

Token is applied using CSS font, not font-size.
Introduced v5.0.1

Metric L

font.metric.medium

Use to emphasize a number within a medium donut.

Token is applied using CSS font, not font-size.
Introduced v5.0.1

Metric M

font.metric.small

Use to emphasize a number and words in single-value tiles, or small donuts.

Token is applied using CSS font, not font-size.
Introduced v5.0.1

Metric S

Code
Token and description
Preview
font.code

For representing code only, either inline or in code blocks.

Token is applied using CSS font, not font-size.
Introduced v1.14.0

Code

Weight
Token and description
Preview
font.weight.regular

Default font weight for body text styles.

Introduced v0.10.33

Regular

font.weight.medium

For all text that may appear beside iconography, such as in a button.

Introduced v0.10.33

Medium

font.weight.semibold

Use with caution as fallback fonts do not support this font weight and will default to bold weight.

Introduced v0.10.33

Semibold

font.weight.bold

Use sparingly for emphasising text, such as in a lozenge.

Introduced v0.10.33

Bold

Family
Token and description
Preview
font.family.heading

For our default UI heading text.

Introduced v1.14.0

Heading

font.family.body

For our default UI body text.

Introduced v1.14.0

Body

font.family.code

For representing code only.

Introduced v1.14.0

Code

font.family.brand.heading

For our brand heading text. Uses Charlie Display.

Introduced v1.14.0

Heading

font.family.brand.body

For our brand body text. Uses Charlie Text.

Introduced v1.14.0

Body

Motion
Token and description
Value
motion.avatar.enter

Use for avatar group enter transitions.

Introduced v11.2.0
ScaleIn80to100
FadeIn0to100
150ms
EasePracticalOut
motion.avatar.exit

Use for avatar group exit transitions.

Introduced v11.2.0
ScaleOut100to80
FadeOut100to0
100ms
EasePracticalIn
motion.avatar.hovered

Use for hover state on avatar elements.

Introduced v11.2.0
transform
250ms
EaseSpring
motion.blanket.enter

Use for blanket enter transitions.

Introduced v11.5.0
FadeIn0to100
250ms
EaseBoldInOut
motion.blanket.exit

Use for blanket exit transitions.

Introduced v11.5.0
FadeOut100to0
200ms
EasePracticalIn
motion.button.hovered

Use for button hover state transitions.

Introduced v15.1.0
background-color
border-color
150ms
EasePracticalOut
motion.button.pressed

Use for button pressed state transitions.

Introduced v15.1.0
background-color
border-color
150ms
EasePracticalOut
motion.duration.instant

Use for instant feedback with no perceptible delay, such as list item hover, selected and focus states.

Introduced v11.5.0
0ms
motion.duration.long

Use for medium entrance transitions, such as modal enter and flag enter.

Introduced v11.5.0
250ms
motion.duration.medium

Use for medium exit transitions, such as modal exit and flag exit.

Introduced v11.5.0
200ms
motion.duration.short

Use for interactive state emphasis and small entrances, such as button hover and pressed states, popup enter, and avatar appear.

Introduced v11.5.0
150ms
motion.duration.xlong

Use for large transitions, such as panel enter/exit, page transitions, and full-screen overlays.

Introduced v11.5.0
400ms
motion.duration.xshort

Use for subtle pressed states and quick exits, such as component press feedback, popup dismiss, and avatar transitions.

Introduced v11.5.0
100ms
motion.duration.xxlong

Use for large transitions, such as onboarding steps and full-screen overlays.

Introduced v11.5.0
600ms
motion.duration.xxshort

Use for instant feedback, such as list item hover, selected and focus states.

Introduced v11.5.0
50ms
motion.easing.in.practical

Starts slowly and accelerates away. Best for exit transitions where elements leaving the screen should feel like they are getting out of the way.

Introduced v11.5.0
cubic-bezier(0.6, 0, 0.8, 0.6)
motion.easing.inout.bold

The bold in-out curve pairs naturally with scale and repositioning of elements. It controls both the start and end of the motion.

Introduced v11.5.0
cubic-bezier(0.4, 0, 0, 1)
motion.easing.out.expo

Use for floating controls following a panel entrance, with fast acceleration and a soft landing.

Introduced v20.12.0
cubic-bezier(0.16, 1, 0.3, 1)
motion.easing.out.practical

A practical, everyday enter curve. Less dramatic than the bold variant, good for subtle transitions like content swaps, tab changes, and list reordering.

Introduced v11.5.0
cubic-bezier(0.4, 1, 0.6, 1)
motion.easing.out.quart

Use for floating controls following a panel exit, moving immediately and easing to rest.

Introduced v20.12.0
cubic-bezier(0.25, 1, 0.5, 1)
motion.easing.out.bold

Elements arrive quickly and decelerate to a stop. The fast start grabs attention and the gentle landing feels controlled.

Introduced v11.5.0
cubic-bezier(0, 0.4, 0, 1)
motion.flag.enter

Use for flag enter transitions.

Introduced v11.2.0
SlideIn50PercentLeft
FadeIn0to100
250ms
EaseBoldOut
motion.flag.exit

Use for flag exit transitions.

Introduced v11.2.0
SlideOut15PercentLeft
FadeOut100to0
200ms
EasePracticalIn
motion.flag.reposition

Use for repositioning flag elements.

Introduced v11.2.0
transform
250ms
EaseBoldInOut
motion.floating.controls.follow.panel.enter

Use as a CSS transform transition for floating controls that follow an entering panel. Translate horizontally by the panel width when opening begins, reversing direction for RTL. Keeps movement independent of page layout. Does not include vertical movement or visibility changes.

Introduced v20.12.0
transform
200ms
EaseExpoOut
motion.floating.controls.follow.panel.exit

Use as a CSS transform transition for floating controls that follow an exiting panel. Restore the horizontal translation when closing begins. Does not include vertical movement or visibility changes. Disable the transition during manual panel resizing.

Introduced v20.12.0
transform
200ms
EaseQuartOut
motion.form.message.enter

Use when a form message enters.

Introduced v20.1.0
SlideInBottom2px
FadeIn0to100
150ms
EasePracticalOut
motion.form.message.exit

Use when a form message exits.

Introduced v20.1.0
SlideOutBottom2px
FadeOut100to0
100ms
EasePracticalIn
motion.input

Use for input hover, focus, and error state transitions.

Introduced v19.0.0
background-color
border-color
box-shadow
150ms
EasePracticalOut
motion.input.selection

Use for checkbox and radio surface, border and indicator state cross-fades.

Introduced v20.2.0
background-color
border-color
color
fill
stroke
opacity
150ms
EasePracticalOut
motion.input.toggle

Use for toggle track colour, handle slide and icon transitions.

Introduced v20.5.0
background-color
color
transform
opacity
150ms
EasePracticalOut
motion.keyframe.fade.in

Use for fade-in transitions where an element goes from fully transparent to fully opaque.

Introduced v11.5.0
FadeIn0to100
motion.keyframe.fade.out

Use for fade-out transitions where an element goes from fully opaque to fully transparent.

Introduced v11.5.0
FadeOut100to0
motion.keyframe.grid.column.in

Use to expand an inline grid column from 80% to full size on enter.

Introduced v16.5.0
GridColumnIn80to100
motion.keyframe.grid.column.out

Use to collapse an inline grid column from full size to zero on exit.

Introduced v16.5.0
GridColumnOut100to0
motion.keyframe.scale.in.medium

Use for medium scale-in transitions where an element grows from 80% to full size on enter.

Introduced v11.5.0
ScaleIn80to100
motion.keyframe.scale.in.small

Use for small scale-in transitions where an element grows from 95% to full size on enter.

Introduced v11.5.0
ScaleIn95to100
motion.keyframe.scale.out.medium

Use for medium scale-out transitions where an element shrinks from full size to 80% on exit.

Introduced v11.5.0
ScaleOut100to80
motion.keyframe.scale.out.small

Use for small scale-out transitions where an element shrinks from full size to 95% on exit.

Introduced v11.5.0
ScaleOut100to95
motion.keyframe.slide.in.bottom.short

Use for short slide-in transitions where an element enters from below its final position by 8px.

Introduced v11.5.0
SlideInBottom8px
motion.keyframe.slide.in.left.half

Use for slide-in transitions where an element enters from the left of its final position by 50%.

Introduced v11.5.0
SlideIn50PercentLeft
motion.keyframe.slide.in.left.short

Use for short slide-in transitions where an element enters from the left of its final position by 8px.

Introduced v11.5.0
SlideInLeft8px
motion.keyframe.slide.in.right.short

Use for short slide-in transitions where an element enters from the right of its final position by 8px.

Introduced v11.5.0
SlideInRight8px
motion.keyframe.slide.in.top.short

Use for short slide-in transitions where an element enters from above its final position by 8px.

Introduced v11.5.0
SlideInTop8px
motion.keyframe.slide.out.bottom.short

Use for short slide-out transitions where an element exits downward by 8px from its starting position.

Introduced v11.5.0
SlideOutBottom4px
motion.keyframe.slide.out.left.half

Use for slide-out transitions where an element exits to the left of its starting position by 15%.

Introduced v11.5.0
SlideOut15PercentLeft
motion.keyframe.slide.out.left.short

Use for short slide-out transitions where an element exits to the left by 8px from its starting position.

Introduced v11.5.0
SlideOutLeft4px
motion.keyframe.slide.out.right.short

Use for short slide-out transitions where an element exits to the right by 8px from its starting position.

Introduced v11.5.0
SlideOutRight4px
motion.keyframe.slide.out.top.short

Use for short slide-out transitions where an element exits upward by 8px from its starting position.

Introduced v11.5.0
SlideOutTop4px
motion.label.enter

Use for label enter transitions (e.g. tag component).

Introduced v16.5.0
GridColumnIn80to100
FadeIn0to100
150ms
EasePracticalOut
motion.label.exit

Use for label exit transitions (e.g. tag component).

Introduced v16.5.0
GridColumnOut100to0
FadeOut100to0
100ms
EasePracticalIn
motion.listitem.hovered

Use for list item hover state transitions.

Introduced v15.4.0
background-color
border-color
color
text-decoration-color
50ms
EasePracticalOut
motion.listitem.pressed

Use for list item pressed state transitions.

Introduced v15.4.0
background-color
border-color
color
text-decoration-color
100ms
EasePracticalOut
motion.listitem.selected

Use for list item selected state transitions.

Introduced v15.4.0
background-color
border-color
color
text-decoration-color
100ms
EasePracticalOut
motion.modal.enter

Use for modal enter transitions.

Introduced v11.2.0
ScaleIn95to100
250ms
EaseBoldInOut
motion.modal.exit

Use for modal exit transitions.

Introduced v11.2.0
ScaleOut100to95
200ms
EasePracticalIn
motion.panel.content.enter

Use to fade in replacement content within an open panel, without an opening delay. For content appearing when the panel opens, use motion.panel.content.open.

Introduced v16.6.0
FadeIn0to100
150ms
EasePracticalOut
motion.panel.content.exit

Use to fade out panel content before it is replaced or as the panel closes. This animates the content; use motion.panel.exit to animate the panel surface.

Introduced v16.6.0
FadeOut100to0
50ms
EasePracticalIn
motion.panel.content.open

Use to fade in content when a panel opens. Includes a delay to coordinate with the panel entrance animation. For replacement content in an open panel, use motion.panel.content.enter.

Introduced v20.12.0
FadeIn0to100
150ms
EaseExpoOut
motion.panel.enter

Use for panel enter transitions.

Introduced v15.5.0
SlideIn100PercentRight
200ms
EaseExpoOut
motion.panel.enter.left

Use for panel enter from the left.

Introduced v16.6.0
SlideIn100PercentLeft
200ms
EaseExpoOut
motion.panel.enter.right

Use for panel enter from the right.

Introduced v16.6.0
SlideIn100PercentRight
200ms
EaseExpoOut
motion.panel.exit

Use for panel exit transitions.

Introduced v15.5.0
SlideOut100PercentRight
200ms
EaseQuartOut
motion.panel.exit.left

Use for panel exit towards the left.

Introduced v16.6.0
SlideOut100PercentLeft
200ms
EaseQuartOut
motion.panel.exit.right

Use for panel exit towards the right.

Introduced v16.6.0
SlideOut100PercentRight
200ms
EaseQuartOut
motion.popup.enter.bottom

Use for popup enter from the bottom.

Introduced v11.2.0
SlideInBottom8px
FadeIn0to100
150ms
EasePracticalOut
motion.popup.enter.left

Use for popup enter from the left.

Introduced v11.2.0
SlideInLeft8px
FadeIn0to100
150ms
EasePracticalOut
motion.popup.enter.right

Use for popup enter from the right.

Introduced v11.2.0
SlideInRight8px
FadeIn0to100
150ms
EasePracticalOut
motion.popup.enter.top

Use for popup enter from the top: popup, tooltip, dropdown, inline message, inline dialog.

Introduced v11.2.0
SlideInTop8px
FadeIn0to100
150ms
EasePracticalOut
motion.popup.exit.bottom

Use for popup exit toward the bottom.

Introduced v11.2.0
SlideOutBottom4px
FadeOut100to0
100ms
EasePracticalIn
motion.popup.exit.left

Use for popup exit toward the left.

Introduced v11.2.0
SlideOutLeft4px
FadeOut100to0
100ms
EasePracticalIn
motion.popup.exit.right

Use for popup exit toward the right.

Introduced v11.2.0
SlideOutRight4px
FadeOut100to0
100ms
EasePracticalIn
motion.popup.exit.top

Use for popup exit toward the top.

Introduced v11.2.0
SlideOutTop4px
FadeOut100to0
100ms
EasePracticalIn
motion.sidenav.enter.left

Use for side nav enter from the left.

Introduced v16.4.0
SlideIn100PercentLeft
200ms
EaseExpoOut
motion.sidenav.enter.right

Use for side nav enter from the right.

Introduced v16.4.0
SlideIn100PercentRight
200ms
EaseExpoOut
motion.sidenav.exit.left

Use for side nav exit towards the left.

Introduced v16.4.0
SlideOut100PercentLeft
200ms
EaseQuartOut
motion.sidenav.exit.right

Use for side nav exit towards the right.

Introduced v16.4.0
SlideOut100PercentRight
200ms
EaseQuartOut
motion.spotlight.enter

Use for spotlight enter transitions.

Introduced v11.2.0
ScaleIn95to100
FadeIn0to100
250ms
EaseBoldInOut
motion.spotlight.exit

Use for spotlight exit transitions.

Introduced v11.2.0
ScaleOut100to95
FadeOut100to0
200ms
EasePracticalIn
motion.tab

Use for tab text color and neutral indicator opacity transitions.

Introduced v18.3.0
color
opacity
150ms
EasePracticalOut
motion.tab.indicator.enter.left

Use for tab indicators entering from the left.

Introduced v18.3.0
SlideInRight8px
FadeIn0to100
150ms
EaseBoldOut
motion.tab.indicator.enter.right

Use for tab indicators entering from the right.

Introduced v18.3.0
SlideInLeft8px
FadeIn0to100
150ms
EaseBoldOut
motion.tab.indicator.exit.left

Use for tab indicators exiting toward the left.

Introduced v18.3.0
SlideOutLeft8px
FadeOut100to0
100ms
EasePracticalIn
motion.tab.indicator.exit.right

Use for tab indicators exiting toward the right.

Introduced v18.3.0
SlideOutRight8px
FadeOut100to0
100ms
EasePracticalIn
Opacity
Token and description
Light value
Dark value
opacity.disabled

Apply to images when in a disabled state.

Introduced v0.10.13
Opacity40
Opacity40
opacity.loading

Apply to content that sits under a loading spinner.

Introduced v0.10.13
Opacity20
Opacity20
Radius
Token and description
Value
radius.xsmall

Use for small detail elements: badges, checkboxes, avatar labels, keyboard shortcuts.

Introduced v6.1.0
2px
radius.small

Use for supporting elements: labels, lozenges, timestamps, tags, dates, tooltip containers, imagery inside a table, compact buttons.

Introduced v6.1.0
4px
radius.medium

Use for interactive elements: buttons, inputs, text areas, selects, navigation items, smart links.

Introduced v6.1.0
6px
radius.large

Use for containment elements: cards, in-page containers, floating UI, dropdown menus.

Introduced v6.1.0
8px
radius.xlarge

Use for large page elements: full-page containers, large containers, modals, Kanban columns, tables.

Introduced v6.1.0
12px
radius.xxlarge

Use for video player containers.

Introduced v8.1.0
16px
radius.full

Use for circular elements (user/people related): avatars, names, user-related UI, emoji reactions.

Introduced v6.1.0
9999px
radius.tile

Use this specific radius token exclusively for the tile component system.

Introduced v6.2.0
25%
Space
Token
Value
space.0

Equates to `0`. Use for resetting default spacing styles.

Introduced v0.12.0
0px
space.025

Use for small and compact pieces of UI.

Introduced v0.12.0
2px
space.050

Use for small and compact pieces of UI.

Introduced v0.12.0
4px
space.075

Use for small and compact pieces of UI.

Introduced v0.12.0
6px
space.100

Use for small and compact pieces of UI.

Introduced v0.12.0
8px
space.150

Use for larger and less dense pieces of UI.

Introduced v0.12.0
12px
space.200

Use for larger and less dense pieces of UI.

Introduced v0.12.0
16px
space.250

Use for larger and less dense pieces of UI.

Introduced v0.12.0
20px
space.300

Use for larger and less dense pieces of UI.

Introduced v0.12.0
24px
space.400

Use for the largest pieces of UI and for layout elements.

Introduced v0.12.0
32px
space.500

Use for the largest pieces of UI and for layout elements.

Introduced v0.12.0
40px
space.600

Use for the largest pieces of UI and for layout elements.

Introduced v0.12.0
48px
space.800

Use for the largest pieces of UI and for layout elements.

Introduced v0.12.0
64px
space.1000

Use for the largest pieces of UI and for layout elements.

Introduced v0.12.0
80px
space.negative.025

Use to negate parent whitespace or overlap small pieces of UI.

Introduced v1.21.0
-2px
space.negative.050

Use to negate parent whitespace or overlap small pieces of UI.

Introduced v1.21.0
-4px
space.negative.075

Use to negate parent whitespace or overlap small pieces of UI.

Introduced v1.21.0
-6px
space.negative.100

Use to negate parent whitespace or overlap small pieces of UI.

Introduced v1.21.0
-8px
space.negative.150

Use to negate parent whitespace or overlap larger pieces of UI.

Introduced v1.21.0
-12px
space.negative.200

Use to negate parent whitespace or overlap larger pieces of UI.

Introduced v1.21.0
-16px
space.negative.250

Use to negate parent whitespace or overlap larger pieces of UI.

Introduced v1.21.0
-20px
space.negative.300

Use to negate parent whitespace or overlap larger pieces of UI.

Introduced v1.21.0
-24px
space.negative.400

Use to negate parent whitespace or overlap the largest pieces of UI.

Introduced v1.21.0
-32px
Utility
Token and description
Light value
Dark value
utility.UNSAFE.transparent

Transparent token used for backwards compatibility between new and old theming solutions

Introduced v0.1.1
transparent
transparent
utility.elevation.surface.current

A dynamic token that represents the current surface color set by a parent element. It defaults to the 'elevation.surface' token value.

Introduced v1.14.0
Neutral0
DarkNeutral100
Contents
All tokens
Border
Width
Color
Background
Border
Text
Icon
Link
Interaction
Skeleton
Blanket
Chart
Rovo
Elevation
Surface
Rovo
Shadow
Font
Heading
Body
Metric
Code
Weight
Family
Motion
Opacity
Radius
Space
Utility
Was this page helpful?
Yes
No
We use this feedback to improve our documentation.
Design system
Get started
Foundations
Components
Rovo UI
Tools
Release phases
Contact us
News
Featured
Design blogs
Leadership talks
Team stories
Other libraries
Atlaskit﻿
, (opens new window)
Forge UI Kit﻿
, (opens new window)
Brand kit﻿
, (opens new window)
Careers
Life at Atlassian﻿
, (opens new window)
Design and content roles﻿
, (opens new window)
Developer roles﻿
, (opens new window)
Product roles﻿
, (opens new window)
© 2026 Atlassian
Trademark﻿
, (opens new window)
Privacy﻿
, (opens new window)
License
