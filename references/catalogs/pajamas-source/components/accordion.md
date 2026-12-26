---
name: Accordion
description: An accordion is used to show and hide content.
related:
  - modal
  - tree
  - tabs
---

## Examples

```vue
<!-- live-example title="Accordion" -->
<gl-accordion :header-level="3">
  <gl-accordion-item title="Repository settings">
    Default branch, protected branches, and repository mirroring.
  </gl-accordion-item>

  <gl-accordion-item title="CI/CD settings" visible>
    Runners, CI/CD variables, and pipeline behavior.
  </gl-accordion-item>

  <gl-accordion-item title="Merge request settings">
    Merge method, squash options, and merge checks.
  </gl-accordion-item>
</gl-accordion>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-0&mode=design)

## Structure

<figure-img alt="Numbered diagram of an accordion structure" label="Accordion structure" src="/img/accordion-structure.svg"></figure-img>

1. **Caret**: Identifies when the accordion is open or closed. Pointing down is open. Pointing right is closed.
1. **Header**: Identifies the header of the accordion.
1. **Item**: Contains the body content of an accordion that is shown or hidden when the accordion is toggled.

## Guidelines

### When to use

- Displaying and grouping additional information.
- Adding granular control over the information on a given page.
- Shortening pages to reduce scrolling.

### When not to use

- Displaying critical system information or a primary action to be taken on the page. (for example, [alerts](/components/alert), confirmation or cancellation buttons).
- Displaying navigation elements such as [tabs](/components/tabs).
- Displaying links pointing to sections of the same page, instead use a semantic HTML list.
- Creating hierarchy levels by nesting them within each other. If you need to add hierarchy to the content use a [tree](/components/tree).
- Displaying a set of visual components following the same style. Use [Collapse](/components/collapse) instead.

### Content

#### Icon

To reduce cognitive load and time to task completion, the icon should be located before the header, so users always click on the same spot to expand/collapse the accordion. The icon should always reflect the state of the accordion (expanded or collapsed).

The following icons should be used:

|                                                                                                                                 Collapsed state icon                                                                                                                                 |                                                                                                                               Expanded state icon                                                                                                                                |
| :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| <figure class="figure gl-p-0" role="figure"><img class="figure-img gl-p-5" src="/img/chevron-right.svg" alt="Chevron right icon" role="img" /><figcaption class="figure-caption">[`chevron-right`](/product-foundations/iconography-directory?q=chevron-right)</figcaption></figure> | <figure class="figure gl-p-0" role="figure"><img class="figure-img gl-p-5" src="/img/chevron-down.svg" alt="Chevron down icon" role="img" /><figcaption class="figure-caption">[`chevron-down`](/product-foundations/iconography-directory?q=chevron-down)</figcaption></figure> |

The affordance of the chevron means that additional information can be found "under" the header.

#### Header

Just like [modals](/components/modal/), the header of an accordion could be a question or a title. Either way, headers should give context about the underlying content in a concise and actionable way. For example, `What can GitLab offer me?` or `More options`.

#### Body

The content in the accordion body should be visually different from the rest of the page as it is secondary information. The accordion body is always displayed below its header. Use spacing (margin/padding/horizontal rule) and/or hierarchy (font size, color) to structure the body content. The content should directly relate to the header. For example, the content for "What can GitLab offer me?" could be "GitLab helps organizations deliver better products faster, increase operational efficiencies, and reduce security and compliance risks...".

#### Interaction

Users should be able to expand and collapse the body by clicking or tapping a single area containing the accordion header and icon. Changing the accordion state will trigger an [animation](/product-foundations/animation-fundamentals).

#### Multiple accordions

In the case of a page layout built around several accordions following each other (for example, FAQ page where each question is an accordion), changing one accordion state does not reflect on the other, each accordion would need to be expanded/collapsed individually by users.

### Accessibility

Use proper semantic markup, so that users of screen readers are aware of the states of the accordion.

- The `aria-controls` attribute should define that the header is acting as a trigger to reveal content (the accordion body).
- The `aria-expanded` attribute should be used to indicate the state of the accordion.
- After a user expands/collapses the accordion, the focus should remain on the area wrapping the header and the icon, so that the user can trigger the accordion using the keyboard.
- The accordion should not rely on JavaScript to reveal the body content.

### Resources

- [NN/G: Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
- [Smashing Magazine - Designing The Perfect Accordion](https://www.smashingmagazine.com/2017/06/designing-perfect-accordion-checklist/#top)
- [NN/G: Accordions Are Not Always the Answer for Complex Content on Desktops](https://www.nngroup.com/articles/accordions-complex-content/)
- [Viget - Testing Accordion Menu Designs & Iconography](https://www.viget.com/articles/testing-accordion-menu-designs-iconography/)

## Code reference

### GlAccordion

Each item expands and collapses independently. Set `visible` on an item to expand it initially, and
set `auto-collapse` on the accordion to close the other items when one opens.

```vue
<!-- live-example title="Auto-collapse" -->
<gl-accordion :header-level="3" auto-collapse>
  <gl-accordion-item title="How do I reset my password?" visible>
    Select Forgot your password on the sign-in page and follow the link in the email.
  </gl-accordion-item>

  <gl-accordion-item title="Can I change my username?">
    Yes, from your profile settings. Links that use your old username stop working.
  </gl-accordion-item>

  <gl-accordion-item title="How do I turn on two-factor authentication?">
    Open Account settings and select Enable two-factor authentication. Save the recovery codes.
  </gl-accordion-item>
</gl-accordion>
```

<component-api component="GlAccordion"></component-api>

### GlAccordionItem

Use `GlAccordionItem` to place the accordion item within your accordion.
