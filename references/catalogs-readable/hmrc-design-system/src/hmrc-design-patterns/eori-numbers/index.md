This pattern is used to check or ask for a user’s EORI number.

Check the content style guide for how to write about EORI numbers .

## When to use

Use this pattern when the user must enter an EORI number to use a service.

If there is a good reason to ask for an EORI number, but the user does not have to enter one, make it optional.

## When not to use

If there is no good reason to ask for an EORI number and the user does not have to enter one to use the service, do not ask for one.

## How it works

### Checking an EORI number

Include the EORI number in the question so the information is available upfront to all users.

### Asking for an EORI number

You can ask for the EORI number as the main heading or <h1> of the screen. It may be a question or statement.

Use a single text input and allow the user to enter the EORI type (for example, ‘GB’ or ‘XI’) and numbers. This can be with or without spaces, and using uppercase or lowercase letters. You should ignore any unwanted characters.

EORI numbers starting with:

- GB or XI are 14 characters long, for example GB123456123456
- EU country codes are 3-17 characters long, for example FR12345671234567

### Validating an EORI number

If you’re validating an EORI number at the end of a service, use the confirmation pages pattern . Otherwise, take the user to the next question.

If an EORI number is not valid, do not use the confirmation page pattern.

### Provide help

When asking for an EORI number always provide help in the form label, normal content or hint text that is as clear as possible. Show an example using the format ‘GB123456123456’.

Help may also include:

- a short explanation of what an EORI number is
- where the user can find it
- what it looks like

You can use an image that shows where it is on documents and letters.

Only use the details component to show a list of EU country codes. Do not use it to hide any other help, as users may:

- not know what an EORI number is
- need help to know what an EORI number looks like

### Error messages

Make sure errors follow the guidance about error messages in the GOV.UK Design System and have specific error messages for specific error states.

#### If the field is empty

Say ‘Enter your EORI number’.

#### If the country code is wrong

Say what the country code should be. For example: ‘Country code can only be XI or an EU country code’.

#### If there are too many or too few characters

Say ‘EORI number is too long’ or ‘EORI number is not long enough’.

## Research

We need more research. If you have used the EORI number pattern, get in touch to share your research findings.

Discuss the EORI number pattern on GitHub
