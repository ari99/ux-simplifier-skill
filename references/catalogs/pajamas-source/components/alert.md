---
name: Alert
description: An alert is a system generated, contextual, and timely message to a user that may or may not result from their action.
figma: https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/Pajamas-UI-Kit?node-id=425%3A1
related:
  - /patterns/choosing-a-messaging-pattern
  - broadcast-message
  - toast
---

## Examples

```vue
<!-- live-example title="Alert" resizable -->
<gl-alert
  title="Alert title"
  primary-button-text="Primary action"
  secondary-button-text="Secondary action"
>
  The alert message, with a <gl-link href="#">link to more information</gl-link>.
</gl-alert>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=95988-10021&mode=design)

## Structure

<figure-img alt="Numbered diagram of an alert structure" label="Alert structure" src="/img/alert-structure.svg"></figure-img>

1. **Container**: Wraps the content.
1. **Icon**: Supports the variant meaning.
   - [`error` icon](/product-foundations/iconography-directory/?q=~error) for error and danger alerts.
   - [`warning` icon](/product-foundations/iconography-directory/?q=~warning) for the warning alert.
   - [`check-circle` icon](/product-foundations/iconography-directory/?q=~check-circle) for the success alert.
   - [`information-o` icon](/product-foundations/iconography-directory/?q=~information-o) for the information alert.
   - [`bulb` icon](/product-foundations/iconography-directory/?q=~bulb) for the tip alert.
1. **Title** (optional): Conveys what event triggered the alert.
1. **Dismissal** (optional): Permanently removes the alert for a user.
1. **Message**: Text content indicating the purpose and potential next steps.
1. **Actions** (optional): Buttons used to provide explicit action(s) the user can take to either remedy the alert or continue with a task.

## Guidelines

Not sure this is the right pattern? See [choosing a messaging pattern](/patterns/choosing-a-messaging-pattern) to compare the options.

### When to use

An alert communicates dynamic system state that needs the user's attention. Use an alert to:

- Advise of a system-generated event or condition in the user's current context that needs attention, whether action is needed or it's important to know, including a condition to catch before it becomes a problem such as storage nearing its limit or an expiring license. Use the Danger or Warning variant according to severity, and tie the alert to the underlying condition so it clears when the condition does.
- Block or gate an action until the user resolves something, such as re-authenticating, verifying their email, or confirming their account before running pipelines. Keep the alert in place until the condition is resolved.
- Help users remedy errors, including form validation. Every error must offer a next step or recovery path; an error with no available action makes the product feel broken. See the [accessibility](#accessibility) section for more.

For live or in-progress status that changes as conditions change, use the Information variant; the content must be dynamic, not static. To reaffirm an asynchronous action that succeeded elsewhere and isn't visible in the current view, use the Success variant. See [variants](#variants).

### When not to use

- To promote a feature or announce something new, see [choosing a messaging pattern](/patterns/choosing-a-messaging-pattern#4-is-it-about-discovering-adopting-or-trying-a-feature) and [feature discovery](/patterns/feature-discovery).
- To ask for feedback, see [choosing a messaging pattern](/patterns/choosing-a-messaging-pattern#3-is-it-asking-the-user-for-feedback).
- To deliver an instance-level message from an admin to all users, use a [broadcast message](/components/broadcast-message).
- To confirm an action the user just took in the same view, use a [toast](/components/toast). If the result is already visible on the page, or there's nothing for the user to do or know, show nothing at all; a non-actionable FYI styled as an alert adds noise and can make the product feel buggy.
- If you need to display static documentation, warnings, or contextual information that's always present, use [contextual help and info](/patterns/contextual-help) patterns instead. These can be styled using [feedback and status](/product-foundations/design-tokens-using#choosing-between-feedback-and-status) utility classes. Alerts include focus management and semantic ARIA roles that are intended for dynamic notifications, not static content.
- To report background activity or completion the user doesn't need in context, such as a job finishing or a comment being added, prefer the to-do list, email, or a notification surface.

### Variants

Match the variant to the meaning of the message, not to how much attention you want to attract. A variant's color and icon encode its severity and category, and users rely on that consistency to gauge importance at a glance.

- Don't use the Warning or Danger variant for information that carries no risk and needs no action.
- Don't use the Success variant for anything other than confirming a successful outcome.
- Customize the copy, not the color or icon. Repurposing a variant's styling for a different category breaks the visual language users depend on.

#### Danger

Advise the user that their attention is needed to address or be aware of a critical issue that relates to the current context.

```vue
<!-- live-example title="Danger alert" -->
<gl-alert
  variant="danger"
  title="Could not connect to the Kubernetes cluster"
  primary-button-text="Retry connection"
>
  Check the cluster's API URL and certificate, then try again.
  <gl-link href="#">Troubleshoot cluster connections</gl-link>
</gl-alert>
```

#### Warning

Caution the user that their attention or action may be needed within the current context, but it may not be critical.

```vue
<!-- live-example title="Warning alert" -->
<gl-alert
  variant="warning"
  title="Subscription expiring on October 3"
  primary-button-text="Renew subscription"
  secondary-button-text="Remind me later"
>
  If you don't renew by October 17, this instance becomes read-only and paid features are turned
  off. <gl-link href="#">How do I renew my subscription?</gl-link>
</gl-alert>
```

#### Success

Reaffirm to the user that a prior action they have taken, often in a different location within the application, has been successful. Success alerts often do not have action buttons.

```vue
<!-- live-example title="Success alert" -->
<gl-alert variant="success" title="2FA setup complete">
  If you lose access to your 2FA method, use your <gl-link href="#">recovery codes</gl-link>.
</gl-alert>
```

#### Information

Provide supplemental information to the user in regards to the current context or action they are about to take. The content must be dynamic, not static.

```vue
<!-- live-example title="Information alert" -->
<gl-alert
  variant="info"
  title="Import in progress"
  primary-button-text="View import status"
  secondary-button-text="Learn more"
>
  Importing repositories, issues, and merge requests from GitHub. You can keep working while the
  import runs in the background.
</gl-alert>
```

#### Tip

Educate the user about new or unused features, and other useful information.

```vue
<!-- live-example title="Tip alert" -->
<gl-alert variant="tip" primary-button-text="Learn about branch rules">
  Edit branch protections, approval rules, and status checks from a single page.
</gl-alert>
```

### Behavior

- Permanently dismissible only when the alert relates to a user's individual instance and wasn't triggered by a system condition.
- Permanently dismissible when a task isn't blocked or if no action is required.
- A dismissed alert can reappear if an action or system event reproduces it.

### Audience and targeting

- Only show an alert to users who can act on it or are affected by it. Gate by role or context before rendering it. An alert shown to users who can't respond is noise.

### Lifecycle

- Condition-based alerts clear automatically when the underlying condition resolves.
- For a time-limited message, such as a change announcement, set an end condition and remove the alert when it passes rather than leaving it in place indefinitely.

### Content

- All copy within an alert should be short, actionable, and use clear language.
- Keep translations in mind when writing copy and follow [UI text](/content/ui-text) guidelines.

#### Title

- Be brief and keep it to a single line by using a sentence fragment.
- Avoid punctuation, like periods, commas, or semicolons.

#### Message

- Provide next steps, troubleshooting actions, or links to learn about or remedy the event that triggered the alert.
- For an error, state what went wrong and how to recover. Never present an error with no available next step.
- Avoid paraphrasing the title if one is included.
- Write as if the title was the first sentence of the message.
- Keep to one or two sentences when possible.
- Use sentence case and appropriate punctuation based on our [punctuation guidelines](/content/punctuation).

#### Actions

- Up to two actions can be used at a time.
- Primary action uses the [confirm button](/components/button#variants) variant.
- Secondary action uses the [default button](/components/button#variants) variant.
- Left aligned, except in right-to-left languages where they are right aligned and the order is the same. See [button alignment](/components/button#alignment) and [button order](/components/button#order) for more details.

### Placement

- **Global**: Impacts the entire experience, is always full-width, and is placed directly below the breadcrumb bar.
  <figure-img alt="Global alert position" label="Full-width danger alert" src="/img/alert-global.svg" width="332"></figure-img>
- **Page-level**: Appears near the top of a page, directly above a header section, and is restricted to the content container width, which can be either fixed or fluid, depending on a user’s preference.
  <figure-img alt="Page-level alert position" label="Page-level danger alert in the main content area with space above and below" src="/img/alert-page-level.svg" width="332"></figure-img>
- **In-page**: Within a section of the page when the message is specific to that content.
  <figure-img alt="In-page alert position" label="In-page danger alert contextually placed with space above and below" src="/img/alert-in-page.svg" width="332"></figure-img>

#### Sticky positioning

- Uses `position: sticky` to keep critical information in view as the page scrolls.
- Helpful when an alert is added without a page refresh and its position would otherwise be out of view.
- Usually is reserved for errors, as they need to be addressed by users.
- Only one sticky alert should be used at a time.

#### Multiple alerts

- Multiple alerts should be avoided if at all possible, but if necessary ensure the placement of each is in the same context as the content it relates to.
- When multiple alerts are present in the same location, order them from most to least severe.

### Accessibility

#### Informational announcements without required action

For a status update or confirmation that doesn't require user action, use an ARIA live region with `aria-live="polite"`. The live region container must exist in the DOM at page load for changes to be announced automatically.

```vue
<!-- This must exist in the initial HTML, before Vue mounts -->
<div aria-live="polite" aria-atomic="true"></div>
```

Screen readers will announce changes at the next natural break in narration without interrupting the user or moving focus.

**Note:** An alert in an ARIA live region is announced as a single text string, meaning headings, links, and other semantic elements within the alert will be read as plain text rather than being identified by their individual roles.

#### Informational announcements with required action

For an announcement that requires user action (such as `An error occurred while adding webhook. Try again.`), place the alert where it makes sense contextually and set keyboard focus on it. This ensures screen readers announce the alert, but be mindful that focus will move to the alert's location on the page.

#### Critical or time-sensitive announcements

For an urgent notification that requires immediate attention or action (such as a critical error), use both `aria-live="assertive"` and `role="alert"` on the container. Both attributes are typically needed for reliable announcement across screen readers. These announcements will interrupt screen reader narration even when added dynamically.

```vue
<div role="alert" aria-live="assertive" aria-atomic="true">
  <!-- Alert content -->
</div>
```

Consider also setting keyboard focus on critical alerts to allow users to interact with them immediately.

#### Heading level

The alert title renders as an `<h2>` by default. Use the `header-level` prop to set the appropriate heading level for the context where the alert is used, ensuring the page maintains a logical heading hierarchy ([WCAG 1.3.1](https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html)). For example, if the alert appears within a section that already has an `<h2>`, set `header-level` to `3`.

```vue
<gl-alert title="Something went wrong" :header-level="3"> Alert within an h2 section </gl-alert>
```

#### Additional considerations

- Use `aria-atomic="true"` when you want screen readers to announce the entire alert message, which is appropriate for most alerts. Use `aria-atomic="false"` (or omit the attribute, as this is the default) when only partial updates to the alert content should be announced, such as progress updates where only the changed portion needs to be read.
- If sticky positioning is used, the user must still be able to access and view focusable elements the alert may be covering.
- An alert is separate from, but complimentary to [validation](/patterns/forms#validation) error messages. In this way an alert announces that there are validation errors and links a user to each instance.

## Code reference

### Dismissible alerts

Alerts don't handle their own visibility, so it's the parent component's
responsbility to listen for the `dismiss` event and hide the alert in some way.
For example:

```vue
<script>
...
computed: {
  shouldShowAlert() {
    return !this.isAlertDismissed && this.someOtherCondition();
  },
},
...
</script>

<template>
  ...
  <gl-alert v-if="shouldShowAlert" @dismiss="isAlertDismissed = true">
    An important message
  </gl-alert>
  ...
</template>
```

### Sticky alerts

Any alert can use `position: sticky`, however it should be limited to critical alerts where keeping
the alert visually in context is necessary or when alerts are injected into a page and might
otherwise go unnoticed.

### Focus an alert

Alerts can be [focused](#informational-announcements-with-required-action) using their `focus` public method.

### GlAlert

<component-api component="GlAlert"></component-api>

### Pajamas::AlertComponent

<lookbook-viewer component="alert"></lookbook-viewer>
