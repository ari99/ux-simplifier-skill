---
title: Visual design
description: >-
  Visual design focuses on app aesthetics through the strategic use of images,
  colors, fonts, and other elements.
source_url:
  html: 'https://shopify.dev/docs/apps/design/visual-design'
  md: 'https://shopify.dev/docs/apps/design/visual-design.md'
---

# Visual design

Visual design focuses on app aesthetics through the strategic use of images, colors, fonts, and other elements.

Colors, fonts, icons, illustrations, and many other visual elements have a big influence on your app's usability. Great apps use strong visual design to heighten the merchant experience.

## Fitting into the admin

Because merchant workflows cross between apps and the Shopify admin, merchants can have an easier time accomplishing their tasks when apps use the same visual design cues as the admin. The easiest way to create a harmonious experience with the Shopify admin is by using [Polaris](https://shopify.dev/docs/api/polaris), Shopify's unified system for building app interfaces.

**Tip:**

[Admin UI extensions](https://shopify.dev/docs/apps/build/admin) blend in seamlessly with the Shopify admin UI. For optimal integration, we recommend that App Home workflows follow Polaris. Otherwise, the merchant experience across your app and admin UI extensions might break or feel jarring.

![Polaris style tokens being applied to a layout to make it align with the Shopify admin.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/fitting-into-admin-web-Bec-vvn6.png)

Refer to the [web components](https://shopify.dev/docs/api/app-home/web-components) for styles that we use across the Shopify admin, such as colors, typography, spacing, shadows, borders, and more.

***

## Color

Your app exists within the Shopify admin, so you should consider colors that adhere to the Admin. Your colors should also respect minimum contrast ratios when used with text or interactive elements.

While colors are useful in design, avoid relying on color only to provide context. For [alerts](https://shopify.dev/docs/apps/design/user-experience/alerts) like error states, success states, or system warnings, include messaging or iconography that explains what's happening.

Present the majority of app text in a legible and neutral color, such as black or dark gray. Use the other color roles as follows:

* **Green** indicates that a status is positive or that an action has been completed successfully. Avoid using green to entice merchants or to draw unnecessary attention.
* **Yellow** indicates that a status is on pause or incomplete, or highlights information that requires merchant attention but isn't urgent. Avoid using yellow for announcements.
* **Orange** indicates that a status is in-progress or pending, or tells merchants that something needs their attention. Orange is the strongest, non-blocking color role in the Shopify admin. Avoid using orange for "under construction" or "coming soon" messaging.
* **Red** should only be used to convey messaging that implies an action is impossible, blocked, or has resulted in an error. Avoid using red to entice merchants or to draw unnecessary attention.

Color roles show the state of something, such as an order that's unfulfilled or a sync that failed. Never use them to tell categories apart, such as product types or tags. For example, set a [badge](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/badge)'s `tone` from the status that it shows, and show categories in a neutral [chip](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/chip) or plain text instead.

![Proper color contrast ratios between a card and its label, explanatory text, and buttons.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/color-contrast-BRr-F0L5.png)

Background-to-text contrast ratio should be at least 4.5:1 to be [WCAG AA compliant](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html). Test your ratios using a tool such as [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).

***

## Typography

Typography is the arrangement of letters in a way that makes reading text easy and comfortable for merchants.

The Polaris [Text](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/text) component provides a great way to streamline typography.

### Type hierarchy

Proper use of typography can improve the app experience. By creating a healthy visual hierarchy between headlines and copy, you'll improve legibility and consistency with the Shopify admin.

![An app that communicates hierarchy consistently through text size. The top heading is largest, to indicate the primary topic. Subheadings are smaller. Regular text is the smallest size.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/type-hierarchy-9cegFlLl.png)

Typography should create a clear hierarchy between headings and text that's easily legible by merchants. Whenever possible, the title of the current page should be the largest heading size.

![A page heading that uses size and bold character formatting to indicate that it introduces a new section.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/type-hierarchy-headings-4Epsyd88.png)

Make headings visually distinct from the rest of the text, by being bolder, larger in size, or both. Avoid using underlines that might be mistaken for links.

![A page heading that lacks distinguishing characteristics like bold formatting and size.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/type-hierarchy-color-JnvvzfZ-.png)

Avoid using only color to distinguish a heading to convey hierarchy, as some merchants may not be able to perceive color.

***

## Icons

Icons act as visual aids to help merchants complete tasks. They're often paired with text to make your app easier to use and to disambiguate certain interactions. You can save time by using the Polaris [Icon](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/icon) component, or create your own by following the Polaris icon guidelines.

![An interface that uses icons for primary app actions and to help identify items that users can select in a 'More actions' dropdown menu. The icons help users understand the outcome of each action.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/icons-BD1OQyEW.png)

Icons can help merchants better understand the outcome of an action, or help them understand more technical terms that they might not be familiar with.

![A list of components where only a few elements have an icon, which puts the list text out of alignment.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/icons-inconsistent-B5mT76hM.png)

Avoid using icons inconsistently in lists and other repeating elements. This makes your app look broken.

***

## Illustrations

Illustrations give your app personality and help merchants understand complex concepts through meaningful visual metaphors.

Following the Polaris [illustrations guidelines](https://polaris.shopify.com/design/illustrations) is a great way to make your app's illustrations fit nicely with the Shopify admin.

![Illustrations that are on different app elements but share the same blocky, grid-like styling that's reminiscent of 8-bit computer games.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/illustrations-HnlDyQug.png)

Keeping a consistent illustration style in your app can strengthen your brand presence and make your app easily recognizable.

***

## App icon

Your app icon acts as the main visual identifier for merchants.

The app icon displays in many touch points, like in the Shopify App Store, on the Apps page in the Shopify admin. Shopify renders your app icon as an SVG into the admin left hand navigation.

**Info:**

To change your app icon, go to the app's **Settings** page in the [Dev Dashboard](https://shopify.dev/docs/apps/build/dev-dashboard).

![A gray icon on a similarly gray background.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/app-icon-white-gray-Bt4C6UkU.png)

App icons will be used on white and light gray backgrounds, so avoid using similar colors that might make your icon illegible.

### Specifications

Adhere to the following app icon specifications:

* PNG or JPG
* Square `1200px x 1200px`
* No rounded corners
* [Additional Shopify App Store icon guidelines](https://shopify.dev/docs/apps/launch/shopify-app-store/best-practices#2-app-icon)

![An icon set in a grid that respects all specifications.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/app-icon-specs-DkOa2UvC.png)

### Preparing your app icon

Design your app icon at `1200px x 1200px`. This ensures that your icon meets the size requirements.

**Tip:**

We recommend using the [app icon templates](https://shopify.dev/docs/apps/launch/shopify-app-store/best-practices#2-app-icon) to easily adhere to app icon guidelines.

![The minimum size of an icon within the icon grid.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/app-icon-10-16ths-DWTFtM1L.png)

Design your icon to fill 10/16ths (750px for a 1200px icon) of a vertical or horizontal space.

![The maximum size of an icon within the icon grid.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/app-icon-12-16ths-DwrcQ_ef.png)

Design your icon to at most fill 12/16ths (900px for a 1200px icon) of a vertical or horizontal space.

![1/16th margin around an icon.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/app-icon-margin-BDaWGipS.png)

Leave a 1/16th (75px for a 1200px icon) margin around your icon that's free of any visual elements.

![An icon that contains a lot of text, some of which is repetitive.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/app-icon-text-Bi0PLwD6.png)

Avoid using excessive amounts of text in your icon. This makes it hard to identify and read at smaller sizes.

![An icon that uses the Shopify logo for the app's branding.](https://shopify.dev/assets/assets/images/app-design-guidelines/visual-design/app-icon-misleading-C2bdpYys.png)

Don't mislead merchants by using an app icon that you don't own. This includes any part of the Shopify logo.

***

## Branding

Branding can set your app apart from others, but over-branding sets it apart from Shopify. We recommend expressing your brand with a light touch. Imagery and illustration styles are great and non-disruptive ways to do this.

![Stylized pixel art puzzles within an app interface that looks like the Shopify admin.](https://shopify.dev/assets/assets/images/app-design-guidelines/marketing/branding-C1uWAih0.png)

Express your app's brand through illustration and imagery. Try to keep your app's layouts and common components, like Cards, consistent with the Shopify admin.

***
