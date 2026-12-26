# Source

https://atlassian.design/components/primitives/overview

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
Primitives
Primitives are components that create layouts, add styling, make up other components.
Beta

New and ready to use. We'll provide comms and support for any major changes.

About
Code
Changelog
Installation
Package installation information
Install	yarn add @atlaskit/primitives
Source	Bitbucket.org﻿
, (opens new window)
npm	@atlaskit/primitives﻿
, (opens new window)
Bundle	unpkg.com﻿
, (opens new window)

Primitives are a new type of component for layouts, styling, and the placement of elements. They act as building blocks to compose different parts of the user experience, from the smallest design decisions (for example, the spacing around an icon) to larger layout decisions (for example, how a page is structured).

Primitives are powered by design tokens and make it easier to apply design decisions. This reduces cognitive overhead, improves productivity and prevents accidents or mistakes.

Available primitives

Primitives are used together to compose complex designs not otherwise implemented directly in the Design System. Currently, three layout primitive components are available:

in a container (see box)
horizontally (see inline)
vertically (see stack)

Additional layouts not well-expressed by these core primitives can also be composed using:

CSS Flexbox (see flex)
CSS Grid (see grid)
Bleed (see bleed)

Interactive primitives can be used to build:

buttons (see pressable)
links (see anchor)
Installation

To install primitive components, add @atlaskit/primitives as a dependency on your project:

$ yarn add @atlaskit/primitives
Using primitives

Start with the elements your design needs, including semantic elements such as lists and sections. Use a layout primitive on an existing container when its API fits that container's job. For example, <Stack as="ul"> gives a list vertical spacing on the list element itself.

The board below illustrates layout groups. Use Box where a group needs its own container for spacing or a surface. Style a native element directly when that provides the same layout with fewer elements or follows your product's guidance.

Use Inline for horizontal groups and Stack for vertical groups. Add a container when the group needs its own layout, such as aligning controls within a row.

The ESLint rule use-primitives offers suggestions for possible primitives to apply in a layout.

 
Related
Box
Inline
Stack
Grid
Bleed
Flex
Pressable
Anchor
cssMap
Contents
Installation
Available primitives
Using primitives
Related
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
