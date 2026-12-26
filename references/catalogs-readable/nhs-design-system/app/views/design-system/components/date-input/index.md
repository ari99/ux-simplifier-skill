## When to use date input

We follow the GOV.UK Design System. Use date input when you're asking users for a date they already know.

## When not to use date input

Do not use date input if users are unlikely to know the exact date you're asking about.

## How to use date input

Date input consists of 3 fields to let users enter a day, month and year.

Group the 3 date fields together in a <fieldset> with a <legend> that describes them. You can see an example at the top of this page. The legend is usually a question, like "When was your appointment?".

If you are asking just 1 question per page as we recommend, you can set the contents of the <legend> as the page heading. This is good practice as it means that screen reader users will only hear the contents once.

Read more on the GOV.UK Design System about how to ask users for dates and making labels and legends headings .

## Using the autocomplete attribute

If you are asking the user for their own date of birth, use the autocomplete attributes. This lets some browsers autofill the information if the user has entered it previously.

You'll need to do this to meet WCAG 2.2 success criterion 1.3.5: Identify input purpose, level AA .

Set the autocomplete attribute on the 3 fields to bday-day , bday-month and bday-year . See how to do this in the HTML and Nunjucks tabs in the following example.

## Error messages

Style error messages like this.

Follow:

- our guidance on error messages
- GOV.UK guidance on error messages for date inputs

## Research

Our date input is based on the component in the GOV.UK Design System . GOV.UK says that they need to do more research to understand if users struggle to enter months as numbers and whether it's more helpful to let them enter months as text.

If you've used this component, get in touch to share your user research findings.
