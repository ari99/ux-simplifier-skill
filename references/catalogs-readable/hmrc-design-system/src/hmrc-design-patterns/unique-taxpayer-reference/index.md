This pattern lets the user enter a Unique Taxpayer Reference (UTR). Do not call it a ‘Unique Taxpayer Reference number’.

## When to use

Use this pattern when the user must enter a UTR to use a service.

If there is a good reason for asking for a UTR but the user does not have to enter one, make it optional.

## When not to use

If there is no good reason for asking for a UTR and the user does not have to enter one to use the service, do not ask for one.

## How it works

How it works depends on the UTR type.

Do not use hint text to explain where to find the UTR.

Use a single text input and allow the user to enter:

- 10 digits, with or without spaces
- 13 digits, with or without spaces
- 10 or 13 digits that start or end with a k, for example k1234567890123 and 1234567890k

Remove spaces, characters and extra digits before validating.

### Provide help

Always provide help in the form of a label or normal content that is as clear as possible. This may include:

- a short explanation of what a UTR is
- where they can find it
- what it looks like
- an example — if you show an example, always use ‘1234567890’

You can use an image that shows where it is on documents and letters.

Do not use the details component to hide any help. Research shows users may:

- not know what a UTR is
- need help to know what a UTR looks like

Ask the user about the type of business earlier in the journey and use appropriate content. For example, if the business is a sole trader, tell the user they can find their UTR on letters about Self Assessment. If the business if a limited company, tell the user they can find it on letters about Corporation Tax.

### Error messages

Make sure errors follow the guidance about error messages in the GOV.UK Design System and have specific error messages for specific error states.

#### If the UTR is empty

Say ‘Enter [whatever it is]’.

For example, ‘Enter your Self Assessment Unique Taxpayer Reference’.

#### If the UTR is in the wrong format

Say ‘Enter [whatever it is] in the correct format’.

For example, ‘Enter your partnership’s Self Assessment Unique Taxpayer Reference in the correct format’.

## Research

Research has shown that users often expect this kind of information to be pre-populated, especially when they have signed in. Research has also shown users:

- may not know what a UTR is
- need help to know what their UTR looks like
- need a specific error message so they know what went wrong
- find their UTR more easily when we provide help appropriate to the type of business

We need more research. If you have used Unique Taxpayer Reference, get in touch to share your research findings.

Discuss Unique Taxpayer Reference on GitHub
