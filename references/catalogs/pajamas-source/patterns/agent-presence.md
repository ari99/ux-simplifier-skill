---
name: Agent presence
summary: How to show that an agent did something on behalf of a person, and link it to the session that produced it.
extendedNotice:
  owners: group::agent execution
  contacts:
    - text: '#ux-ai-integration'
      url: 'https://gitlab.slack.com/channels/ux-ai-integration'
related:
  - /patterns/duo-agents-and-flows
  - /patterns/ai-human-interaction
  - /components/popover
  - /components/link
  - /components/avatar
---

Agents create work items, open merge requests, push commits, and post comments on behalf of people. Agent presence tells readers an agent did something, who set it off, and how to get to the session that produced it. Every new agent action follows this by default, rather than introducing its own pattern.

For how agents and flows start work and show progress, see [Agents and Flows](/patterns/duo-agents-and-flows).

Attribution comes from the **session**, not the identity. Every item an agent creates in a session records the session, and the session records who set it off, so every surface can show both the agent and the person.

Agent presence adds two things to a surface's existing author line, and changes nothing else:

- **The initiator clause**: who or what set the agent off.
- **The session link**: the way back to the session that did the work.

## When to use

Use agent presence anywhere an agent session created or changed something, including:

- Work item and merge request headers and lists
- Comments, discussion threads, and diff comments
- System notes in the activity timeline
- Commits and commit lists

To-do items and pipeline headers will follow this pattern too, once their layouts are designed.

## When not to use

- **The [GitLab Duo Chat](/patterns/duo-chat) panel** keeps its own patterns. Anything Chat creates outside the panel, like a work item, merge request, or comment, follows this pattern.
- **Actions with no session behind them**, like those of an internal bot user, show the plain author line, with no initiator clause or session link.

## Anatomy

| Part             | What it is                                                                                                                            | Built with                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Agent name       | The author. Styled like a human author on that surface, and links to the agent's AI Catalog entry when one exists.                    | `GlLink`, `GlAvatar` where the surface shows avatars, `GlTruncate` |
| Initiator clause | `on behalf of %{user}` for a person, or `triggered by %{trigger}` for an automation.                                                  | `GlSprintf`, `GlLink`                                              |
| Session link     | The [`session-ai`](/product-foundations/iconography-directory/?q=~session-ai) icon and the word `Session` in one link to the session. | `GlIcon`, `GlLink`                                                 |

## Order

Use one order everywhere. The initiator clause always follows the agent name, and `Session` always comes last:

`%{author} [on behalf of %{user}] [%{action} %{time}] · Session`

- The action and time keep their existing place and wording on each surface: `created %{time} by` in work item headers and in lists, `requested to merge` in merge request headers, `authored` on commits. Only the initiator clause and `Session` are added. For example, a work item header reads `created %{time} by %{author} on behalf of %{user} · Session`.
- The session link never leads, and never sits between the author and the initiator.
- On surfaces with an avatar, like comments and commits, separate `Session` from the row's other metadata with `GlIntersperse`, as the row already does.

**Exception: the system note that starts a session.** `Session` leads, because the note records the session starting, not something the agent did: `Session by %{agent} on behalf of %{user} started %{time}`. Use `triggered by %{trigger}` for automations. Don't add a trailing session link, and don't bold the agent name in this note.

## Guidelines

### The agent leads, the person is quiet

- Show the agent's display name, as in the AI Catalog. Never show the service account username, like `duo-developer-groupname`.
- Use the avatar from the agent's AI Catalog entry. When there isn't one, `GlAvatar` shows its default identicon.
- Style the agent name like a human author on that surface: bold and strong in headers, comments, and system notes, and plain in list rows. Don't bold it beyond a human author's treatment.
- Show the initiator clause as subtle text with a subtle link, and the session link as a subtle link. `Session` is a place to go, not another actor.
- Don't add an `Agent` [badge](/components/badge) after the name in lists, commit headers, or system notes. The badge belongs in the agent's user popover and profile page.
- Don't restyle a comment body to mark it as written by an agent.

### Always say who

- Repeat the initiator clause on every action in a session, not just the first. People arriving mid-history can't infer it from a note above, and unrelated activity may sit between the two.
- Use the person's `@handle` in the clause. Surfaces that already show a full name, like commits and the session popover, keep showing the full name.

### Links go to what they name

- The agent name links to its AI Catalog entry, the initiator to their profile, and `Session` to the session.
- When there's nothing to link to, like an agent with no catalog entry, an automation that can't be traced, or a deleted user, use plain text, not a dead link.
- Show the agent name as plain text when the reader can't open its catalog entry, for example because the entry is private to another project or group, or was disabled or removed after the work was done.
- Don't show the session link to people who can't open the session. The line still names the agent and the person, so the action doesn't read as unassisted.

### Initiator variants

| Case                                                     | What to show                                                                                                                       |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| A person started it                                      | `on behalf of @handle`, linked to their profile.                                                                                   |
| An automation started it, and the trigger is known       | `triggered by %{trigger}`, linked to its configuration where one is addressable. Treat it the same as a person, not as a fallback. |
| An automation started it, and the trigger isn't recorded | `triggered by an automation`, in plain text with no link. Never leave it out: an unattributed automation is still information.     |
| The initiator was deleted                                | `on behalf of a deleted user`, unlinked. Dropping the clause would make the action look unattributed.                              |
| The initiator was deactivated                            | `on behalf of @handle`, as for any other person. The account still exists and can be reactivated.                                  |
| No session behind the action                             | The plain author line, with no clause and no session link.                                                                         |

### The session link

- Don't show the session ID. It isn't meaningful to people, and inline it reads like a comment number or a version. It's visible once the session is open.
- When more than one session is behind an item, show `%d sessions`. The link opens the session panel filtered to them.
- Always show the icon with the word `Session`. The icon isn't an established symbol, so it can't carry the meaning alone.
- Use the icon at 16px regardless of the avatar size. The [`session-ai`](/product-foundations/iconography-directory/?q=~session-ai) icon is drawn on a 16px grid.
- The link opens what's most useful for the session's state: the live session while it's running, the failure point when it failed, the prompt when it needs input, and the session record otherwise.
- A session past its retention window isn't a separate state. The link still opens the session, which says its activity was deleted and keeps its metadata, like the initiator and time.

### Authorship by surface

On every surface except commits, the stored author is the person, so filters and compliance find their work. Each surface still shows the agent as the author and the person in the initiator clause, using its existing author vocabulary rather than adding a second one. Commits keep Git's author and committer fields, described below the table.

| Surface          | Primary                              | Secondary                                                | Name style                                        |
| ---------------- | ------------------------------------ | -------------------------------------------------------- | ------------------------------------------------- |
| Work item header | Agent, in `created by`               | Person: `on behalf of @handle`                           | Bold                                              |
| Work item list   | Agent, in the author slot            | Person: `on behalf of @handle`                           | Plain, as a subtle link                           |
| Merge requests   | Agent, in the actor line             | Person: `on behalf of @handle`                           | Bold in the header, plain in lists                |
| Commits          | Agent, as the Git author: `authored` | Person, as the Git committer: `and %{user} committed`    | Bold author in the commit detail, plain committer |
| Comments         | Agent, in the actor line             | Person: `on behalf of @handle`                           | Bold                                              |
| System notes     | Agent, leading the sentence          | Person, right after the agent, with `Session` at the end | Bold, except in the note that starts a session    |

Commits keep Git's own fields, because the author and committer can differ after rebases, squashes, and cherry-picks: `%{author} authored %{time} and %{committer} committed %{time} · Session`. When they're the same person, use one line: `%{author} authored %{time} · Session`. Commits don't use `on behalf of`.

### Session popover

Every session reference opens the same session [popover](/components/popover) on hover or focus. There's no separate [tooltip](/components/tooltip) or native hover text. The exceptions navigate directly instead: links to two or more sessions, session links inside another popover, like the commit popover, and the blame view, where sessions go through the commit popover.

- Build it like the work item and merge request popovers: the session title as the only link, then the session's state, then the agent and the person.
- Show people as an avatar and full name with no link, like the existing comment and commit popovers.
- Don't assume a session is finished. A running session can already have committed code.

### Truncation

As the container narrows, parts drop in a fixed order:

1. The initiator clause drops.
1. The agent name truncates with an ellipsis.

The session link never drops, truncates, or wraps. The note that starts a session follows the same order, with `Session` staying first.

## Accessible names and states

- Give the session link one accessible name on every surface: `Session by %{agent} on behalf of %{user}`, or `triggered by %{trigger}` for automations (`triggered by an automation` when the trigger isn't recorded), followed by the session's state, for example `, running`, `, needs input`, `, failed`, or `, canceled`. A completed session adds nothing.
- A link to more than one session uses its visible text, `%d sessions`, as its accessible name, since the sessions may have different agents and people.
- Show state in the popover and the accessible name, never with color alone.
- The popover opens on hover and on focus. <kbd>Tab</kbd> reaches its title, and <kbd>Esc</kbd> closes it.

## Content

- Compose the initiator clause with `GlSprintf`, never by concatenating strings, because word order changes across locales.
- Use `Session`, capitalized, as the link text. For more than one, use `%d sessions`, with `n__()` for the plural.
