---
name: Choosing a messaging pattern
summary: Decide which component or pattern to use to communicate with users, starting from the user's need rather than the component.
status: in-progress
related:
  - alert
  - banner
  - toast
  - broadcast-message
  - popover
  - tooltip
  - modal
  - /patterns/notifications
  - /patterns/feature-discovery
  - /patterns/contextual-help
  - /patterns/empty-states
  - /patterns/saving-and-feedback
---

GitLab has many ways to communicate with users: alerts, banners, toasts, popovers, tooltips, broadcast messages, empty states, and notifications. They are easy to confuse, and reaching for the wrong one is the main reason the product accumulates competing, low-value messages that users learn to ignore.

This page helps you choose. Start from what the user needs, not from a component you already have in mind, then work down the questions below.

## Account for what's already on the page

You are rarely working on a blank canvas. Before adding a message, look at what the page already carries, because much of it is outside your control and can compete with or stack on top of what you add:

- Instance headers and footers, which are custom text an administrator can set to appear on every page of their GitLab instance.
- Broadcast messages, which are instance-wide announcements such as maintenance windows or upgrade notices. Instance administrators create and control these, not product teams. See [broadcast message](/components/broadcast-message).
- Alerts and banners from other teams, which can render on the same page at the same time, often without coordination.

Any of these can take up space above or around the surface you are designing for, so the room and attention you think you have may already be claimed. Account for them before deciding whether and how to add another message.

## Find your component

<decision-tree tree="messaging"></decision-tree>

## How to choose

Two principles guide which pattern to use:

1. Every message competes for attention with everything else on the screen, so if a message has no action and no information the user needs at this time and in this view, don't show it.
2. Prefer the least disruptive option that does the job: if the user has to leave their task to receive a signal, the signal is usually in the wrong place.

Whatever you add, two rules always apply: only show a message to the users who can act on it, and give any time-limited message a plan for its own removal.

Work through these questions in order and stop at the first match. Once you land on a pattern, follow that component or pattern's own page for the specifics of variant, content, placement, lifecycle, and audience.

### 0. Does this message need to exist at all?

If there is no action for the user to take in this view and no information they need at this time and in this view, or the result is already obvious from the page, show nothing. When a message does need to exist, continue.

### 1. Is it the immediate result of an action the user just took in this view?

This covers confirmations: the user saved, created, deleted, copied, or changed something, and the result lands in the same view.

- If the result is already visible on the page, show nothing, or show an inline confirmed state on the control itself, such as a copy button that briefly shows a check. See [saving and feedback](/patterns/saving-and-feedback).
- If the user needs a follow-up action such as undo or retry, or the action was destructive or irreversible, keep the message in context with an inline [alert](/components/alert), or a [modal](/components/modal) for irreversible actions. Don't use a toast, which cannot hold actions accessibly.
- Otherwise, for a simple confirmation whose result is not visible, use a [toast](/components/toast).

### 2. Is it a system condition that needs attention?

This covers system-generated state: errors, warnings, something blocking the task, a live or updating status, or a threshold being crossed.

- Use an [alert](/components/alert). Choose the variant by severity, keep a blocking alert in place until the condition is resolved, give every error a clear recovery path, and use the information variant for live status.
  Threshold and condition cases, such as storage nearly full, compute almost exhausted, or a license expiring, belong in an alert today, and are strong candidates for a notification center if one exists in the future.

### 3. Is it asking the user for feedback?

This covers asking the user to tell you something: feedback on a feature or beta, a survey, or recruitment for research. A feedback request serves the product team, not the user, so never let it compete with the user's task.

- Put a link where the user already is, next to the feature the feedback is about, such as at the end of a panel or beside the feature's heading. The link text should say what the feedback is about, such as "Share feedback on the Board view", not "Feedback".
- If there isn't room for a visible link, such as in a compact card header that already holds a title and actions, put it in a [popover](/components/popover) the user opens from a clearly labeled trigger. Never open anything automatically to ask for feedback.
- Don't make it the primary call to action. Use a [link](/components/link), not a primary or secondary button.
- Don't interrupt the user to ask for feedback with a [banner](/components/banner), [alert](/components/alert), [toast](/components/toast), or [modal](/components/modal). Instead, offer a link they can choose to open. The link can then lead to a [form](/patterns/forms) or modal.
- Make sure every user who sees the link can open its destination. A confidential issue, or an issue on GitLab.com linked from a self-managed instance, can't be reached by everyone.
- Determine when the link will be live before you add it, for example, when the feature reaches general availability, and file a cleanup issue to remove it when it's no longer valid.
- If the ask covers an area rather than one feature, such as a survey about CI/CD or recruitment for research on merge requests, put the link on the main page for that area, such as the pipelines list. Don't attach a general ask to an unrelated feature to give it a place.

For feedback on AI-generated output, use [GitLab Duo feedback](/patterns/duo-feedback) instead.

### 4. Is it about discovering, adopting, or trying a feature?

This covers announcing a new feature, promoting a trial or upgrade, prompting first use, or telling the user a feature they already use has changed.

Prefer the least disruptive approach that works. A feature is discoverable when the user can see it, and understand what it does, at the point where it would help them. Nothing needs to point at it. The strongest option is often to add no notice at all and instead make the feature easy to find through normal use, such as surfacing it in the relevant [empty state](/patterns/empty-states). If that is not enough, add a contextual hint near where the feature is relevant (a badge, a short inline note, or a [popover](/components/popover)). Only then reach for a disruptive surface such as a [modal](/components/modal).

If you suspect low adoption is a discoverability problem, check funnel data before adding a message.

- Do users never get to the feature? It might be a navigation or findability problem, so a message near the feature won't help.
- Do users get there but leave? It might be a comprehension or value problem, so consider the feature's own copy or empty state before adding a cue.

- To get the user to try or adopt a feature, including a new capability that builds on something they already use, use [contextual discovery](/patterns/feature-discovery#contextual-discovery) where the gap is visible. For example, a report can say which scan types aren't enabled and offer a one-click path to turn one on.
- To guide first or multi-step use, use [onboarding](/patterns/feature-discovery#onboarding) patterns.
- To promote a trial or upgrade, use a [promo badge or promo button](/patterns/feature-discovery#promo-button-and-promo-badge) next to what the offer unlocks, shown only to users who are eligible.
- If a feature the user already uses has changed, use an [alert](/components/alert) only when they must act by a deadline. Otherwise put the notice where the change appears, in a badge, an inline note, or a popover.

A small dot on a control (a [hotspot](/patterns/notifications#hotspot)) serves two purposes. When it signals that new content is available, it is a [notifications](/patterns/notifications) pattern. When the control that gives access to a new feature cannot carry a [badge](/components/badge) or an inline note, a hotspot is also a [contextual discovery](/patterns/feature-discovery#contextual-discovery) trigger. For example, an icon-only button in a [button group](/components/button-group).

### 5. Is it explanation attached to a specific control, term, or element?

This covers supplemental explanation about a control, term, or element, such as defining a term that appears in the UI or explaining why something is in a particular state. It does not mean a form field's built-in description, which is part of the form itself rather than a separate message.

First ask whether the information belongs in the default copy. Often the right fix is clearer inline text rather than something the user has to trigger. If it is genuinely supplemental:

- For plain, short, non-interactive text, use a [tooltip](/components/tooltip). A tooltip cannot hold links, buttons, or other actions.
- For richer content, a link, an action, or a preview of related data such as a user card or an item preview, use a [popover](/components/popover). A popover can contain links, buttons, and other actions, but it must open on click, not on hover, focus, or page load, so keyboard and screen reader users can reliably reach what is inside.
- For reference content that is too long for a popover but that the user reads while working in the UI, use a [drawer](/components/drawer).
- When the content cannot fit in the available space, or the user needs to understand a concept in more depth, link to the documentation. Do this sparingly; see [contextual help and info](/patterns/contextual-help) for when it is appropriate and how to format the link.

Don't use an alert for contextual explanation. Alerts are for dynamic state, not for content that is always present.

### 6. Is it standing in for content that is not there yet?

Use an [empty state](/patterns/empty-states) when an area has no content yet: tell the user what belongs there and help them take the first step. If your real goal is to introduce or promote a feature, treat that as a [feature discovery](/patterns/feature-discovery) decision first.

### 7. Is it an event the user can catch up on later?

This covers asynchronous results and activity: a background job finished or failed, someone commented, mentioned the user, or requested a review, or an agent needs input.

Use [notifications](/patterns/notifications). Today that means the to-do list for actions the user needs to take, email for events including those outside the product, and the hotspot indicator for new content available at a specific control. A general-purpose in-product notification center does not exist yet, so do not design as though one is available. Where you have a choice about what to surface, remember that failures usually warrant more timely attention than successes.

### Still not sure?

If nothing above fits cleanly, what you are trying to communicate may be several things at once. Try splitting it into separate messages and running each one through these questions again; the right answer is often a different pattern for each part.

If you are still unsure, or nothing seems to fit, that may be a gap in this guidance. Come talk to the design system team in the [Pajamas design system Slack channel](https://gitlab.slack.com/channels/g_pajamas-design-system), and we will help you find the right pattern or work out whether something is missing.

## Use case reference

| Use case                                                                                  | Use this                                                                                           | Why                                                                      |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Nothing for the user to do or know                                                        | Show nothing                                                                                       | Every message has to earn its place                                      |
| Confirming an action whose result is already on the page                                  | Show nothing, or an inline state on the control                                                    | The result is self-evident, and an extra message can undercut trust      |
| Copying to the clipboard or a similar instant action                                      | Inline success state on the control                                                                | A check on the button confirms it without a separate message             |
| Confirming an action whose result is not visible, in the same view                        | [Toast](/components/toast)                                                                         | Transient, non-blocking, carries no actions                              |
| Confirmation that needs a follow-up action, or follows a destructive action               | Inline [alert](/components/alert), or [modal](/components/modal) for irreversible actions          | Toasts cannot hold actions accessibly                                    |
| Creating an item whose only link is in a closing modal                                    | Keep the modal open with a success state and link, or redirect to the item                         | Preserves the receipt the user needs                                     |
| An asynchronous job finished or failed                                                    | [Notifications](/patterns/notifications)                                                           | The user has moved on and catches up later                               |
| A long-running process is live or updating                                                | [Alert](/components/alert), information variant                                                    | Dynamic system status that persists as it changes                        |
| Error or failed operation, including form validation                                      | [Alert](/components/alert), danger or warning                                                      | System state needing attention, with a recovery path                     |
| Something blocks the task until the user resolves it                                      | [Alert](/components/alert)                                                                         | Stays until the condition clears                                         |
| A condition to know before it becomes a problem (storage, compute, license, subscription) | [Alert](/components/alert)                                                                         | System condition, and a notification-center candidate once one exists    |
| Asking for feedback, a survey response, or research participation                         | Link near the feature, or a [popover](/components/popover) the user opens                          | Serves the team, so it must never compete with the user's task           |
| Getting the user to try or adopt a feature                                                | [Contextual discovery](/patterns/feature-discovery#contextual-discovery)                           | A cue where the feature would help, not a broad announcement             |
| Promoting a trial or upgrade                                                              | [Promo badge or button](/patterns/feature-discovery#promo-button-and-promo-badge)                  | Next to what the offer unlocks, targeted, and time-limited               |
| Guiding first or multi-step use of a feature                                              | [Onboarding](/patterns/feature-discovery#onboarding)                                               | Short, contextual, and easy to opt out of                                |
| A feature the user already uses has changed                                               | [Alert](/components/alert) if action is needed by a deadline, otherwise least-disruptive awareness | Routing depends on whether the user must act                             |
| Explaining a control, field, or term in plain text                                        | [Tooltip](/components/tooltip)                                                                     | Short, non-interactive, supplemental                                     |
| Explaining with a link, or previewing related data                                        | [Popover](/components/popover)                                                                     | Richer or interactive content; must open on click                        |
| Longer reference content read alongside the task                                          | [Drawer](/components/drawer)                                                                       | Too long for a popover                                                   |
| Content that does not fit, or a concept needing more depth                                | Link to documentation                                                                              | Use sparingly; see [contextual help and info](/patterns/contextual-help) |
| A list, page, or feature with no content yet                                              | [Empty state](/patterns/empty-states)                                                              | Stands in for absent content                                             |
| New content available at a specific control                                               | Hotspot, a [notifications](/patterns/notifications) pattern                                        | Signals unread content, not a feature                                    |
| Activity on your work, or someone or an agent needs you                                   | [Notifications](/patterns/notifications)                                                           | Catch-up, not in-the-moment                                              |
