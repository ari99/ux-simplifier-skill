## When to use select

The select component should only be used as a last resort in public-facing services because research shows that some users find selects very difficult to use.

## When not to use select

The select component allows users to choose an option from a long list. Before using the select component, try asking users other questions which will allow you to present them with fewer options.

Consider using a different solution, such as radios .

## How to use select

If you use the component for settings, you can make an option pre-selected by default when users first see it.

If you use the component for questions, do not pre-select any of the options in case it influences users' answers.

### Select with hint

You can add hint text to help the user understand the options and choose 1 of them.

### Error messages

Display an error message if the user has not selected an option.

Style error messages as shown in the example:

### Avoid adding functionality to allow selecting multiple options

The select component does not support selecting multiple options, as there's a history of poor usability and assistive technology support for <select multiple> . If you need to ask the user to pick more than 1 item from a list, it's almost always better to use another method, such as a list of checkboxes .

Read Select your poison (24 Accessibility) .

If you still decide to allow selecting multiple options, you must offer a way to do so without relying on click and drag movements or keyboard and mouse combination actions.

## Research

User research shows that some users struggle with the select component, especially people who use a keyboard to navigate and people with motor difficulties. The dropdown feature makes users work hard to see and understand their options and click the option they want.

### Known issues and gaps

Research shows that users can struggle with selects, particularly when users have:

- been unable to close the select
- tried to type into the select
- confused focused items with selected items
- tried to pinch zoom select options on smaller devices
- not understood that they can scroll down to see more items, or how to

Find out more in:

- a video of Alice Barlett talking about binning select tags , with examples of users struggling with selects
- a blog post on Asking for a date of birth (GOV.UK) , which shows an example where a text input is used over a select
