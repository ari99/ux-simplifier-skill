## Styles navigation

- Colour
- Focus state
- Icons
- Layout Screen size Containers Main content Grid system Width override classes Common layouts Layout override classes
- Page template
- Spacing
- Typography
- Use the NHS Frutiger font

## Reference navigation

- Override classes

## Screen size

Design for mobile first using a single-column layout and work up to wider layouts. Most visitors to the NHS website are on a mobile device, so it's our first consideration.

The default maximum page width is 960px, but you can make it wider if your content requires it. But lines of text content should be no longer than 70 to 80 characters so that it's easy to read.

### Responsive breakpoints

- mobile: 320px
- tablet: 641px
- desktop: 769px
- large desktop: 990px

## Containers

To set up your layout, you will need to create 2 wrappers. The first wrapper is a container which sets the maximum width of the content but does not add any vertical margin or padding.

You can choose from a fixed-width container (960px) or a fluid-width container (which spans the entire width of the viewport).

### Container

Use nhsuk-width-container for a container with a maximum width of 960px.

### Fluid container

Use nhsuk-width-container-fluid for a full width container, spanning the entire width of the viewport.

## Main content

The second wrapper is a main element with the nhsuk-main-wrapper class, which gives responsive padding to the top and bottom of the page and will be the wrapper for the main content of the page.

There should be only one main element and it should have a unique id of maincontent , which allows keyboard-only users to skip to the main content on a page with the skip link component .

The vertical padding can be made larger or smaller by using the nhsuk-main-wrapper--l or nhsuk-main-wrapper--s modifier classes. We recommend using smaller vertical padding on transactional services.

## Grid system

The grid is structured with a nhsuk-grid-row wrapper which acts as a row to contain your grid columns.

You can add columns inside this wrapper to create your layout. To define your columns, add the class beginning with nhsuk-grid-column- to a new container followed by the width, for example nhsuk-grid-column-one-third , to make it the width you want.

### Full width

### One-half

### Two-thirds

### One-third

### Three-quarters

### One-quarter

### Nested grids

## Width override classes

If you need to constrain the width of an element independently of the grid system, you can use width override classes.

The width override classes start with nhsuk-u- . The second part of the class name indicates the width on larger screen sizes.

For example:

- nhsuk-u-width-one-half will apply a width of one-half
- nhsuk-u-width-two-thirds will apply a width of two-thirds

## Common layouts

### Two-thirds in a fixed-width container

### One-third and two-thirds in a fluid-width container

## Layout override classes

### Reading width

To make it easy to read, lines of text should be no longer than 70 to 80 characters.

When using the fluid-width container or wider grid columns, wrap text content with nhsuk-u-reading-width to apply a maximum width and limit the number of characters per line.

### Tablet and mobile specific grid classes

By default, grid column widths are applied on desktop (769px) and above. These override classes will enforce column widths on all screen sizes.

To set your column width, add the nhsuk-u- override class followed by the width to an existing grid column. For example, nhsuk-u-one-half will set your column width to be one-half on all screen sizes.

### Tablet specific grid classes

These override classes will enforce column widths on tablet (641px) and above.

To set your column width, add the nhsuk-u- override class followed by the width and the suffix -tablet to an existing grid column. For example, nhsuk-u-one-third-tablet will set your column width to be one-third on screen sizes tablet and above.
