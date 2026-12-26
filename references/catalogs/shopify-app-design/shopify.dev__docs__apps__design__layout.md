---
title: Layout
description: >-
  Layout design is the process of arranging visual elements such as text,
  images, and shapes on a page.
source_url:
  html: 'https://shopify.dev/docs/apps/design/layout'
  md: 'https://shopify.dev/docs/apps/design/layout.md'
---

# Layout

Layout design is the process of arranging visual elements such as text, images, and shapes on a page.

Apps have a variety of available layouts. These layouts adapt the app body content to every screen size and device type. Selecting the proper layout for the task at hand will benefit your app's merchant experience.

## Responsive grid layout

The [page](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/page) web component provides built-in responsiveness for its `aside` slot. The `aside` slot only displays when the page's `inlineSize` is `base`, which is the default. The [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) web component allows more bespoke responsive handling. Take these into consideration when you build your app.

![A responsive app on a desktop and mobile device.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/responsive-layout-grid-mobile-CRjN2xj0.png)

Design your app to be responsive and adapt to different screen sizes and devices. This ensures a consistent user experience across various platforms.

***

## Layout options

The [page](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/page) web component offers various layouts to match the complexity of your app.

![Various layouts, including single and two-column.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/layout-options-intro-Cw1gF3Jg.png)

### Single-column layout

The single-column layout enables merchants to scan content from top-to-bottom and focus on a single, obvious task.

Most often, an app's homepage uses the single-column layout in a page with the default `inlineSize` of `base`. If your app feels more like a dashboard, then you can set `inlineSize` to `large` and arrange content in two or three equal columns with the [grid](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/grid) web component.

![A large-width page with a single column layout that displays a list of products. The width captures each column of product information.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/resource-index-single-column-layout-ADG-V7VUK30u.png)

For [resource index pages](https://shopify.dev/docs/api/app-home/patterns/templates/resource-index), set the page's `inlineSize` to `large`. This is helpful when merchants are dealing with lists of data that have many columns.

### Two-column layout

Two-column layouts allow merchants to view more content at once. This is helpful for visual editors or content-dense pages.

![A content editor with a two column layout for editing multiple and related content types.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/visual-editor-two-columns-layout-ADG-CeqavVzP.png)

For visual editors, use a two-column layout. This allows merchants to preview the outcome of their edits in real-time.

### Settings layout

The settings layout lets merchants quickly scan and find groups of settings that are related to each other.

![A settings layout with a thinner column on the left with a title and description, and a wider column on the right with form elements.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/interstitial-settings-annotated-layout-ADG-iA3ZfOiw.png)

For settings pages, use the [settings pattern](https://shopify.dev/docs/api/app-home/patterns/templates/settings) to provide merchants with clear context about your app's configuration options.

***

## Spacing

Spacing helps your app maintain a pleasant experience by keeping interface components well-positioned with consistent visual rhythm. To simplify spacing, use the [stack](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/stack) web component.

![Components on a 4px spacing grid.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/spacing-4px-DvzrQQxV.png)

The Shopify admin is built on a 4px spacing grid. Following this grid helps your app match the admin's spacing and feel native. You can use the [page](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/page) and [stack](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/stack) web components to achieve this.

***

## Information density

The density of elements in a layout can greatly impact your app's readability and usability.

Make your app efficient and easy to use by providing the right density at the right moment, for the right task.

![Low density and high density patterns.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/information-density-spacing-BlT4uxSv.png)

Use looser spacing for low-density layouts. Use tighter spacing for high-density layouts.

![Various layouts with alternating amounts of information density on the same page.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/information-density-changing-midpage-CyFP4loM.png)

Avoid changing information density within a single page, otherwise your app can feel disjointed.

***

## Containers

Most of an app's content exists in containers. Containers compartmentalize content and create a natural hierarchy between parts of an interface.

![A paragraph of text placed directly on the gray background of an app, outside of a container.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/containers-paragraphs-of-text-nay72xnV.png)

Avoid placing paragraphs of text directly on the background. This reduces legibility and makes scanning the page difficult for merchants.

### Using sections

Sections structure your app's content so that merchants can scan information easily. Sections act as containers and can be static or interactive.

The [section](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/section) web component provides an easy way to segment content, while still respecting Shopify's App Design Guidelines.

Give each section its title with the section's `heading` property, instead of a separate [heading](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/heading) placed above the section. The `heading` property sets the heading level from the section's nesting depth, and in the Shopify admin, it displays a top-level section's title above its card.

![A page with various containers that are visually consistent with each other.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/cards-majority-ADG-C6ddmyPc.png)

The majority of your app's content should live in a container, such as a card. This creates visual structure and rhythm that helps merchants find information quickly.

![A card with two CTAs. The primary CTA is a button that's labeled 'Upload image' and the secondary one is a link that reads 'Browse templates'.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/cards-interactive-cta-3lBKPLeV.png)

Cards that offer interactivity, such as calls to action (CTAs) and buttons, should have at most one primary styled action.

### Using tables

Tables are helpful for summarizing many object instances. Use the [table](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table) web component for relatively simple summaries, and the [Index table pattern](https://shopify.dev/docs/api/app-home/patterns/compositions/index-table) when you have a lot of data to show.

Refer also to the [Index template](https://shopify.dev/docs/api/app-home/patterns/templates/resource-index) when you are summarizing resource objects.

Give each row one severity signal at most, such as one [badge](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/badge) with a `critical` tone and an icon. Don't repeat the same status in colored text, a separate icon, or a second badge in that row. Repeated signals add noise and make rows harder to compare.

![A table of puzzle products with sortable Puzzle name, Status, Pieces, and Description columns. One row is selected.](https://shopify.dev/assets/assets/images/app-design-guidelines/layout/table-actions-Collfbde.png)

If rows need their own actions, add them to the last cell as tertiary or icon-only [buttons](https://shopify.dev/docs/api/app-home/web-components/actions/button), or as one button that opens a [menu](https://shopify.dev/docs/api/app-home/web-components/actions/menu). Avoid primary buttons in tables.

***
