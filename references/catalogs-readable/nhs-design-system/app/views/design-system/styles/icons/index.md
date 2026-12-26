## Icons you can use

Use these icons to mark important parts of the page and highlight things you want users to do.

Check the relevant component and pattern pages in the design system for guidance on how to use the icons, including use of colour.

### Left and right arrows

The left and right arrow icons are used in the pagination component. These icons should be used alongside text labels, for example "Previous page" and "Next page".

### Right arrow (inside a circle)

The right arrow inside a circle icon is used in the action link component. This icon should be used to signpost links that start a digital service.

### Right chevron (inside a circle)

The right chevron inside a circle icon is used in the primary card component. This icon should be used on hub page cards to signpost important groups of information.

### Tick and cross

The tick (do) and cross (don't) icons are used for do and don't lists . These icons should be shown below "Do" and "Don't" headings.

### Search

The search icon is used in the header component. When used without a visible text label, make sure the icon has an accessible name, for example "Search".

### User profile

The user profile icon is used in the header component. This icon should be shown alongside information about the currently logged-in user.

### Plus and minus

We use plus (+) and minus (-) in the expander component. However, these are provided by the CSS. We do not have SVG icons for them.

### British Sign Language (BSL)

We also have BSL icons you can download to help users recognise that information is available in BSL. See the Find BSL content pattern .

## How to use these icons

Use icons sparingly, and not for decoration.

### Using SVG classes for icons

We use scalable vector graphics (SVG) for icons, rather than images such as PNG. SVG are code snippets that you can drop directly into the HTML.

SVG icons are sharp, flexible, and load quickly. You can control how they appear, for example their colour, with style sheets (CSS).

If you're using Nunjucks templating language, you can use the nhsukIcon macro.

SVG icons use the nhsuk-icon class which sets a default size for the icon. Each icon also has a specific class, such as nhsuk-icon--search . The specific class allows you to modify the icon with styles, such as colour via fill .

### Using colour with icons

Icons often need to change colour based on their context and state, such as hover, focus and active. When choosing colours, make sure they have sufficient colour contrast to pass WCAG 2.2 success criterion 1.4.11 Non-text Contrast (W3C) .

### Changing the size of an icon

If you want to make an icon bigger, you can use the size override classes to make an icon 25%, 50%, 75% or 100% larger.

Make sure any icons used as buttons are at least 24px by 24px in target size, or that there is another way to perform the action.

### Accessibility

SVG icons must be accessible. For example, they need to meet accessible colour contrast standards. Our recommended tool to test colour combinations is the WebAIM contrast checker . Read more about accessible SVGs on CSS Tricks website .

## Research

These icons seem to be universally recognisable. When we tested them, we found that people understood them. We tested them in context – not on their own, but in components on a full page.

Read Icons: avoid temptation and start with user needs (NHS England) .

Find out more about the benefits of SVG icons:

- CSS Tricks – a pretty good SVG icon system
- CSS Tricks – a complete guide to SVG fallbacks
