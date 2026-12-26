## When to use the text input component

Use the text input component when you need users to enter text that's no longer than a single line, such as their name or phone number.

## When not to use the text input component

Do not use this component if you need users to enter longer answers that might span several lines. In this case, use the textarea component .

## How to use the text input component

### Give the text input a label

Give it a visible label. Do not use placeholder text for a label as it vanishes when users click on the text input.

Align labels above the text inputs they refer to. Labels should be short, direct and written in sentence case. Do not use colons at the end of labels.

#### If you're asking 1 question on the page

If you are asking just 1 question per page as we recommend, you can set the contents of the <label> as the page heading. This is good practice as it means that screen reader users will only hear the contents once.

Read more about how to make labels and legends headings on the GOV.UK Design System.

#### If you're asking more than 1 question on the page

If you're asking more than 1 question on the page, do not set the contents of the <label> as the page heading. Read more about asking multiple questions on question pages .

### Make text inputs the right size

Help users understand what they should enter by making text inputs the right size for the information you want them to give you.

By default, the width of text inputs is fluid and will fit the full width of the container they are placed into.

If you want to make the input smaller, you can either use a fixed width input, or use the width override classes to create a smaller, fluid width input .

#### Fixed width inputs

Use fixed width inputs for content that has a specific, known length. For example, postcode inputs should be postcode-sized and phone number inputs should be phone number-sized.

On fixed width inputs, the width will remain fixed on all screens unless it is wider than the viewport, in which case it will shrink to fit.

#### Fluid width inputs

Use the width override classes to reduce the width of an input in relation to its parent container, for example, to two-thirds.

Fluid width inputs will resize with the viewport.

### Using hint text

You can use hint text to give users help in context , so they understand what they need to enter. For example, use it to tell users where to find information or how you will use their data. Read more about hint text .

### Asking for numbers

#### Whole numbers

If you're asking the user to enter a whole number, set the inputmode attribute to numeric to use the numeric keypad on devices with on-screen keyboards.

You should also follow the GOV.UK Design System guidance and turn off HTML5 validation to prevent browsers from validating the pattern attribute.

The GOV.UK Design System has specific guidance on how to ask for:

- dates
- telephone numbers

#### Decimal numbers

The GOV.UK Design System has guidance on asking for decimal numbers .

### Codes and sequences

Help the user visually check the code they've typed is correct by slightly increasing the spacing between characters. Do this by adding the nhsuk-input--code class to the input to make the input text use a monospace font. This is important if you're asking the user to enter a code or sequence they're unlikely to remember, such as an NHS number , booking reference or security code.

You do not need to do this for memorable information, such as phone numbers and postcodes.

### Prefixes and suffixes

Use prefixes and suffixes to help users enter things like currencies and measurements.

Prefixes and suffixes are useful when there's a commonly understood symbol or abbreviation for the type of information you're asking for. Do not rely on prefixes or suffixes alone, because screen readers will not read them out.

If you need a specific type of information, say so in the input label or hint text as well. For example, put 'Cost, in pounds' in the input label and use the '£' symbol in the prefix.

Position prefixes and suffixes so that they're outside of their input. This is to avoid interfering with some browsers that might insert an icon into the input (for example to show or generate a password).

Some users may miss that the input already has a suffix or prefix, and enter a prefix or suffix into the input. Allow for this in your validation and do not show an error.

#### Text inputs with a prefix

#### Text inputs with a suffix

### Error messages

Style error messages like this.

#### If the input has a prefix or a suffix

Follow:

- our guidance on error messages
- GOV.UK guidance on error messages for text input

### Do not disable copy and paste

Users often need to copy and paste information into a text input, so do not stop them doing this.

## Research

If you've used text input, please share your user research findings.
