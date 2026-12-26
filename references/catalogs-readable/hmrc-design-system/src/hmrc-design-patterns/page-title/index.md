The page title is the text displayed in the browser tab. It is the <title> not the page heading or <h1> .

## When to use

Use a unique page title on every page.

## How it works

The page title can have up to 4 items separated by dashes. They are:

- the same <h1> as the page, unless it contains personally identifiable information
- section name, which you should only include if the service has more than one section
- service name
- GOV.UK (do not include ‘GOV.UK’ on internal services)

### Using the GOV.UK Prototype kit

Change your page title by updating the default page_title block on each page.

For pages that use HTML, edit the <title> on each page.

If the user makes an error, add ‘Error: ’ to the beginning of the title so screen readers read it out as soon as possible.

### Personally identifiable information

Do not include personally identifiable information in the page title.

Page titles can be exposed outside your service, including in:

- browser history and autocomplete, which can stay visible on shared computers even after someone signs out
- open browser tabs, window titles and synced browser accounts
- analytics packages and other monitoring tools

If the <h1> contains personally identifiable information, use a generic version in the page title instead. For example, if the <h1> is ‘What is Gordon’s date of birth?’, use ‘What is their date of birth?’ in the <title> .

## Research

This guidance is based on the format recommended by the Web Content Accessibility Guidelines. See Providing descriptive titles for web pages .

It is more accessible and is consistent with GOV.UK guidance pages.

All users will be able to use the title to know:

- what page they are on
- where that page is inside a service
- they are still on GOV.UK

We need more research. If you have used the page title, get in touch to share your research findings.

Discuss the page title on GitHub
