## When to use a card

Use a card to visually group related content and actions to help users do what they need to more quickly. You can group several cards together.

For care cards, use the pattern to help users decide when and where to get care .

If you are grouping cards to create a hub page (sometimes called a landing page), use the hub page pattern .

## When not to use a card

Do not use a card to highlight content on a page of long form content.

Before using a card, consider using:

- details
- an expander
- inset text
- tabs
- a warning callout

## How to use a card

There are two types of cards:

- primary card
- secondary card

Both cards can be clickable or non-clickable.

A card can include different elements, such as:

- a heading
- text
- a link or links

You can also add an image or add actions . If you include a link, the link should mirror the heading of the page it links to.

For clickable cards, avoid wrapping the entire card in an anchor tag as this can be a difficult experience for screen reader users.

Keep the card short so it is easy to scan for relevant and actionable information.

### Primary card

Primary cards are more visually prominent than secondary cards.

#### Primary card clickable

#### Primary card with chevron

The chevron icon on this primary card makes it even more prominent.

There is only a clickable version of this card.

Read about how to use primary cards with chevrons in the hub page pattern .

#### Primary card non-clickable

Use the non-clickable card when you are using more than 1 link.

### Secondary card

The secondary card has less visual impact than the primary cards.

When used with other cards, use the secondary card to group less important content or actions.

#### Secondary card clickable

This card is also used in the hub page pattern .

#### Secondary card non-clickable

Use the non-clickable card when you have more than 1 link in the content.

### Adding an image

Only use cards with images if you have evidence that they help your users, for example, where you can show that they motivate users.

Images in a card will be displayed above the heading and text. The image is set as a decorative image by default, with the alternative text being null.

#### Image card clickable

#### Image card non-clickable

### Adding actions

You can add links for 1 or more actions to a card. They show below the heading on small screens and right-aligned on bigger screens.

Card actions cannot be used on clickable cards.

They can be used in summary cards .

Add a short, relevant and unique card heading which identifies what the card contains. When a screen reader reads out a card action, it also reads out the card heading, making each action link unique.

Write link text that makes it clear what will happen when you click the action. Keep it short and do not add more than 3 actions.

Examples of card actions include:

- delete appointment
- edit appointment
- update issue
- approve application
- cancel order

If the card title includes the word "appointment", for example, you may only need the words "edit" or "delete" in the link text.

If a card action cannot easily be undone or might have serious consequences, consider adding a warning or asking the user for confirmation.

### Grouping cards

You can group multiple cards to show a collection of related topics or highlight key information and figures.

If you are grouping cards to create a hub page (sometimes called a landing page), use the hub page pattern .

#### Card width

We define the width of the cards using the grid system. For example, nhsuk-grid-column-one-half is used to make the cards half width.

For thirds, use nhsuk-grid-column-one-third .

When using thirds or quarters, check your content on smaller screens as the cards become narrow. Avoid adding paragraphs of text that will become hard to read.

For quarters, use nhsuk-grid-column-one-quarter .

## Accessibility

### Heading level and size

Use headings correctly to reflect the page structure. If you need to, change the default h2 heading.

Here's an example of replacing the default h2 heading with an h3 .

You can change the size of the heading using heading typography styles .

When using Nunjucks, you can set the size of card headings using the size option, for example: size: "s" . You can use sizes xxs , xs , s , m , l , xl .

## Research

We have tested cards on the NHS website, summary care record and NHS login help centre. We found that they helped users:

- scan for relevant information
- decide where to go next
