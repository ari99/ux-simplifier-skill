## When to use this component

A notification banner lets you tell the user about something that's not directly relevant to the thing they're trying to do on that page of the service.

There are 2 versions of the notification banner:

- the information banner (blue)
- the success banner (green)

Use the information banner to tell the user about:

- something that affects the service as a whole (such as delays in processing applications or planned downtime)
- something that affects them in particular (for example, an approaching deadline they need to meet)

Use the success banner to tell the user that something they've just done on a previous page was successful (for example, confirming that an email has been sent).

## When not to use this component

Use notification banners sparingly. There's evidence that people often miss banners. Using them too often is likely to make this problem worse. See Banner blindness revisited by Nielsen Norman Group .

Avoid showing more than 1 notification banner on the same page. Instead, combine the messages in a single notification banner. If the messages are too different to combine, decide which is your highest priority message and show that one.

If the information is directly relevant to the thing the user is doing on that page, put the information in the main page content instead. If it needs to stand out, use:

- inset text component
- warning callout

Do not use a notification banner to tell the user about validation errors. Use an error message component and error summary component instead.

Do not show a notification banner and an error summary component on the same page. Just show the error summary.

## How it works

Put the notification banner at top of the main container. If your page includes breadcrumbs or a back link, place it below these but before the h1 .

The notification banner should be the same width as the page's other content, such as components, headings and body text. For example, if the other content takes up two-thirds of the screen on desktop devices, then the notification banner should also take up two-thirds. Read about page layout .

Use role="region" and aria-labelledby="nhsuk-notification-banners-title" (with id="nhsuk-notification-banners-title" on <nhsuk-notification-banners__title> ) so that screen reader users can navigate to the notification banner.

### Notification banner headings

The notification banner starts with a heading like "Important" or "Success". This is usually an <h2> .

If you need a heading in the banner content, place it in <div class="nhsuk-notification-banner__content"> . It will normally be an <h3> .

Do not use a heading for single line notifications. You can apply the nhsuk-notification-banners__heading class to a paragraph to make it stand out.

## Using the information banner

Use an information banner to tell users about something that affects the service as a whole.

For example:

- in a service that lets the user apply for something, they might need to know that it's taking longer than usual to process applications
- in an account-type service, the user might need to know that the service will be down for scheduled maintenance

If your service is getting more demand than usual, check that you've set up "There is a problem with the service" pages and "Service unavailable" pages, and the wording is up to date. Use the patterns in the GOV.UK design system .

You can also use the information banner to tell users information about something that's happening elsewhere in the service. For example:

- in a case working system, the user might need to know that there are new cases waiting for their attention
- in an account-type service, you might need to tell the user that there's a deadline approaching or that a payment is overdue

## Using the success banner

Use a success banner to confirm an action on a previous page was successful. For example, for steps in a long journey or small repeated tasks.

Remove the success banner when the user moves to a new page.

When the user finishes an entire journey, for example, a service that lets the user register for a thing, use a confirmation page , instead of a success banner.

For long, complex services, use the task list component . You are unlikely to need a success banner on a page with a task list.

## Accessibility

To make notification banners accessible:

- use a heading like "Success" so that you're not relying on colour alone to convey meaning (to meet WCAG 2.2 success criterion 1.4.1 Use of colour )
- use the same heading for banners across a service so that you're identifying components that work in the same way consistently (to meet WCAG 2.2 success criterion 3.2.4 Consistent identification )
- the success banner includes role="alert" so the focus state shifts to the notification banner on page load.

## Research on this component

We need more research to understand:

- how common it is for users to miss important information in notification banners (including users of assistive technology, who might skip straight to the h1 )
- when it's helpful to allow users to dismiss notifications, and how to do this
