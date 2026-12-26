## When to use error messages

Use the error message component when there is a validation error. For example when:

- you need to tell the user to choose an option before continuing
- you need the user to correct or change their input to match what your system can accept

Follow our guidance on how to write good questions for forms and make them easy to use so that users never see an error message.

## When not to use error messages

Only display an error when someone tries to move to the next part of the service. Do not show error messages:

- when users select or tab to a field
- as they are typing
- when they move away from a field

Do not use error messages to tell users that they are not eligible or do not have permission to do something. Instead, take them to a screen that:

- explains why you cannot accept the entry or selection
- tells them what to do next
- includes a way to leave the transaction

## How to use error messages

For each error:

- put the message in an error summary at the top of the page the user is on  — linking to the answer that has the validation error
- put the message in red after the question text and hint text
- use a red border to visually connect the message and the question it belongs to
- if the error relates to specific text fields in the question, give these a red border as well

Do not clear any form fields when adding error messages. Keeping information that caused errors helps users to:

- see what went wrong
- edit their previous answer
- avoid re-entering information

To help screen reader users, the error message component includes a hidden "Error:" before the error message. These users will hear, for example, "Error: Date of birth must be in the past".

### If you're using a legend

This is how we use an error message with a legend , for example with radios or checkboxes .

### If you're using a label

This is how we use an error message with a label, for example, with text input .

### Using an error summary

Summarise all errors at the top of the page the user is on using an error summary . For example:

### How to write error messages

Focus on telling users how to fix the problem rather than describing what's gone wrong. You may need to write more than 1 error message for each field. See the GOV.UK error message component for more guidance on writing good error messages .

Use standard messages for different components. The GOV.UK error message component also includes error message templates for common errors .

## Research

Research on error messages showed users:

- understood what went wrong
- knew how to fix the problem
- were able to recover from the error
