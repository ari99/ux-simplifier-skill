---
name: Feature discovery
summary: Introduce and promote new functionality, emphasizing user context, motivation, and value to ensure effective adoption.
extendedNotice:
  contactPreset: ux-designers
related:
  - banner
  - popover
  - drawer
  - button
  - /patterns/empty-states
---

New features can enhance the experience and unlock significant value for users. However, a user’s context plays a significant role in how they engage with new functionality. According to the [FOGG Behavior Model](https://behaviormodel.org/), three factors impact people's behavior with regards to completion of tasks:

1. Their ability to perform the task.
2. Their motivation for the task.
3. The prompt that triggers the behavior.

Prompts to trigger the desired behavior succeed when motivation and ability are high enough. We can improve a user's _ability_ to perform a task by guiding them using discovery patterns and boost their _motivation_ by clearly communicating the value of a task. Keeping these principles in mind helps us to improve both the experience and make it more likely that a user achieves their desired outcome.

## Feature discovery patterns

| Pattern              | Definition                                                                                                     | Examples                                                                                                                | Recommendation         |
| -------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Implicit discovery   | Features are discovered naturally as the user interacts with the interface, without overt prompts or guidance. | [Navigation sidebar](/patterns/navigation-sidebar), [empty states](/patterns/empty-states)                              | Preferred              |
| Contextual discovery | Features are highlighted in context, as the user reaches a point where the feature is relevant or useful.      | [Badge](/components/badge), [promo button](#promo-button-and-promo-badge), [promo badge](#promo-button-and-promo-badge) | Use with justification |
| Disruptive discovery | Features or information are presented in a way that interrupts the user’s flow.                                | [Modal](/components/modal); [banner](/components/banner) (use is on hold)                                               | Use rarely             |

### Implicit discovery

Implicit discovery patterns are the preferred approach to integrate features into the experience. Before you add feature discovery notices, explore solutions where the feature is not actively promoted. When the user can find features within the context of their existing tasks, they remain focused and are not overwhelmed. Ensure that the feature is introduced at the right moment, and that the call-to-action is clear and understood. This approach promotes long-term engagement with new features as the user organically builds an understanding of the product.

### Contextual discovery

Before you consider contextual discovery, you should explore solutions where the feature is not actively promoted (see [implicit discovery](#implicit-discovery)). Contextual notices are subtle UI elements that draw attention or explain a feature, such as additional text, a [badge](/components/badge), or an [icon](/product-foundations/iconography-directory). These notices should be positioned near the relevant context of the user’s task and avoid disrupting the user's workflow.

<figure-img alt="Under the button to create a project, a static notice shows that it's also possible to create a project with the command line." label="A static notice informs the user of an alternate way to use the feature." src="/img/create-project.svg"></figure-img>

Contextual notices can be helpful when a feature requires more guidance than a call-to-action alone. If needed, allow the user to access more details through progressive disclosure. Ensure the help content is visible but don't overwhelm the user with too much information at first, and offer more details only when they seek it.

<figure-img alt="A badge with the label 'New' is shown next to a button. When the user hovers on the button, a popover appears and explains the feature." label="Popover is shown upon button hover." src="/img/info-on-hover.svg"></figure-img>

Contextual notices usually name the feature directly, with a [badge](/components/badge) or an inline note. If the control that gives access to the feature cannot carry either, use a [hotspot](/patterns/notifications#hotspot): a small dot overlaid on the control. For example, a text badge distorts an icon-only button in a [button group](/components/button-group).

Activating the control dismisses the hotspot. A discovery hotspot follows the [promo element behavior](#promo-button-and-promo-badge): it appears once per user and dismisses itself after the expiration period (recommended: 30–90 days). Include that the feature is new in the control's accessible description, for example with `aria-describedby` pointing to visually hidden text.

Use contextual notices when implicit discovery doesn't suffice, for example:

- **Complex or novel features:** Features that the user is not familiar with and need additional information to encourage engagement.
- **Limited visibility:** When features are not noticed alongside competing actions and the user's previous mental models.

### Promo button and promo badge

To highlight a specific new or updated feature inline, use the promo button variant or place a promo badge near the relevant UI element. Use a **promo button** when the feature is something the user can directly interact with. Use a **promo badge** when the feature is not directly clickable, placing it near the relevant element instead.

<todo>Add image for promo button and promo badge.</todo>

#### When to use

- To highlight new features or significant updates that users should be aware of in their current workflow on a very specific element on the page.
  - "New: You can now add emojis to comments" (introducing new capability)
  - "Updated: The export menu now includes CSV format" (announcing enhancement)
- To guide users to unfamiliar UI patterns after a major redesign, interface change, or backend change that impacts the data shown.

#### When not to use

Use promo buttons and promo badges sparingly — they should be reserved for the most impactful feature announcements and changes. Whenever possible, limit a page to a single promo button or promo badge.

- For minor UI tweaks or cosmetic changes that don't affect functionality, avoid cluttering the interface with unnecessary promo elements.
- Consider if announcing the content with a promo button or promo badge is needed at all. In many cases the most helpful and [boring solution](https://handbook.gitlab.com/handbook/values/#boring-solutions), is to have the content inline and visible by default.
- When multiple features are launching simultaneously, limit promo elements to only the most impactful changes. Too many promo elements create visual noise and reduce effectiveness. Anything you add to the UI, you want to have high confidence that its messaging is relevant to the user at that moment, otherwise it's noise.

If more than one promo element would appear on the same page, combine them into a single element.

#### Behavior

- Clicking a promo badge opens a [drawer](/components/drawer) with a clear description and/or an onboarding experience. Do not show a drawer on page load.
- A promo badge is dismissed by clicking a button (including the close button) within the subsequent drawer.
- A promo button changes its variant from promo to its default variant when clicked.
- Each promo element appears once per user, then is permanently dismissed. It never reappears once acknowledged.
- Set an expiration period for unacknowledged promo elements (recommended: 30–90 days). Count the period from each user's first view of the element, not from its release date, so that users on a GitLab Self-Managed instance that upgrades late still get the full period. Promo elements automatically dismiss after this period, even if the user hasn't interacted with them. This prevents accumulation and ensures they remain meaningful signals rather than persistent noise.

#### Accessibility

When a promo element is visible:

- Focus can move to the next logical interactive element in the DOM.
- The content within is next in the reading order from the trigger element and not appended to the DOM.
- Promo element triggers should be `button[type="button"]`.
- Promo element triggers must have unique, accessible names.
- Promo element triggers must accept keyboard focus and respond to Enter and Spacebar keypresses.
- Promo elements should remember user preferences (for example, "Don't show me this message again").
- Promo elements should honor users' `prefers-reduced-motion` settings. Turn off animation if set to `true`.

### Disruptive discovery

Before you consider disruptive discovery, you should explore solutions where the feature is not actively promoted (see [implicit discovery](#implicit-discovery)). Disruptive notices, such as a [modal](/components/modal), are more noticeable than contextual notices. When a notice is disruptive and doesn't match the user's current context, it can have limited effectiveness, because the user feels it's irrelevant and dismisses it.

Don't add new [banners](/components/banner) while the component is on hold as part of the [banner cleanup initiative](https://gitlab.com/groups/gitlab-org/-/work_items/20604).

Use disruptive discovery when contextual discovery doesn't suffice, such as:

- **Critical notices:** When engagement is required from the user. For example, to comply with a policy in the organization.
- **User onboarding:** To guide a new user through essential features that they need to understand to use the product effectively.
- **Significant changes:** When functionality changed in a way that could confuse a user or alter their workflows, a prominent notice can clarify the changes.

Be mindful of what notices already exist in the user's workflow. Multiple prominent notices and alerts can overwhelm them and lead to desensitization to important messages.

## Onboarding

A well-designed onboarding process can be an effective way to introduce a user to a new feature, like _CI/CD setup_, or product stages, such as _adopt the Secure DevOps stage_. However, its primary goal is to showcase the value a user gains from these features and stages.

### Guidelines for onboarding experiences

- Identify the value that you're trying to give to the user and work backwards from that. Having a new feature that you want to showcase alone isn't a good reason for onboarding. What is the user-facing value of the new feature? How will they benefit from it?
- Provide a "No, thanks" option that allows users to opt out.

### Think about the user's context

The next step should be to think about the user's context. Where in the app are they? What are they doing? How familiar are they with what you want to show them? Do they have the ability to perform the task? Is their motivation high enough? If not, how will you improve their ability or increase their motivation? Where will you place the prompt so that it’s contextual?

### Patterns for initial prompts

The following patterns can be used as initial prompts to start the onboarding flows. Consult the intrusion level, pattern effectiveness, and recommendations for each one when deciding which to use.

| Pattern name    | Intrusion | Effectiveness | Notes and recommendations                                                                                                                                                                                       |
| --------------- | --------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Popover         | High      | High          | No major changes to the UI required. Use at the beginning or end, not in the middle, of a complex flow or task. Use to guide a user through different pages.                                                    |
| UI modification | Medium    | Medium        | Not a reusable component. Can be used in combination with others but generally requires significant changes to UI. For example, an empty pipeline widget when no pipeline is present on the merge request page. |
| Empty state     | Low       | High          | Empty states can be used as great starting points for onboarding flows. They’re not intrusive as there’s no content to show; they can give context, explain the value, and provide a CTA.                       |

### Recommendations for writing copy and providing context

Consider the following recommendations to make your initial prompts more effective and contextual.

- Always explain why the initial prompt is shown (for example, `You don’t have a pipeline to check the quality of your code, we can show you how to set it up quickly.`)
- What is the value that the user will get from it (for example, `It will make your code more secure and robust.`)
- Avoid generic CTA copy like `Let’s go` or `Show me how`. Use something that will tell the user what value they’ll get out of it so that even if they only scan through the copy of the prompt, they’ll still have a good idea of what it is they’re doing and what the result will be. Good example: `Secure your code`.

### Follow-up prompts

Sometimes, the onboarding flow will span across different pages. When that’s the case, use the [popover](/components/popover) component to keep a user on the right path. The popovers can be animated in with a short delay after the page has loaded to make sure that they’re noticed.

### How many steps?

When an onboarding flow expands across several steps (and possibly pages), try to aim for three steps. Five should be the maximum. If you think you need more, consider breaking it down into multiple and smaller flows. The more steps an onboarding flow has, the less likely it is that a user will complete it.
