## When to use checkboxes

Use checkboxes when you need to help users:

- select more than 1 option from a list
- toggle a single option on or off

## When not to use checkboxes

Do not use the checkboxes component if users can only choose 1 option from a selection. In this case, use a radio .

## How to use checkboxes

Position checkboxes to the left of their labels. This makes them easier to find, especially for users of screen magnifiers.

Do not pre-select checkbox options as this makes it more likely that users will:

- not realise they've missed a question
- submit the wrong answer

Order checkbox options alphabetically by default. In some cases, it's helpful to order them from most-to-least common options, for example, by population size. But be careful, as this can reinforce bias. If in doubt, order alphabetically.

Group checkboxes together in a <fieldset> with a <legend> that describes them. You can see an example at the top of this page. The legend is usually a question, like "How do you want to be contacted about this?".

Read more about using fieldset .

### Inline checkboxes

In some cases, you can choose to display checkboxes "inline" beside one another (horizontally).

Only use inline checkboxes when:

- the question only has 2 options
- both options are short

On small screens such as mobile devices, the checkboxes will still be "stacked" on top of one another (vertically).

### Checkboxes with hint text

Unlike with radios , users can select more than 1 option from a list of checkboxes. Do not assume that users will know how many options they can select.

Use hint text to give users help in context . For example, say "Select all the options that are relevant to you". Read more about hint text .

### Checkbox items with hints

You can add hints to checkbox items to provide additional information about the options.

### Add an option for "none"

You can give users the option to say none of the other options apply to them.

This option means users need to actively select "none" rather than leave all the boxes unchecked, which makes sure they do not skip the question by accident.

Remember to start by asking 1 question per page. You might be able to remove the need for a "none" option by asking the user a better question or by using filter questions to filter users out beforehand.

Show the "none" option last. Separate it from the other options using a divider, normally the word "or".

Write a label that repeats the key part of the question. For example, for the question "Do you have any of these symptoms?", say "No, I do not have any of these symptoms". Avoid phrases like "none of the above" because this is a visual reference and might be hard for people who use screen readers to understand.

To enable some JavaScript that unchecks all other checkboxes when the user clicks "none", add the data-behaviour="exclusive" behaviour to the "none" checkbox. If you are using the Nunjucks macro, use the behaviour: "exclusive" option instead.

If JavaScript is unavailable, and a user selects both the "none" checkbox and another checkbox, display an error message.

### Add an option for "all"

You can give users an option to be able to quickly select or unselect all the checkboxes. This checkbox only displays when JavaScript is available.

Show this option first so that users see it before starting to select each checkbox individually.

To use it, add the data-behaviour="inclusive" attribute to the checkbox, and add the HTML class nhsuk-frontend-supported-only to its container and any divider that appears after it. If you are using the Nunjucks macro, use the behaviour: "inclusive" option instead.

### Conditionally revealing a related question

You can add a conditionally revealing related question to checkboxes, so users only see the question when it's relevant to them.

For example, you could reveal a phone number input only when a user chooses to be contacted by phone.

Keep it simple. If you need to add a lot of content, consider showing it on the next page in the process instead.

Only conditionally reveal questions. Do not show or hide anything that is not a question.

#### Known issues

Users are not always notified when a conditionally revealed question is shown or hidden. This fails WCAG 2.2 success criterion 4.1.2 name, role, value (W3C) .

However, GOV.UK found that screen reader users did not have difficulty answering a conditionally revealed question as long as it's simple. It confused users when they conditionally revealed complicated questions.

### Smaller checkboxes

Use standard-sized checkboxes in most cases.

You can use small checkboxes where you need something less visually prominent. For example, on:

- a page of search results where users need to see and change search filters without distracting them from the results
- on information-dense screens in services designed for repeat use, like staff-facing systems

### Error messages

Style error messages like this.

Follow:

- our guidance on error messages
- GOV.UK design system guidance on error messages for checkboxes

## Progressive enhancement

The checkboxes component uses progressive enhancement and requires JavaScript for enhanced functionality.

When JavaScript is not available, conditionally revealed content will be revealed by default and "none" checkboxes will not uncheck all other checkboxes when clicked.

## Research

Our checkboxes are based on the GOV.UK design system. Read a GOV.UK blog post about their updates to radios and checkboxes .
