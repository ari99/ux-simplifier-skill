## When to use a fieldset

Use a fieldset when you need to show a relationship between multiple form inputs. For example, to group a set of text inputs into a single fieldset when asking for an address or a date .

## How to use a fieldset

The 1st element in a fieldset must be a <legend> which describes the group of inputs. This could be a question, such as "What is your address?" or a statement like "Personal details".

If you are asking just 1 question per page as we recommend, you can set the contents of the <legend> as the page heading. You can see an example below. This is good practice as it means that users of screen readers will only hear the contents once.

Read more about why and how to set legends as headings on the GOV.UK Design System.

## Accessibility

On question pages containing a set of inputs, group them using a <fieldset> and include the question as the <legend> . This helps screen reader users understand that the inputs are all related to that question.

Include any important general help text in the legend if it would help the user fill in the form, and you cannot write it as hint text . Keep it as short as possible because screen readers may repeat the legend for each input in the fieldset.

## Research

If you have used this component, get in touch to share your user research findings .
