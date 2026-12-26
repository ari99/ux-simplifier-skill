---
title: "Code snippet"
description: "Code snippets are strings or small blocks of reusable code that can be copied and inserted in a code file."
---

## Live Demo

> [Interactive live demo. View the full demo in a browser or on Storybook.]

## Overview

There are three different variants of code snippets to help cater to varied line length use cases—inline, single line, and multi-line.

### Variants

| Variant | Purpose |
| --- | --- |
| [Inline](https://) | A block of text used inline with sentences or paragraphs. |
| [Single line](https://) | A single line of code. |
| [Multi-line](https://) | Multiple lines of code with the ability to show more or less strings. |

### When to use

- Use a code snippet to help the user copy strings of text easily, or if you want to call out key words for the user.
- Code snippets are typically used in code documentation to help the user get started quickly.

### When not to use

Do not use a code snippet if you want the user to change the input value. Our code snippets are read only.

## Formatting

### Anatomy

![Code snippet anatomy](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-2.png)

- **Snippet text:** Lines or a block of code.
- **Copy button (optional):** An icon button to copy the code to the clipboard.
- **Show more button (optional):** A ghost button to expand or collapse the code snippet to show more or fewer lines of code.

### Placement

Code snippet containers should vertically align to the grid with other form components on a page.

**Note:** If using an inline code snippet, the snippet will live within a body of text.

**✅ Do:** Do align code snippet containers to the grid.

**❌ Don’t:** Do not align code snippet text to the grid and hang the container.

## Content

### Main elements

#### Snippet text

Make sure the code is using the correct syntax so that the code will not break if the user copies it to their clipboard.

#### Copy button tooltip

The copy button should be accompanied by a tooltip. Tooltip feedback text should be concise and describe the action taken when the user clicks the copy button. By default we display the text "Copied to clipboard".

#### Show more button

The ghost button text should describe what the button will reveal or hide when the user clicks it. By default we display the text "Show more" or "Show less".

### Further guidance

For further content guidance, see Carbon's [content guidelines](/building-blocks/foundations/content/overview).

## Universal behaviors

### Copy to clipboard

Code snippets by default have a copy functionality that allows users to copy the provided code to their clipboard. The copy icon must be accompanied by a confirmation tooltip that states the successful action of copying an item to the clipboard. Having copy functionality is optional and can be removed if it's not necessary for your use case.

![Code snippet copy to clipboard tooltip](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-4.png)

### Interactions

#### Mouse

An inline code snippet can be copied by clicking anywhere on the snippet itself.

![Inline code snippet click target](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-4a-1.png)

A single line code snippet can be copied by clicking on the "copy" icon. The browser also provides an ability to manually highlight the text and choose "copy" from the context menu (right click).

![Single line code snippet click targets](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-4b-1.png)

A multi-line code snippet can be copied by clicking on the copy icon or by manually highlighting the text and right clicking "copy".

![Multi-line code snippet click targets](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-4c-1.png)

#### Keyboard

**Copy button:**

- An inline code snippet, and the copy button of the single line and multiline snippets can be focused by pressing `Tab`.
- The copy functionality can be activated by pressing either `Space` or `Enter`.
- After the copy is activated, the focus remains on the button since there is no change in context.

**Show more button:**

- The "Show more" ghost button in the multi-line code snippet can be focused by pressing `Tab`.
- Show more or less code by pressing `Space` or `Enter` while the ghost button is in focus.

For additional keyboard interactions, see the [accessibility tab](/building-blocks/core/components/code-snippet/accessibility).

## Inline

Use inline code snippets within bodies of text. Using code snippets inline helps create emphasis on important key words to copy and makes long bodies of text easier to scan. Refrain from having inline code snippets that extend to multiple lines.

![Inline code snippet in context](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-6.png)

## Single line

Use single line code snippets for longer strings of code that can still be presented on one line.

![Single line code snippet in context](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-6a-1.png)

### Single line overflow content

If the text in a single line code snippet is lengthy, the text overflows into a horizontal scroll.

![Single line code snippet with overflow text](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-6b-1.png)

## Multi-line

Use multi-line code snippets for displaying multiple lines of code.

![Multi-line code snippet with overflow text](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-7a-1.png)

### Multi-line overflow content

#### Show more button

A Show more ghost button can be added to a multi-line code snippet to show more or fewer lines of code. Use this functionality if your layout is tight on space.

![Expanded and collapsed multi-line code snippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-7b-1.png)

#### Vertical scroll

Alternatively, you can apply vertical scrolling to the code snippet if there are more than nine lines of code.

#### Horizontal scroll

Terminal commands are often longer strings and should only appear on one line. Apply horizontal scrolling to maintain the set width of the box for these longer strings.

## Modifiers

### Light

Use the `light` prop modifier when using a code snippet on a background other than the UI background for that theme. The light prop changes the background color token of the code snippet from `$field-01` to `$field-02`.

![Light prop applied to a single line code snippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-usage-9.png)
