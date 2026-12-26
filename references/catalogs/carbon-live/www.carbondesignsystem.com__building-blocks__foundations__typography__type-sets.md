---
title: "Typography"
description: "Carbon’s typography system uses IBM Plex with carefully designed scales, styles, and weights to create hierarchy, organize information, and guide users.\n"
---

## Overview

Carbon uses type tokens to manage typography, and these tokens sit within two type sets. The productive and expressive type sets support designers creating for a full range of user needs and activities across product and web pages. To understand when to use styles from each set, see [Style strategies](/building-blocks/foundations/typography/style-strategies).

### Base type sizes

The productive type set uses a base type size of 14px, while the expressive type set uses a base type size of 16px.

### Style naming conventions

Within **Body styles** and **Supporting styles**, the same set of styles are offered, and an easy way to spot which type set they belong to is to look at the suffix. Productive styles are named with a suffix of `-01` and expressive style names have a suffix of `-02`.

### Two heading sets

There are two heading sets, one for productive and one for expressive. The major difference between them is in how they are implemented in code because of the nature of the pages.

- The productive type set uses *fixed* headings. Product pages have a higher density of information housed inside containers for space efficiency, and in these situations fixed type styles are a must.
- The expressive type set has two fixed headings that are to be used where smaller headings are needed. The remaining headings are *fluid*. Web pages need to be able to flex and work at different breakpoints, and the fluid heading styles change size at different breakpoints, and can extrapolate/stretch in between sizes for smooth transitions.

## Utility styles

The utility styles are used with productive and expressive moments and include styles for code snippets, labels for captions and helper text, as well as legal copy. Productive styles have a suffix of `-01` and expressive styles have a suffix of `-02`.

> [typesetStyle. View full page for images.]

## Body styles

There are two body styles for productive and expressive moments. Productive styles have a suffix of `-01` and expressive styles have a suffix of `-02`.

> [typesetStyle. View full page for images.]

## Fixed heading styles

The fixed heading styles are used for product pages where multiple containers are used and space efficiency is key. Fixed means they are not responsive. The type size remains constant regardless of break point.

Creators of web pages also use the fixed headings `-01` and `-02` where smaller headings are needed.

> [typesetStyle. View full page for images.]

## Fluid heading styles

The fluid heading styles are primarily used in web pages, and are therefore part of the expressive set of type styles. These headings are responsive and the type styles actually change size incrementally (almost imperceptibly) between the different breakpoints — hence the name “fluid.”

Do not use these styles inside a container. They may be used in product pages where text sits outside of a container, and a blend of expressive and productive type styles is desired for hierarchy and distinction. For more information, see [Style strategies](/building-blocks/foundations/typography/style-strategies).

*Note: the slider below shows the type sizes jumping abruptly between breakpoints, which is not a good representation of the actual behavior.*

> [typesetStyle. View full page for images.]

## Fluid display styles

The callout and display styles are part of the expressive set and being fluid, they will adjust at different breakpoints. Do not use these styles inside a container. For guidance about using display styles, see [Style strategies](/building-blocks/foundations/typography/style-strategies).

> [typesetStyle. View full page for images.]

## Questions?

*For IBMers only:* If you have any questions about using either of these experiences, reach out to the teams on Slack or sign up to share your work in a review.

### Carbon Design System

- Slack channel: [#carbon-design-system](https://ibm-studios.slack.com/messages/C0M053VPT/)
- [Office Hours](/support/contact-us#carbon-office-hours) with Carbon Design System
