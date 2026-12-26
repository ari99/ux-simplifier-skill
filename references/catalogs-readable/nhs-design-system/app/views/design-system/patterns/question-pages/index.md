## When to use a question page

Follow this pattern whenever you need to ask users questions in your service.

Make sure you know why you're asking every question and only ask users for information you really need.

On every question page you should:

- make sure it's clear to users why you're asking each question
- allow users to answer "I do not know" or "I'm not sure" if they are valid responses

Read more about:

- making sure you need each question (in our guidance on How to write good questions for forms) , which also covers essential and optional questions
- designing good questions (GOV.UK service manual)
- the question protocol (by Caroline Jarrett on Effortmark website)

## How to use a question page

### Start by asking 1 question per page

Asking just 1 question per page helps users:

- understand what you're asking them to do
- focus on the specific question and its answer

Sometimes it makes sense to group related questions on the same page. User research will tell you when to do this. See the section on asking multiple questions on a page .

### Elements you must include

Question pages must include a:

- back link
- page heading
- way for users to input information
- continue button

#### Back link

Some users do not trust browser back buttons when they're entering data.

Always include a back link component at the top of question pages to reassure users it's possible to go back and change previous answers.

However, do not break the browser back button. Make sure it takes users to the previous page they were on, in the state they last saw it.

An exception to this is when the user has performed an action they should only do once, like make a payment or complete an application. The browser back button should still work, but show the user a sensible message rather than letting them perform the action again.

#### Page heading

Usually the page heading should be the question. Do this by placing the heading ( <h1> ) into the label or legend. Find out about using legends, labels and captions .

Sometimes the page heading will be a statement. Find out more about when to use statements in the sections on:

- asking complex questions without using hint text
- asking multiple questions on a page

#### Input

For example, a text input box, radios or checkboxes .

Make sure to only ask for a piece of information once within a single journey.

If the same type of information is needed more than once, make it easier to reuse previously entered answers by:

- pre-populating the relevant fields
- showing carried-forward responses as an option for the user to select

#### Continue button

Make sure your Continue button is:

- labelled "Continue", not "Next"
- aligned to the left so users do not miss it

### Using legends, labels and captions

For single question pages, using a <legend> or <label> as the page heading is good practice as it means that screen reader users will only hear the contents once. (Use a legend for a group or set of elements as a whole and a label for a specific element, like a text input.)

Read more about why and how to make labels and legends headings (on GOV.UK) or see the examples below.

Learn how to set label and legend sizes on the typography page .

Here's an example of a question page with a legend as the page heading.

This is an example of a question page with a label as the page heading.

Do not use the same page heading across multiple pages. The page heading should relate specifically to the information being asked for on the current page, not any higher-level section the page is part of.

If you need to show the high-level section, you can use an nhsuk-caption style. See headings with captions (on the Typography page) .

In this example, the heading has the caption "About you" above it.

### Helping users answer questions

#### Using hint text

Use hint text to show information that helps the majority of users answer the question, like how their information will be used or where to find it.

#### Asking complex questions without using hint text

If you're asking a question that needs a detailed explanation, use:

- an <h1> heading that's a statement (for example, "If we need to contact you") rather than a question
- whatever mix of text, paragraphs, lists and examples best explains your question to users
- a label, above the form input, that asks users a specific question, for example, "Do you have any communication needs?"

### Asking multiple questions on a page

Sometimes it makes sense to group related questions on the same page. For example, if you're designing an internal service for staff who need to repeat and switch between tasks quickly.

If you need to ask for multiple related things on a page, use a statement as the heading.

You can style each <legend> or <label> to make the questions easier to scan. Read more about why and how to style labels and legends headings (on GOV.UK) .

### Using progress indicators

Start by testing your form without a progress indicator to see if it's simple enough that users do not need one.

Try improving the order, type or number of questions before adding a progress indicator. If people still have difficulty, try adding a simple step or question indicator like this one.

Only include the total number of questions if you can do so reliably. As the user moves through the form, make sure the indicator updates to tell them which question they are on and the total number remaining.

Do not use progress indicators, like this one, that show all the questions at once.

These can be problematic because they:

- are often not noticed
- take up lots of space
- do not scale well on small screens
- can distract and confuse some users
- make it hard to write good labels for the steps
- make it hard to handle conditional sections

### Using range sliders

Avoid using range slider questions, where the user needs to click and drag a selector across a range of answers or values. These types of controls are difficult for some users to interact with.

If you do use a range slider, you must provide a method for selecting an answer that does not rely on click and drag movements. This relates to WCAG 2.2 success criterion 2.5.7 Dragging movements (W3C) .
