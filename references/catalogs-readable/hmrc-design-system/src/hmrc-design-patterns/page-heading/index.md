This pattern is the main heading of the current page, which lets the user know what information is being asked for or provided.

## When to use

Use a page heading on every page.

You can also include a section heading if it helps the user know where they are in a service. For example, in long services and those with more than one section.

## How it works

### Main heading

Every page must have a main heading coded as an <h1> .

### Section heading

If you use a section heading, you should add an <h2> above the <h1> with a visually hidden span. You should change or remove the visually hidden content to meet your users’ needs.

### Making labels and legends headings

#### Labels as page headings with subheadings

If your headings are also the label of a form input, add the <h2> above the form component.

#### Legends as page headings with subheadings

If your headings are within a form legend, add the <h2> above the forms fieldset.

We use this method rather than the GOV.UK ‘caption’ component as we believe it performs better for users of screen readers. This is because many screen reader users navigate the page using heading tags. This means:

- captions before the <h1> are often skipped
- captions nested within the <h1> can be repetitive

Beginning the page with an <h2> tag, although unusual, avoids these issues.

## Error messages

Error messages should be styled like this:

Make sure errors follow the guidance about error messages in the GOV.UK Design System and have specific error messages for specific error states.

## Research

The recommended code has been tested with screen reader users, assistive technologies, supported browsers and multiple device types. Research showed it:

- displayed as expected
- worked consistently across different assistive technologies
- helped users know where they were in the service
- did not distract users from their task

We need more research. If you have used the page heading and section heading, get in touch to share your research findings.

Discuss the page heading on GitHub

## Changes to this pattern

On 31 January 2023, this pattern replaced an older version . This was because the pattern did not work in all cases, like headings as labels and legends.
