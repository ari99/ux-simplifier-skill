---
name: Modal
description: A modal is used to reveal critical information, show information without losing context, or when the system requires a user response.
figma: https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/Pajamas-UI-Kit?node-id=425%3A129
related:
  - accordion
  - button
  - drawer
  - popover
  - toast
  - tooltip
---

## Examples

When nothing needs to happen beyond opening the modal, `v-gl-modal-directive` wires a trigger to a
`modal-id` without any state of your own.

```vue
<!-- live-example title="Modal" -->
<gl-button v-gl-modal-directive="'set-status-modal'" category="primary" variant="confirm">
  Edit status
</gl-button>
<gl-modal
  modal-id="set-status-modal"
  title="Set a status"
  :action-primary="{ text: 'Set status' }"
  :action-secondary="{ text: 'Remove status' }"
  :action-cancel="{ text: 'Cancel' }"
>
  <p>
    Your status is visible to everyone. It appears next to your name in comments, mentions, and on
    your profile.
  </p>
</gl-modal>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-129&mode=design)

## Structure

<figure-img alt="Numbered diagram of a modal structure" label="Modal structure" src="/img/modal-structure.svg"></figure-img>

1. **Dialog**: Modal dialog container.
1. **Title**: A short question or descriptive phrase that conveys an overview of the purpose.
1. **Dismissal**: Icon to dismiss the modal.
1. **Message**: Text content indicating the purpose and potential next steps.
1. **Actions** (optional): Buttons used to provide explicit action(s) the user can take to either remedy the modal or continue with a task.
1. **Backdrop**: Transparent overlay that covers the page content.

## Guidelines

### When to use

- Serve as a single purpose dedicated to completing the user's task.
- Reveal critical information without losing context.
- Require a user response from the system.
- Confirm a non-revertible destructive action.

### When not to use

- When content can be displayed inline. Utilize elements such as [popovers](/components/popover), [accordions](/components/accordion), or [drawers](/components/drawer) to present additional information while allowing the user to maintain focus on the page.
- If you need to deliver a brief, auto-expiring element for a user to consume while staying focused on their task, use a [toast](/components/toast) instead.
- For a significant amount of content, take the user to a different page to utilize space a modal can‘t provide.
- Consider alternative patterns such as non-modal dialogs or undo patterns to continue the system-user conversation while keeping the user focused on their task.

#### Inline alternative

For simple edits, consider inline editing:

<figure-img label="Inline editing before editing" src="/img/modal/inline-editing-1.svg"></figure-img>

The **Edit** button switches this row to edit mode, which uses form inputs to edit text fields:

<figure-img label="Inline editing during editing" src="/img/modal/inline-editing-2.svg"></figure-img>

### Sizes

- **Small**: A small modal is used for simple tasks with little content.
- **Medium (default)**: A medium modal is used for most use cases.
- **Large**: A large modal is used for wide content that might use tabs or a table or otherwise benefit from a wider container.

### Behavior

- Width scales down responsively when the page is narrower than the modal's max width.
- The height of the modal is determined by the content.
- Focus should be placed on the modal title (read the [accessibility](#accessibility) notes for details).
- Keyboard focus is contained in the modal while it remains open.
- A modal can be dismissed by:
  - Clicking on the **Close** button within it.
  - Clicking on a **Cancel** button (or similar) within it.
  - The <kbd>Esc</kbd> key being pressed.
  - Clicking outside of it.
- When dismissed, focus returns to the referring control.
- When a user creates something in a modal and the new item won't be visible in the view behind it, don't close the modal on a bare confirmation. Either keep the modal open with a success state and a link to what they created, or take them to the new item. Closing with only a [toast](/components/toast) leaves them with no way back to it.

#### Scrolling

- When modal content extends below the viewport, the viewport remains scrollable.
- If modal content exceeds the height of the viewport and impedes a user’s ability to maintain context or see important actions, the content within the modal can be made scrollable. However, this should be avoided, if possible, because doing so impacts the ability for [dropdowns](/components/dropdown-overview) and other popups ([tooltips](/components/tooltip) and [popovers](/components/popover)) to extend outside the boundary of the modal when necessary and to reposition as needed depending on available space.
- On small screens where content requires scrolling, consider opening the content in a new page instead.

```vue
<!-- live-example title="With scrolling content (use with caution)" -->
<template>
  <div>
    <gl-button v-gl-modal-directive="'modal-id'" category="primary" variant="confirm">
      View terms of service
    </gl-button>
    <gl-modal
      modal-id="modal-id"
      title="Terms of service"
      scrollable
      :action-primary="{ text: 'Accept terms' }"
      :action-cancel="{ text: 'Decline' }"
    >
      <p>
        These terms cover the Tanuki Inc platform. In this document, "Tanuki" means Tanuki Inc, and
        "you" means the person or organization holding the account. Tanuki Inc is a fictional
        company used for this example.
      </p>
      <p>Last updated on March 4, 2026.</p>
      <ol>
        <li>
          By creating an account or using the platform, you agree to these terms. If you're agreeing
          on behalf of an organization, you confirm that you're authorized to bind it.
        </li>
        <li>
          You must be at least 18 years old, or the age of majority where you live, to hold a Tanuki
          account.
        </li>
        <li>
          The information you give us when you register must be accurate, and you agree to keep it
          up to date.
        </li>
        <li>
          You're responsible for everything that happens under your account. To keep it secure:
          <ol>
            <li>Use a password you don't use anywhere else.</li>
            <li>Turn on two-factor authentication.</li>
            <li>Don't share your credentials or API tokens with anyone.</li>
            <li>Tell Tanuki within 48 hours if you believe your account has been accessed.</li>
          </ol>
        </li>
        <li>
          On an organization plan, the administrators you designate can add and remove members, and
          can see the activity of everyone in the organization.
        </li>
        <li>
          Each member of an organization needs a seat. Tanuki bills for the highest number of seats
          occupied during the billing period.
        </li>
        <li>
          You agree not to use the platform to do any of the following. Tanuki may remove content
          that breaks this section.
          <ol>
            <li>Break the law, or help anyone else break it.</li>
            <li>Send unsolicited bulk messages, or host content that does.</li>
            <li>Probe, scan, or overload Tanuki infrastructure.</li>
            <li>Circumvent usage limits, quotas, or access controls.</li>
            <li>Mine cryptocurrency on shared compute.</li>
            <li>Upload malware, or content that infringes someone else's rights.</li>
          </ol>
        </li>
        <li>
          You keep ownership of the content you upload. Nothing in these terms transfers your
          intellectual property to Tanuki.
        </li>
        <li>
          You grant Tanuki the license needed to store, copy, and display your content for the
          purpose of operating the platform. That license ends when you delete the content.
        </li>
        <li>
          If Tanuki receives a valid infringement claim about your content, it may be removed or
          disabled, and you'll be notified at the email address on the account.
        </li>
        <li>
          Tanuki grants you a non-exclusive, non-transferable license to use the platform. You may
          not resell it, or copy, decompile, or reverse engineer any part of it.
        </li>
        <li>
          If you send Tanuki feedback or feature ideas, Tanuki may act on them without owing you
          compensation or attribution.
        </li>
        <li>
          Free accounts come with usage limits that may change. Tanuki will announce a reduction at
          least 30 days before it takes effect.
        </li>
        <li>
          Paid plans are billed in advance for the subscription period you choose. Fees are
          non-refundable except where the law requires otherwise.
          <ol>
            <li>Monthly plans renew on the same day each month.</li>
            <li>Annual plans renew on the anniversary of the start date.</li>
            <li>You can turn off automatic renewal up to 24 hours before it runs.</li>
          </ol>
        </li>
        <li>
          Upgrades take effect immediately and are prorated for the rest of the period. Downgrades
          take effect at the start of the next period.
        </li>
        <li>
          Prices exclude tax. Tanuki adds sales tax, VAT, or GST where it applies, based on the
          billing address on the account.
        </li>
        <li>
          If a payment fails, Tanuki will retry it for up to 14 days and email you. Paid features
          may be suspended after that.
        </li>
        <li>
          Trials are for evaluation. Unless you cancel before the trial ends, the account converts
          to the paid plan you selected.
        </li>
        <li>
          Third-party integrations you connect are governed by their own terms. Tanuki isn't
          responsible for how they handle data you send them.
        </li>
        <li>
          API access is subject to published rate limits. Tanuki may throttle requests that affect
          other customers.
        </li>
        <li>
          Tanuki handles personal data as described in its privacy notice, which forms part of these
          terms.
        </li>
        <li>
          Your content is stored in the region you select when the account is created. The list of
          subprocessors is published, and you'll be notified 30 days before a new one is added.
        </li>
        <li>
          If Tanuki becomes aware of a security incident affecting your content, it will notify you
          without undue delay and describe what's known and what's being done.
        </li>
        <li>
          Tanuki aims for 99.9% monthly availability but doesn't guarantee it. Planned maintenance
          is announced in advance where possible.
        </li>
        <li>
          Support is provided at the level described for your plan, during the hours published for
          that plan.
        </li>
        <li>
          Features labeled beta or experimental may change or be withdrawn at any time, and they're
          excluded from the availability target.
        </li>
        <li>
          Tanuki may suspend or close an account that materially breaks these terms, and will
          explain why unless the law prevents it.
        </li>
        <li>
          You can cancel at any time from your account settings. Cancellation takes effect at the
          end of the current period.
        </li>
        <li>
          After an account closes, you have 30 days to export your content, after which it may be
          permanently deleted from active systems and from backups within a further 90 days.
        </li>
        <li>
          The platform is provided "as is", without warranty of any kind, express or implied,
          including the warranties of merchantability and fitness for a particular purpose.
        </li>
        <li>
          Tanuki's total liability for any claim relating to the platform is limited to the fees you
          paid in the 12 months before the claim arose.
        </li>
        <li>
          Neither party is liable for indirect, incidental, or consequential damages, including lost
          profits or lost data, even if it was warned they were possible.
        </li>
        <li>
          You agree to cover claims brought against Tanuki that arise from your content, or from
          your use of the platform in breach of these terms.
        </li>
        <li>
          Neither party is responsible for a delay or failure caused by something outside its
          reasonable control, such as a natural disaster, a strike, or a failure of the public
          internet.
        </li>
        <li>
          Tanuki may change these terms. Material changes are announced at least 30 days before they
          take effect, and continuing to use the platform means you accept them.
        </li>
        <li>
          These terms are governed by the laws of the State of California, and the courts of San
          Francisco County have exclusive jurisdiction.
        </li>
        <li>
          Before filing a claim, both parties agree to try to resolve the dispute informally for 30
          days after written notice.
        </li>
        <li>
          Notices go to the email address on the account. Keep it current, because a notice sent to
          a stale address still counts as delivered.
        </li>
        <li>
          You may not assign these terms without written consent. Tanuki may assign them in
          connection with a merger, acquisition, or sale of assets.
        </li>
        <li>
          These terms, together with the privacy notice and any order form, are the entire agreement
          between you and Tanuki, and replace any earlier drafts or discussions.
        </li>
        <li>
          If any provision is found unenforceable, it's limited to the minimum extent necessary and
          the rest stays in effect.
        </li>
        <li>Questions about these terms go to legal@tanuki.example.</li>
      </ol>
    </gl-modal>
  </div>
</template>
```

### Content

- The header is either a question, a descriptive phrase, or title. The header also contains the [`close` icon](/product-foundations/iconography-directory/?q=~close) in every instance.
- The content in the body should never be ambiguous and unclear. Strive to be as concise as possible and provide the user with specific information in regards to their task. Do not ask a vague question or pose a vague statement. Instead, explain what you are asking the user to do by using [UI text](/content/ui-text) that's straightforward and easy to understand.
- When a modal is triggered in contexts where multiple items may be visible simultaneously, such as side-by-side [panels](/product-foundations/layout#panel-based-layout), explicitly identify the item being acted on in the messaging. For example, prefer `Are you sure you want to delete the Q4 Planning epic?` over a generic `Are you sure you want to delete the epic?` to avoid ambiguity about what the action applies to.
- There should be no more than 3 actions and no fewer than 1. Actions should always be located within an action bar at the bottom of the modal. Button order and positioning should follow our [guidelines for buttons](/components/button).
- When labeling your actions, let the user know what will happen for each possible decision you are affording to them and be specific. For example, when asking the user to set their status, use `Set status` and `Remove status` instead of simply, `Save` and `Delete`.
- There should always be multiple ways to close/dismiss this type of modal, including allowing the user to click outside of the modal area or use the escape key. This is important as some modals can be tall and we want to avoid making the user scroll up to close a modal.
- Follow the [high severity destructive action](/patterns/destructive-actions#high-severity) guidance when the action is destructive or difficult to recover from.

A modal in GitLab is typically driven by component state so the parent can react to the result: bind
`:visible`, update it on `@change`, and handle `@primary` to run the action. Pass `variant: 'danger'`
through `action-primary.attributes` for a destructive action, and keep it disabled until the user has
confirmed.

```vue
<!-- live-example title="Destructive confirmation" -->
<script>
export default {
  confirmPhrase: 'gitlab-org/gitlab',
  data() {
    return {
      visible: false,
      userInput: '',
      deleting: false,
      deleted: false,
    };
  },
  computed: {
    actionPrimary() {
      return {
        text: 'Yes, delete project',
        attributes: {
          variant: 'danger',
          disabled: this.userInput !== this.$options.confirmPhrase,
          loading: this.deleting,
        },
      };
    },
    actionCancel() {
      return { text: 'Cancel' };
    },
  },
  methods: {
    onChange(visible) {
      this.visible = visible;
      if (!visible) this.userInput = '';
    },
    onPrimary(event) {
      event.preventDefault();
      this.deleting = true;

      setTimeout(() => {
        this.deleting = false;
        this.deleted = true;
        this.visible = false;
      }, 800);
    },
  },
};
</script>

<template>
  <div>
    <gl-button variant="danger" @click="visible = true">Delete project</gl-button>
    <p v-if="deleted" class="gl-mt-3 gl-mb-0 gl-text-subtle">Project scheduled for deletion.</p>

    <gl-modal
      modal-id="delete-project-modal"
      title="Delete project"
      size="sm"
      :visible="visible"
      :action-primary="actionPrimary"
      :action-cancel="actionCancel"
      @change="onChange"
      @primary="onPrimary"
    >
      <p>
        Deleting a project places it into a pending deletion state for 30 days, after which it is
        permanently removed along with its issues, merge requests, and pipelines.
      </p>
      <gl-form-group label-for="delete-confirm-input">
        <template #label>
          Enter the following to confirm:
          <code class="gl-whitespace-pre-wrap">{{ $options.confirmPhrase }}</code>
        </template>
        <gl-form-input id="delete-confirm-input" v-model="userInput" autocomplete="off" />
      </gl-form-group>
    </gl-modal>
  </div>
</template>
```

### Placement

- Opens on top of all other content with a transparent backdrop behind it.
- Top-aligned at the extra-small (xs) viewport size and otherwise vertically centered in the viewport.
- Horizontally centered in the viewport.

<figure-img alt="Diagram showing a modal positioned above all other page content" label="Modal in a layer above all other page content" src="/img/modal-position.svg"></figure-img>

### Accessibility

- A modal uses [`role="dialog"`](https://www.w3.org/TR/wai-aria-1.2/#dialog) to indicate that it's a descendant of the main window.
- Place focus on the modal title and reference it by using the `aria-labelledby` attribute on the dialog. Focusing on a button or form element within the modal can move a user past important contextual information or even scroll the start of the modal content out of view.
- If there's no content before a control, except for the title, then focus can be placed on the control.
- A modal must be labeled with `aria-label` or `aria-labelledby`.
- See the [WAI-ARIA Dialog (Modal) documentation](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) for more details.

## Code reference

### VModel

You can use the `v-model` directive to control the modal’s visibility. The `v-model`
directive interfaces with the `visible` property and the `@change` event.

### Deprecation Warning

We are deprecating the `modal-ok` and `modal-cancel` slots. We are also changing the way the
`modal-footer` slot content is populated. This is in order to align this component with the design
system.

The `modal-footer` slot should only be populated via props: `action-primary`, `action-secondary` and
`action-cancel`. These props allow you to handle how a primary, secondary and cancel button will
behave in the modals footer. The props receive an object as such:

```js
{
  text: 'Save Changes',
  attributes: {
    variant: 'confirm',
    disabled: this.someState,
    class: 'some-class',
    ...
  }
}
```

### Hiding the footer

Set `hide-footer` to render the modal without an action bar, for content that has nothing to
confirm, such as a help or reference dialog.

```vue
<!-- live-example title="Without actions" -->
<gl-button v-gl-modal-directive="'shortcuts-modal'">Keyboard shortcuts</gl-button>
<gl-modal modal-id="shortcuts-modal" title="Keyboard shortcuts" hide-footer>
  <p><kbd>/</kbd> Focus the search bar</p>
  <p><kbd>Shift</kbd> + <kbd>I</kbd> Go to your issues</p>
  <p><kbd>?</kbd> Show or hide the shortcut help</p>
</gl-modal>
```

### GlModal

<component-api component="GlModal"></component-api>

## Reference

- [Making Modal Windows Better For Everyone, again...](https://www.scottohara.me/blog/2016/09/07/revised-modal-window.html)
- [The current state of modal dialog accessibility](https://www.tpgi.com/the-current-state-of-modal-dialog-accessibility/)
- [What we learned from user testing of accessible client-side routing techniques with Fable Tech Labs](https://www.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing/)
- [Modal & Nonmodal Dialogs: When (& When Not) to Use Them](https://www.nngroup.com/articles/modal-nonmodal-dialog/)
