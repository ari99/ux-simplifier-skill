## When to use an error summary

When a user makes a mistake, you must show an error summary at the top of the page as well as an error message next to each answer that contains an error.

Always show an error summary when there is a validation error, even if there's only 1 mistake.

## How to use an error summary

You must:

- add "Error: " to the beginning of the <title> so screen readers read it out as soon as possible
- show an error summary at the top of a page
- move the keyboard focus to the error summary (the NHS.UK frontend JavaScript will do this for you)
- include the heading "There is a problem"
- link to each of the answers that have validation errors
- show the same error messages next to the inputs with errors

Follow GOV.UK Design System guidance on writing good error messages .

### Linking from the error summary to each answer

You must link the errors in the error summary to the answer they relate to.

For questions that require a user to answer using a single field, like a select, textarea or text input, link to the field.

When a user has to enter their answer into multiple fields, such as the day, month and year fields in the date input component, link to the 1st field that contains an error.

If you do not know which field contains an error, link to the 1st field.

For questions that require a user to select one or more options from a list using radios or checkboxes, link to the 1st radio or checkbox.

### Where to put the error summary

Put the error summary at the top of the main container. If your page includes breadcrumbs or a back link, place it below these, but above the <h1> .

## Research

GOV.UK research on error summaries showed users:

- understood what went wrong
- knew how to fix the problem
- were able to recover from the error
