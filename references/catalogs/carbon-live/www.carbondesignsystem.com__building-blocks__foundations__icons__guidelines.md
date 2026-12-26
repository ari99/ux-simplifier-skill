---
title: "Icons"
description: "Icons are visual symbols that represent ideas, objects, or actions, helping communicate meaning, indicate interactivity, and draw attention."
---

## Resources

- [IBM® UI Icon Library](https://www.figma.com/design/J5c0d85dSJn9JnBhSYYLmD/IBM%C2%AE-UI-Icon-Library?m=auto)
- [Elements package: Icons](https://github.com/carbon-design-system/carbon/tree/main/packages/icons)
- [Elements package: Icons-React](https://github.com/carbon-design-system/carbon/tree/main/packages/icons-react)
- [Carbon Animated Icons Collection](https://carbon-design-system.github.io/icons-motion/#/)

## Designing with icons

### Sizing

Carbon components typically use icons on 16px artboards. Icons on 20px, 24px, and 32px artboards can also be used within the UI. Be sure icon size is consistent throughout your product.

![Icon sizing](https://origin.carbondesignsystem.com/api/media/file/iconography_usage_sizing-alt.svg)

![Icon alignment](https://origin.carbondesignsystem.com/api/media/file/Sizing%20alignment%20example%20comp.svg)

16px and 20px icons are optimized to feel balanced when paired with 14px and 16px IBM Plex. Use 24px and 32px when larger icons are needed.

**✅ Do:** Do use the correct icon size with IBM Plex.

**❌ Don’t:** Don’t alter the icon-text size ratio.

### Touch targets

All touch targets for interactive icons need to be 44px or larger. Developers can add padding to a touch target with CSS to meet the 44px requirement.

![touch target padding](https://origin.carbondesignsystem.com/api/media/file/iconography-usage-padding-6.png)

A 22px icon centered in a 48px touch target.

### Color

Icons are always a solid, monochromatic color and need to pass the same color contrast ratio as typography (4.5:1). The color of the icon should reflect the importance of the icon’s action which should always be to help guide a user. For more information on color, see the [Color guidelines](/building-blocks/foundations/color/overview).

It’s also important to note that Carbon v10 icons themselves do not have interaction states, only their backgrounds do.

**✅ Do:** Do match your icon color with your text color when pairing them.

**❌ Don’t:** Don’t use different colors for text and icons.

### Alignment

When used next to text, icons should be center-aligned.

**✅ Do:** Do center-align icons when they’re next to text.

**❌ Don’t:** Don’t baseline-align icons to the text.
