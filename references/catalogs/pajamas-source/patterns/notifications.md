---
name: Notifications
summary: Recommendations for timely and relevant system-generated updates to keep users informed.
description: A notification is a user or system-generated update pushed to users.
extendedNotice:
  owners: group::project management
  contacts:
    - text: '#g_project-management on slack'
      url: 'https://gitlab.slack.com/channels/g_project-management'
---

Notifications from GitLab appear in three forms: email, the in-product To-Do List, and hotspots.

### Which to choose

- Use **email** when a user needs to be notified of an event outside the product.
- Use a **To-Do** when a user needs to take action on something within GitLab.
- Use a **hotspot** when new user or AI-agent-generated content is available at a specific UI control.

## Email notifications

You can view examples of all emails, organized by type, in either [GDK](https://docs.gitlab.com/ee/development/emails.html#mailer-previews) or in [Figma](https://www.figma.com/design/wRoOy8FwgL5f3uhEP0gMyv/Define-guidelines-for-notifications-Pajamas-%E2%80%A2-%231888?node-id=12307-26544&t=ctKNm5g1co2EWxZi-1).

<todo>Add image for email notifications.</todo>

### When to use

- When a user needs to be made aware of a system action.
- When another user is awaiting a response.
- When there is an important product update a user should be aware of.

### When not to use

- Sharing trivial details. Overburdening users with notifications is fatiguing and inhibits productivity, but also devalues the notification system as a whole.

### Behavior

Email notifications are generally linked to the events within GitLab that generated them, allowing users to quickly jump to the relevant context, and take action if needed.

### Content

Email notifications aim to keep users up-to-date about things happening within GitLab. Content of email and UI notifications is currently non-identical, though we are working to bring more parity between them.

### Configuration

What appears as an email notification should reflect a user's preferences for how and when they are contacted. Email notification settings are configured in user settings, under [/profile/notifications](https://gitlab.com/-/profile/notifications).

## To-Do notifications

A To-Do notification is an in-product alert that appears on the To-Do List, representing a small, actionable subset of GitLab notifications. Examples of current To-Do notifications are visible in [Figma](https://www.figma.com/design/uH0dVVB1PBdJ929KEiGqFf/Notifications?node-id=6977-111489&t=IdcDigotUwYmlbdv-1).

<todo>Add image for To-Do notifications.</todo>

### When to use

- When a user needs to take action on something within GitLab.
- When another user is awaiting a response within the product.

### When not to use

- Sharing trivial details. Overburdening users with notifications is fatiguing and inhibits productivity, but also devalues the notification system as a whole.

### Behavior

To-Do notifications are linked to the events within GitLab that generated them, allowing users to quickly jump to the relevant context and take action if needed.

### Content

To-Do notifications aim to keep users up-to-date about things happening within GitLab. Content of email and UI notifications is currently non-identical, though we are working to bring more parity between them.

### Configuration

In the future, users will be able to [customize](https://gitlab.com/gitlab-org/gitlab/-/issues/320912) what appears in their To-Do List.

## Hotspot

A hotspot is a non-interactive visual indicator that signals new user or AI-agent-generated content. It appears as a small dot anchored to a UI control — such as an avatar or button — that opens the related new content.

<todo>Add image for hotspot.</todo>

### When to use

- When new content has been added by a user or an AI agent and the user needs to be made aware of it.
- When the entry point to that new content is a persistent UI control, such as an avatar or a button.
- To draw attention to a new feature, when the control that gives access to it cannot carry a [badge](/components/badge) or an inline note. See [contextual discovery](/patterns/feature-discovery#contextual-discovery).

### When not to use

- For system-generated notifications unrelated to user or AI-agent activity, unless the hotspot marks a new feature (see [contextual discovery](/patterns/feature-discovery#contextual-discovery)). Consider using an email notification or a To-Do instead.
- As an interactive element. A hotspot is purely visual; the control it is anchored to should handle the interaction.
- On arbitrary content or text. Hotspots only attach to controls that directly open or navigate to the new content or feature.

### Behavior

A hotspot is a purely visual indicator — it cannot be clicked or interacted with directly. It is anchored to the control that provides access to the new content, and is automatically dismissed when the user opens that content.

### Content

Hotspots carry no text or label. The visual indicator alone is sufficient to signal that new content is available; the control it is attached to provides the necessary context. A discovery hotspot also needs an accessible description on its control. See [contextual discovery](/patterns/feature-discovery#contextual-discovery).
