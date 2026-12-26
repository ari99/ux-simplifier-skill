---
name: Agents and Flows
summary: How to design for work that agents and flows do for people, from starting it to showing what it did.
extendedNotice:
  owners: group::workflow catalog
  contacts:
    - text: '#ux-ai-integration'
      url: 'https://gitlab.slack.com/channels/ux-ai-integration'
related:
  - /patterns/ai-human-interaction
  - /patterns/agent-presence
  - /components/popover
  - /components/link
  - /components/avatar
  - /patterns/duo-calls-to-action
  - /patterns/duo-slash-commands
  - /patterns/duo-chat
---

Use this page when you design anything an agent or flow does for someone: how they start it, how they follow its progress, and how they see what it did.

GitLab Duo Agent Platform is in development, so this guidance is subject to change. For how agents and flows work today, see the [GitLab Duo Agent Platform documentation](https://docs.gitlab.com/user/duo_agent_platform/).

## Agents and flows

|                         | Agents                                   | Flows                                                     |
| ----------------------- | ---------------------------------------- | --------------------------------------------------------- |
| What it is              | An AI assistant that works with a person | One or more agents working through set steps              |
| Who steers              | The person, turn by turn                 | The flow, stopping at checkpoints for a person to approve |
| Where it usually starts | GitLab Duo Chat                          | A work item, a merge request, or an automation            |

The two overlap more and more: flows can include agents, and both can start from Chat. Either way, the work runs in a session, so design for the session, not the type.

### Choosing between them

- **Use an agent** when someone wants to talk a problem through and refine it as they go.
- **Use a flow** when work should run the same way every time, with little input after it starts.

## Starting work

- **Make the entry point clear.** Name what will run and what it will do before someone starts it.
- **Confirm it started.** Show that the work has begun where the person started it, and link to the session.
- **Say who started it.** When an automation starts the work instead of a person, say what triggered it. See [initiator variants](/patterns/agent-presence#initiator-variants).

## Showing progress and state

Show a session's state on each surface it touches. Use the same state names everywhere, and never show the session ID. Some surfaces still show older names, like `Awaiting input` and `Succeeded`. Use the names in this table in new designs.

| State       | Activity                                                                               | Session panel                                               | Sessions widget                    | Notifications                                                                                                   |
| ----------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Running     | A note that the session started, written as in [order](/patterns/agent-presence#order) | Live progress, step by step                                 | Running                            | None                                                                                                            |
| Needs input | Update the comment with what's needed and why, and mention the person                  | What's needed, with **Approve**, **Reject**, and **Modify** | Needs input, with a way to respond | A to-do and an email for the person whose approval is needed. Both clear when they respond or the session stops |
| Completed   | Update the comment with a summary and links to what was created                        | A summary and the full activity log                         | Completed                          | None. The session list shows it                                                                                 |
| Failed      | A note with what failed and what was done before it                                    | The error, what was done, and a way to retry                | Failed, with a way to review       | None. The session list and the Sessions widget show it                                                          |
| Canceled    | A note with who canceled it                                                            | Who canceled it and what was done before                    | Canceled                           | Clear the session's to-do, if there is one                                                                      |

- **Update, don't add.** When a flow posts a comment, update that comment as the work moves on, rather than posting new ones.
- **Checkpoints aren't pauses.** A flow stops at a checkpoint and waits for the person to approve, reject, or modify what it plans to do. Rejecting stops the flow.
- **Keep notifications quiet.** Only notify when someone needs to act. Finished and failed sessions show in the session list.
- **Session references open the [session popover](/patterns/agent-presence#session-popover).** Don't add a separate [tooltip](/components/tooltip).

## Agent presence

When an agent creates or changes something, show the agent, the person it acted for, and a link to the session. See [Agent presence](/patterns/agent-presence).

## External agents

External agents connect a model provider outside GitLab. Each provider has its own interaction model, so this guidance doesn't fully apply. When designing for one:

- Make it clear which provider is doing the work.
- Say what data the provider can see, and what it can change.
