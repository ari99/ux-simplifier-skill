## When to use radios

Use radios if users can only choose 1 option from a list.

## When not to use radios

Do not use radios if users might need to select more than 1 option. Use checkboxes instead.

## How to use radios

Position radios to the left of their labels. This makes them easier to find, especially for users of screen magnifiers.

Unlike with checkboxes, users can only select 1 option from a list of radios. Do not assume that users will know how many options they can select based on the visual difference between radios and checkboxes alone. If needed, add a hint explaining this, for example, "Select 1 option".

Do not pre-select radio options as this makes it more likely that users will:

- not realise they've missed a question
- submit the wrong answer

Users cannot go back to having no option selected once they have selected an option, without refreshing their browser window. So you should include "None of these" or "I do not know" if they are valid options. In any case, it's best to beware binary choices .

Order radio options alphabetically by default.  In some cases, it's helpful to order them from most-to-least common options, for example, by population size. But be careful, as this can reinforce bias. If in doubt, order alphabetically.

Group radios together in a <fieldset> with a <legend> that describes them. You can see an example at the top of this page. This is usually a question, like "Are you 18 or over?". Read more about using fieldset .

### Inline radios

In some cases, you can choose to display radios "inline" beside one another (horizontally).

Only use inline radios when:

- the question only has 2 options
- both options are short

On small screens such as mobile devices, the radios will still be "stacked" on top of one another (vertically).

### Radios with hints

Use hint text to give users help in context . Read more about hint text .

Do not assume that users will know that they can only select 1 option based on the visual difference between radios and checkboxes. If needed, add a hint explaining this, for example, "Select 1 option".

### Radio items with hints

You can add hints to radios to give more information about the options.

### Radio items with a text divider

If 1 or more of your radio options is different from the others, it can help users if you separate them using a text divider. The text is usually the word "or".

### Conditionally revealing a related question

You can add a conditionally revealing question to radios, so users only see the question when it's relevant to them.

For example, you could reveal an email address input only when a user chooses to be contacted by email.

Keep it simple. If you need to add a lot of content, consider showing it on the next page in the process instead.

Do not use this component to add conditionally revealing questions to inline radios.

Only conditionally reveal questions. Do not show or hide anything that is not a question.

#### Known issues

Users are not always notified when a conditionally revealed question is shown or hidden. This fails WCAG 2.2 success criterion 4.1.2 name, role, value (W3C)

However, GOV.UK found that screen reader users did not have difficulty answering a conditionally revealed question as long as it's simple. It confused users when they conditionally revealed complicated questions, particularly questions with more than 1 part.

### Smaller radios

Use standard-sized radios in most cases.

You can use small radios where you need something less visually prominent. For example, on:

- a page of search results where users need to see and change search filters without distracting them from the results
- on information-dense screens in services designed for repeat use, like staff-facing systems

### Error messages

Display an error message if the user has not:

- selected any radios
- answered a conditionally revealed question

Style error messages like this.

Follow:

- our guidance on error messages
- GOV.UK design system guidance on error messages for radios

## Progressive enhancement

The radios component uses progressive enhancement and requires JavaScript for enhanced functionality.

When JavaScript is not available, conditionally revealed content will be revealed by default.

## Research

Our radios are based on the GOV.UK design system. Read a GOV.UK blog post about their updates to radios and checkboxes .
