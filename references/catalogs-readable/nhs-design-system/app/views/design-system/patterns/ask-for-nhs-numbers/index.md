## When to use the NHS number pattern

Follow this pattern when you need to ask for an NHS number.

Weigh up user and business needs and clinical risk in deciding whether to ask users for their NHS number. Asking users for their NHS number is the best way to identify a patient and minimise the risks of matching the wrong person but:

- users do not need to know their NHS number to get care
- some users do not know their number and cannot find it easily

Use this pattern if users are more likely to succeed in their journey by giving you their NHS number. Provide another route for users who cannot.

To minimise the risks of a wrong match, do not rely on an NHS number on its own.

## When not to use the NHS number pattern

Weigh up user and business needs and clinical risk. If users are more likely to succeed by providing other details instead of their NHS number, it may be better not to use this pattern.

Do not use this pattern if you need to digitally authenticate members of the public logging into a product or service. Use NHS login instead.

## How to use the NHS number pattern

There are 3 ways of asking users for their NHS number:

- single text input
- filter question before input
- filter question before input with a 3rd option

### Single text input

Use a single text input if the only way users can get the service is by entering their NHS number.

However, avoid building a service that relies on users entering their NHS number. If possible, give users another way to continue with their journey, and use a filter question instead.

If you have no other option and must use a single text input:

- label it "What is your NHS number?" or "Enter your NHS number"
- help users recognise their NHS number and know the correct details to enter, for example with hint text
- tell users where they can find their NHS number before they start the service, as well as during the journey

### Filter question before single text input

Use a filter question before a single text input if there is another way for users to continue without an NHS number.

Use a 2-option radio button that asks the user if they know their NHS number.

If users know their NHS number, direct them to a page that asks for it.

If users do not know their NHS number, direct them to a page that asks for the alternative details your service needs, for example postcode and date of birth. It may help to set expectations on the filter question page by telling users what details you will ask them for so they can complete their journey.

### Filter question before input with 3rd option

Some users may benefit from a 3rd option: "I'm not sure".

Only use this if:

- you can demonstrate a clear user need and business value
- your service can offer an alternative journey for "not sure" users

Do not use a 3rd option to signpost to general information about NHS numbers.

### How to build the NHS number pattern

When asking for an NHS number:

- use a text input that allows for spaces and other characters between numbers, as users will enter it in different ways (for example with dashes)
- allow at least 12 characters in your NHS number input
- check that the NHS number is valid by using a modulus 11 algorithm (explained on the NHS number page in the NHS Data Model and Dictionary)
- keep the NHS number on 1 line – if you use the NHS frontend library or prototype kit, use this HTML code to stop the number from breaking up over 2 lines: <span class="nhsuk-u-nowrap">999 123 4567</span>
- add the inputmode="numeric" attribute to your input so people can use a numeric keyboard on mobile browsers
- add <meta name="format-detection" content="telephone=no"> to your page to turn off automatic detection of possible phone numbers (including the NHS number) in Safari

### Help users find and recognise their NHS number

Explain where users can find their NHS number and what it looks like. Use hint text on the filter question page and the single text input page.

Users are more successful the earlier you mention that you will ask for their NHS number and where to find it. For example, explain on your service start page that having their NHS number is useful, but they do not need it.

You do not need your NHS number but entering it will give us the best chance of matching you to your NHS record. You can find your NHS number on an NHS letter, prescription or in the NHS App.

### Use the correct NHS number format

Write the NHS number as 3 groups of numbers, with a single space between them, like this: 999 123 4567.

We include an example NHS number in this pattern. 999 123 4567 is the preferred example number. If you include an example number, you must use a number that starts with 999 as these numbers are used for testing, not for real patients. Use the same number for all examples.

If you are displaying an NHS number a user has entered, show it in this format, not the way the user entered it.

Read more about how to format the NHS number in the A to Z of NHS health writing.

### Write clear error messages

Make sure you use clear error messages and error summaries when you ask users for their NHS number.

You should tell users if:

- they have included letters
- they have entered a number that is too short or too long (not including spaces)

You should check:

- if the user has entered a National Insurance number and tell them if they have
- if their NHS number is valid against a modulus 11 algorithm

## Matching patient data

If you're building products and services that need to access or manage patient demographic data, you must use the Personal Demographic Service (PDS). Read more about PDS .

## Research

Our research showed that many people know their NHS number, can find it quickly and would rather enter it than other details. But some users:

- do not know what their NHS number looks like
- cannot easily find it
- try to enter their National Insurance number or a Scottish CHI (Community Health Index) number
