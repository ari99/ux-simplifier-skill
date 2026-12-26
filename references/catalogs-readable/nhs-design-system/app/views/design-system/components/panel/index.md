## When to use a panel

Use the panel component to display important information.

There are 2 versions of this component:

- the green panel , used on confirmation pages to tell the user they have successfully completed the transaction
- the blue interruption panel , used on interruption pages to pause a user's journey with important information

## When not to use a panel

Never use the panel component to highlight important information in body content. Instead consider using:

- inset text
- a warning callout
- the pattern to help users decide when and where to get care (care cards)

## Green panel

### How to use the green panel

The panel is made up of:

- a heading that confirms what has happened
- brief description text, which is optional

Read how to use it in the confirmation page pattern .

#### How to write panel text

Keep your panel heading brief. It only needs to summarise what has happened. For example, "Application complete".

Use short words and phrases to make sure highlighted information is easy to read at different screen sizes. Shorter text is less likely to wrap around the panel, which can happen when using the zoom function on mobiles.

If the panel heading needs to be longer, you can reduce the text size by adding the nhsuk-panel__heading--l class or setting the size: "l" Nunjucks macro option.

Keep the descriptive text in the panel short. If you need to add more context or details, put it under the panel.

## Blue interruption panel

If you need to pause a user's journey with important information, use an interruption panel.

Read how to use it in the interruption page pattern .
