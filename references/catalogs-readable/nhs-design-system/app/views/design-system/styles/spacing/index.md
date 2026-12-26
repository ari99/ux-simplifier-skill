## Styles navigation

- Colour
- Focus state
- Icons
- Layout
- Page template
- Spacing Responsive spacing Static spacing
- Typography
- Use the NHS Frutiger font

## Reference navigation

- Override classes

## Responsive spacing

The responsive spacing scale adapts based on screen size.

The spacing for "large screens" is used when the screen is wider than the desktop breakpoint (768px). Spacing for the smallest units (0 to 2) stays the same for all screen sizes.

### How to use responsive spacing classes

The responsive spacing override classes start with: nhsuk-u- , followed by either margin- or padding- , and then a spacing unit number.

To apply spacing in a single direction, include left- , right- , top- , or bottom- just before the spacing unit.

For example, use:

- nhsuk-u-margin-9 to apply a 56px margin to all sides of the element on small screens, increasing to 64px on large screens
- nhsuk-u-padding-right-5 to apply 24px of padding to the right side of the element on small screens, increasing to 32px on large screens
- nhsuk-u-margin-0 to remove all margins at all screen sizes

#### Examples

### How to use responsive spacing in your own components

If you want to use the responsive spacing scale you can reference the mixin.

For example:

- use @include nhsuk-responsive-margin(6, "bottom"); for 40px margin-bottom on large screens and 32px on small screens
- use @include nhsuk-responsive-padding(6); for 40px padding on all sides on large screens and 32px on small screens

## Static spacing

The static spacing scale stays the same for all screen sizes, and uses the same spacing as "large screens" in the responsive spacing scale.

### How to use static spacing classes

The static spacing override classes start with nhsuk-u-static . Use them the same way as the responsive spacing override classes.

For example, use:

- nhsuk-u-static-margin-9 to apply a 64px margin to all sides of the element at all screen sizes
- nhsuk-u-static-padding-right-5 to apply 32px of padding to the right side of the element at all screen sizes
- nhsuk-u-static-margin-0 to remove all margins at all screen sizes, same as nhsuk-u-margin-0

### How to use static spacing in your own components

If you're building your own components and want to reference the spacing scale directly in your SCSS file, you can use the spacing scale through a function like this:

padding-top: nhsuk-spacing(6)
