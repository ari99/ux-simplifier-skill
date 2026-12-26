---
name: Design
summary: How product designers onboard to Pajamas, enable Figma libraries, and start using components.
---

## Prerequisites

- Access to the GitLab Figma organization. [Request access](https://handbook.gitlab.com/handbook/product/ux/how-we-work/figma-provisioning/#access-request-issues) (internal only) if you don't have it yet.
- Familiarity with Figma components, variants, and libraries.

## Ensure Pajamas libraries are enabled in your file

The Pajamas UI Kit is split across several Figma files that publish separate libraries:

- **Design tokens.** Design token implementation as variables in Figma, along with chromatic, theme, and brand color styles.
- **Component library.** The main file for design components used in Pajamas and all other files.
- **GitLab Product Icons.** The main file for product iconography.
- **GitLab Product Illustrations.** The main file for product illustrations.
- **Patterns and Page Templates.** Shared global resources that include components and design assets owned by feature teams, maintained in a shared space due to their wide usage.
- **Data Visualization.** Components, styles, and charts used within GitLab.
- **Annotations and utilities.** Shared resources to annotate and present Figma artifacts.

New design files come with design tokens, the component library, and product icons already enabled. Enable the remaining libraries as needed.

To enable additional libraries in your file, follow Figma's guide on [swapping and adding libraries](https://help.figma.com/hc/en-us/articles/360041051154-Guide-to-libraries-in-Figma#h_01HHN9HHAQCMKHMPB50AE9AASE). Once enabled, the libraries are available from the Assets panel.

<note>The Design System team maintains these libraries and updates them each milestone along with [release notes](/get-started/uik-release-notes). You don't need to manage updates manually as Figma notifies you when updates are available.</note>

## Use components

Once the libraries are enabled, you can browse and insert components, styles, and variables from the Assets panel. See Figma's guides on [components and instances](https://help.figma.com/hc/en-us/articles/360039150173-Create-and-insert-component-instances#assets-panel) and [component properties](https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties) for the mechanics of inserting components and configuring variants.

Before you use a component, read its guidelines to understand proper use.

## Best practices

- Insert components from the library instead of recreating them.
- Keep components attached so they stay in sync with library updates.
- Apply design tokens for color, typography, spacing, and border radius.
- Check your work in dark mode by switching the color variable mode in your file.

## For external contributors

If you're not a GitLab team member, use the publicly available design assets on the [GitLab Figma Community page](https://www.figma.com/@gitlab).

## Troubleshooting

### A component looks different from the product

Make sure your local libraries are up to date. Figma shows an update prompt in the Assets panel when a library changes. If the component still looks off, check for open issues or reach out in `#g_pajamas-design-system` on Slack.

### A library isn't showing up in my Assets panel

Confirm it's enabled in the Libraries dialog (see Figma's [guide to libraries](https://help.figma.com/hc/en-us/articles/360041051154-Guide-to-libraries-in-Figma)). If you don't see the libraries at all, you may not have access to the GitLab Figma organization.

### I found a bug or want to suggest a change

[Open an issue](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/work_items/new) on the design system project, or see the [contributing guide](/contribute/contributing) for proposing component changes.

## Resources

- Read [working with components](/get-started/uik-components) to learn how components are structured in the UI kit.
- See the [libraries](/get-started/uik-libraries) for information about managing library updates.
- Review [design tokens](/product-foundations/design-tokens) for color, typography, spacing, and border radius.
- Browse [all components](/components) for usage documentation.
- Ask a question in the `#g_pajamas-design-system` Slack channel.
