## Styles navigation

- Colour
- Focus state
- Icons
- Layout
- Page template
- Spacing
- Typography Font Headings Labels and legends Paragraphs Font override classes Links Lists Section break Text alignment
- Use the NHS Frutiger font

## Reference navigation

- Override classes

## Font

### Frutiger

Frutiger is the brand font for the NHS. NHS England has a licence for 3 weights of the font which NHS organisations in England can sign up to use.

Find out more about registering for a free licence .

The web font is referenced in the NHS.UK frontend.

### Fallback font

Default to Arial when Frutiger isn't available.

font-family: "Frutiger W01", Arial, sans-serif;

## Headings

Use heading tags such as <h1> , <h2> and so on, to tag the headings on a page. Apply a heading class, such as nhsuk-heading-l , to style them visually. Style headings consistently to create a clear content structure throughout your service.

Find out more about writing and structuring headings in the content guide .

### Headings in transactional journeys

For question pages and short content pages across a transactional journey, use nhsuk-heading-l for the main page heading <h1> , followed by nhsuk-heading-m for <h2> and so on.

If you're designing a form, read about making labels and legends headings (GOV.UK) .

### Headings in long content and other types of pages

Some pages benefit from a larger <h1> to allow for better visual balance and more heading levels. Examples include:

- longer content pages
- start pages
- dashboards

For these pages, start with nhsuk-heading-xl for the , nhsuk-heading-l for , and so on.

### Headings with captions

Sometimes you may need to make it clear that a page is part of a larger section or group. To do this, you can use a heading with a caption above or below it.

(Do not confuse headings with captions with table captions .)

If the caption should be considered part of the page heading, you can also nest the caption within the , using the appropriate heading and caption classes.

## Labels and legends

Style form field labels and fieldset legends to match heading sizes for visual hierarchy.

When using Nunjucks, you can set the size of labels and legends using the size option, for example: size: "l" . You can use sizes s , m , l , xl .

### Styling labels

### Styling legends

See how to use labels and legends on question pages .

## Paragraphs

### Body

The default paragraph font size is 19px on large screens and 16px on small screens.

You can also add classes to create a lead paragraph or smaller body copy to convey hierarchy in your page.

### Lead paragraph

A lead paragraph is an introductory paragraph that you can use at the top of a page to summarise the content. Lead paragraphs use 26px type on desktop and should only be used once per page if needed.

### Body small

You can use the nhsuk-body-s class sparingly to make your paragraph font size smaller: 16px on larger screens and 14px on smaller screens.

The majority of your body copy should use the standard 19px paragraph size.

### Bold, italics and underlining

Do not use italics or underlining (except for links , which are underlined by default). Use bold sparingly.

Find out more about bold, italics and underlining on the Formatting page in the content guide .

## Font override classes

You might need to set the font size or font weight of an element outside of the predefined heading and paragraph classes. For this you can use the font override classes in your HTML or reference the typography mixins in your own components.

### Font size

The full NHS.UK typography scale goes from 14px up to 64px on large screens. You can add these font size override classes to any other typographic class or element and they will change the font size.

### Font weight

As with the font size, you can add a font weight override class to any other typographic class or element to change the font weight to regular or bold weight.

### Breaking up long words

Long words, including email addresses, can create problems in limited spaces such as mobile device screens and data tables. They can overflow the layout, making users scroll horizontally to view some of your content.

You can help to reduce these issues by surrounding content likely to overflow with nhsuk-u-text-break-word .

When words are longer than the width of the container, this class splits them onto multiple lines. It makes the split exactly where the word would otherwise overflow, but this can make it difficult to read. You can control where a word can be split. There are 2 ways to do this.

#### Break with hyphen

Insert the &shy;­ HTML tag into the word at all the points where it's OK to break it up. It will add a hyphen where it breaks and will move the rest of the word to the next line.

Only use &shy;­ for long words. Do not use it for email addresses, for example, as it will insert a hyphen which users may mistake for part of the email address.

#### Break without hyphen

Insert the <wbr> HTML tag into your word at all the points where it's OK to break it up and add a line break. This is useful for long email addresses.

There is also an example of breaking long email addresses in the table component .

## Links

Links are blue and underlined by default with a styled focus state for people who use keyboards or other devices to navigate through a page.

If your link is at the end of a sentence or paragraph, make sure that the linked text does not include the full stop.

If it's not helpful to distinguish between visited and unvisited states, for example when linking to pages with frequently-changing content, such as the dashboard for an admin interface, use the nhsuk-link--no-visited-state modifier class.

If the link is on a dark background, for example in custom components, use the nhsuk-link--reverse modifier class to make the text white.

The white links and background colour must have a contrast ratio of at least 4.5:1 to meet WCAG 2.2 success criterion 1.4.3 Contrast (minimum), level AA (W3C) .

## Lists

Use lists to make blocks of text easier to read, and to break information into manageable chunks.

### Bulleted lists

Introduce bulleted lists with a lead-in line ending in a colon. Start each item with a lowercase letter, and do not use a full stop at the end.

### Numbered lists

Use numbered lists instead of bulleted lists when the order of the items is relevant.

You do not need to use a lead-in line for numbered lists. Items in a numbered list should end in a full stop because each should be a complete sentence.

## Section break

You can use the nhsuk-section-break classes on an <hr> element to create a thematic break between sections of content. nhsuk-section-break has class-based modifiers for different size margins.

By default nhsuk-section-break is only visible by its margin. You can add the nhsuk-section-break--visible class to make it visible with a separator line.

## Text alignment

Left align text in English. Text is left-aligned by default.

The straight edge of left-aligned text helps people who use screen magnifiers. It saves them having to search around the screen for the next line or item. People who use magnifiers may miss things that are not left-aligned.

Some people with cognitive differences have difficulty with blocks of text that are justified (aligned to left and right margins). Only centre align or fully justify text if you can show a clear clinical or user need.

For translations into languages that run right to left (like Arabic), right align instead.

### Text alignment override classes

You need to use the text alignment override class in your HTML to right align text.

Here is an example of Arabic.

## Research

We've tested our typography with lots of users including, for example, people with dyslexia and colour blindness.
