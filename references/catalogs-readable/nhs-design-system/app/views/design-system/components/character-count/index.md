## When to use character count

Always test your service without a character count first.

Do not use the character count component unless there is a good reason for limiting the number of characters users can enter. For example, if there is:

- evidence that users are likely to enter more information than they need to
- a legal or technical reason that means an entry must be no more than a certain number of characters

## When not to use character count

If your users keep hitting the character limit imposed by the backend of your service, try to increase the limit rather than use a character count.

Consider the risks around using open text boxes, especially in public services. Read about when to use textarea .

## How to use character count

### How it works

The component tells users how many characters they have remaining as they type into a textarea with a character limit.

Users will get updates at a pace that works best for the way they interact with the textarea. This means:

- sighted users will see a count message that updates as they type
- screen reader users will hear the count announcement when they stop typing

This component does not stop the user entering information. The user can enter more than the character limit, but they're told they've entered too many characters. This lets them type or copy and paste their full answer, then edit it down.

The count message appears below the textarea so that:

- it's clearly separate from any hint text or error message above the textarea
- if it's below the visible screen area, users will still see it again when they scroll down to send their response

### Consider if a word count is more helpful

In some cases it may be more helpful to show a word count. For example, if your question requires a longer answer.

Do this by setting data-count-type="words" and data-maxlength in the component markup. For example, data-maxlength="150" will set a word limit of 150.

### Avoid narrow limits

When using a character count, try to set the limit higher than most users will need. Find out what this is by doing user research and data analysis.

If the limit is much higher than most users are likely to reach, you can choose to only display the message after a user has entered a certain amount.

To do this, set a threshold in the component markup. For example, data-threshold="75" will show the count message only when users have entered 75% of the limit.

Screen reader users will hear the character limit when they first interact with a textarea using the threshold option. Sighted users will not see anything until the count message is shown, though you might choose to include the character limit in the hint text.

### If you're asking more than 1 question on the page

If you're asking more than 1 question on the page, do not set the contents of the <label> as the page heading. Follow the guidance on asking multiple questions in the question pages pattern .

### Error messages

Style error messages like this.

If a user tries to send their response with too many characters, you must show an error message above the field as well as the count message below it.

The error message tells users what went wrong and how to fix it. The count message provides live feedback and updates as a user types.

The input shows a red border only when the user tries to enter more than the character limit. If the number of characters is within the limit, the input does not show this border even when there's been an error. We felt it might cause the user difficulty if the border disappeared once they started typing.

Make sure errors follow GOV.UK guidance on writing error messages and have specific error messages for specific error states.

#### If the input is empty

Say "Enter [whatever it is]".

For example, "Enter a summary".

#### If the input is too long

Say "[whatever it is] must be [number] characters or less".

For example, "Summary must be 400 characters or less".

## Progressive enhancement

The character count component uses progressive enhancement and requires JavaScript for enhanced functionality.

When JavaScript is not available, users will see a static message in place of the count message, telling them how many characters or words they can enter.

## Research and testing

The Government Digital Service (GDS) developed and tested the character count component. Several NHS services are using a character count but we need to know more about how it tests with users.

### Known issues and gaps

In Internet Explorer 11, JAWS will ignore any set threshold and announce the character count, even if the user entered less than the threshold.

In Chrome version 99, JAWS will not announce the hint or character count of a pre-populated textarea. This is a known issue for the developer of JAWS (FreedomScientific GitHub issue) .
