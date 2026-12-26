# SaaS UX Reference

Read only the sections relevant to capabilities actually present in the product. Do not load this entire file by default.

## Value loop and roles
Identify:

- who buys the product
- who creates the account
- who administers it
- who performs the core work
- who consumes the result
- what first value looks like
- what repeatable value looks like
- what event indicates meaningful activation
- what ongoing behavior supports retention

These may be different people. Do not design one generic journey if their goals and permissions differ.

State the value loop:

**User does [action] → product produces [result] → user understands [value] → next useful action becomes clear**

If the loop cannot be described simply, resolve that before adding onboarding or dashboard UI.

## Account and workspace concepts
Inventory exposed concepts:

- account
- user
- profile
- workspace
- organization
- team
- project
- environment
- client
- member
- role

For each ask:

- Does the user need to understand this now?
- Is it meaningfully different from another concept?
- Is the distinction based only on implementation?
- Can creation be automatic?
- Can it use the user's domain language?
- Can it remain hidden until a second instance exists?

Avoid forcing a first-time user to configure an empty workspace before understanding the product. When users have multiple contexts, make the current context and switching behavior obvious.

## Activation
Map every prerequisite between account creation and first value. Classify each:

- required now
- defaulted
- automated
- fulfilled with sample data
- deferred
- completed by someone else
- removed as redundant UI while preserving capability

Setup completion is not activation. Connecting an integration or inviting a teammate is not value unless it produces a meaningful result.

Prefer:

- a useful default workspace
- sample or demonstration data
- templates
- preconfigured recommendations
- one guided real task
- immediate feedback
- a visible first result

Avoid:

- long setup questionnaires
- feature tours
- mandatory invitations before value
- questions the product can answer later
- dashboards full of zeros without guidance

## Integrations and data readiness
For every integration or import explain:

- why the connection is useful
- what data will be accessed
- what permissions are requested
- whether data will be changed
- how long initial synchronization may take
- what the user can do while waiting
- how freshness and connection health are shown
- how to reconnect or recover
- what disconnecting will affect

Distinguish:

- connected
- authenticating
- syncing
- ready
- partially ready
- stale
- failed
- disconnected

Never present successful authentication as completed setup when required data is unavailable.

## Roles, permissions, and collaboration
For each role explain:

- what the person can accomplish
- what they cannot change
- when to choose the role

Use sensible defaults. Hide granular controls until genuinely needed.

When an action is unavailable:

- explain why
- identify who can perform it
- provide a direct next step where possible

Review invitation, acceptance, expired-link, removed-member, ownership-transfer, and last-administrator states. Do not require daily users to understand settings they cannot use.

## Plans, limits, and billing
Users should understand:

- their plan
- what it enables
- how usage is measured
- current usage
- approaching limits
- what happens at a limit
- when they will be charged
- what an upgrade changes
- what a downgrade changes and when
- how cancellation affects access and data

Use product language, not billing-system language. Do not expose price IDs, meter keys, entitlement flags, webhook states, or internal subscription statuses.

Place upgrade prompts at relevant moments without disguising them as product actions.

Never:

- hide cancellation
- manufacture urgency
- preselect expensive options deceptively
- reveal limits only after failure
- claim an action is free when it creates a charge
- obscure consequences in confirmation wording

## Entitlement and limit states
Where applicable, define:

- available
- approaching limit
- limit reached
- grace period
- payment problem
- downgraded
- restored

Each state explains:

1. what happened
2. what remains available
3. whether work and data are safe
4. who can resolve it
5. the clearest next action

Do not send every blocked user to a generic pricing page. Preserve access to existing work whenever policy permits, and distinguish read-only access from data loss.

## Lifecycle journeys
Audit applicable journeys:

- trial start, progress, ending, and conversion
- payment failure and recovery
- upgrade and downgrade
- cancellation and reactivation
- workspace deletion
- data export
- account deletion
- dormant-user return
- disconnected integration recovery

For each show timing, consequences, reversibility, retained data, and the next useful action. Cancellation and deletion are different.

## Ongoing value
The home experience should prioritize:

1. the next action needed to receive value
2. recent meaningful results
3. problems blocking value
4. progress toward the user's goal

Do not make the dashboard a feature catalog or undifferentiated metrics wall.

For mature accounts, shift from setup completion to outcomes, anomalies, opportunities, and recurring work. Remove onboarding checklists when they stop being useful.

## Measurement
Prefer measures connected to successful outcomes:

- time to first value
- activation completion
- time to repeatable value
- core workflow completion
- error and recovery rates
- invitation acceptance where collaboration is essential
- integration readiness and recovery
- support requests by journey
- retention linked to value-producing behavior

Balance conversion and upgrade metrics with:

- cancellation difficulty
- refund requests
- accidental upgrades
- support contacts
- user-reported trust

Do not call a journey successful merely because it increased clicks, invitations, or paid conversion.

## SaaS additions to the working brief
Add only applicable sections:

### SaaS value loop
- first value
- repeatable value
- activation event
- primary retained behavior

### Roles and journeys
- buyer
- account creator
- administrator
- daily user
- result consumer

### Account model
Show which account, workspace, organization, team, project, and role concepts should be kept, merged, hidden, renamed, or removed from the interface while preserving behavior.

### Setup dependencies
List each integration, import, invitation, permission, or configuration prerequisite and whether it is required, automated, defaulted, deferred, delegated, or removed from the setup path.

### Billing and entitlement states
Explain relevant plan, usage, limit, upgrade, downgrade, payment, cancellation, and reactivation experiences.

### Lifecycle risks
Identify confusing or unsafe states involving access, billing, permissions, deletion, and data retention.
