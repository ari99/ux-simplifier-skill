---
name: Toast
description: A toast displays a short system message as a result of a user's action.
related:
  - /patterns/choosing-a-messaging-pattern
  - alert
  - modal
  - popover
  - tooltip
  - /patterns/notifications
---

## Examples

```vue
<!-- live-example title="Toast" -->
<script>
export default {
  methods: {
    showToast() {
      this.$toast.show('This is the default toast.');
    },
  },
};
</script>
<template>
  <gl-button @click="showToast()">Show default toast</gl-button>
</template>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-139&mode=design)

## Structure

<figure-img alt="Numbered diagram of a toast structure" label="Toast structure" src="/img/toast-structure.svg"></figure-img>

1. **Container**: Wraps the content.
1. **Message**: Text content indicating the purpose and potential next steps.
1. **Action** (optional): A single text action is available, but not recommended because it creates [accessibility](#accessibility) barriers. Consider [alternative patterns](#guidelines) for actionable notifications.
1. **Dismiss button**: Removes the toast for a user.

## Guidelines

Not sure this is the right pattern? See [choosing a messaging pattern](/patterns/choosing-a-messaging-pattern) to compare the options.

### When to use

- Provide a contextual message based on a user's action in the same view the action took place.

A toast usually confirms that a mutation succeeded, and reports it in the same place when it fails.
Neither message needs an action, which keeps it clear of the
[accessibility problems](#accessibility) an action in a toast creates. This example's simulated
request fails about half the time, so select the button a few times to see both messages.

```vue
<!-- live-example title="After a mutation" -->
<script>
export default {
  methods: {
    async markAsDone() {
      try {
        await new Promise((resolve, reject) => {
          setTimeout(Math.random() < 0.5 ? resolve : reject, 300);
        });
        this.$toast.show('Marked as done.');
      } catch (error) {
        this.$toast.show('Could not mark as done. Try again.');
      }
    },
  },
};
</script>
<template>
  <gl-button @click="markAsDone">Mark as done</gl-button>
</template>
```

### When not to use

- If the message needs to carry an action, use something that can hold one: a [danger or warning alert](/components/alert#variants) for errors, a [modal](/components/modal) for irreversible actions, or a modal, [in-page alert](/components/alert#placement), or persistent contextual action when the user needs a follow-up such as `Undo` or `View details`.
- If the action runs in the background and completes later, use [notifications](/patterns/notifications) (the to-do list or email). If the message needs to survive a page refresh or arrive after the user navigates, use an [alert](/components/alert).
- If the result of the action is already visible on the page, or there's nothing for the user to do or be aware of, don't use a toast; the change itself confirms it.

### Behavior

- A toast appears with an ease-in animation from the bottom of the viewport after a user's action.
- A toast auto-dismisses after a short interval.
- A user can dismiss the toast by clicking the **Dismiss** icon button.

### Content

- The message should be a concise full sentence that ends with a period.

Long content still wraps to multiple lines once the toast reaches its max width.

```vue
<!-- live-example title="With long content" -->
<script>
export default {
  methods: {
    showToast() {
      this.$toast.show(
        'This is a toast with a long content and an action. Notice how the text wraps to multiple lines when the max-width is reached.',
      );
    },
  },
};
</script>
<template>
  <gl-button @click="showToast()">Show toast with a long content</gl-button>
</template>
```

### Placement

- Centered above all content at the bottom of the viewport for smaller breakpoints and bottom left of the viewport for larger breakpoints.
- Multiple toasts stack vertically from top to bottom with the oldest on top.

### Accessibility

- Auto-dismiss helps ensure that a toast works well for a screen reader or keyboard user, since they can listen to the announcement or continue navigating without needing to tab through many elements just to dismiss it.
- Avoid using actions in a toast. Because a toast is added at the end of the DOM, it can be difficult for a screen reader or keyboard user to reach it before the timer expires or without a significant number of tab stops. Without reliable focus management, a user also can’t easily return to their original place, which can create a loss of context. These challenges can make actions in a toast unreliable and inaccessible.

## Code reference

### GlToast

Toasts are used to display system messages. The messages are short and straightforward. It may
contain a dismiss button, and an action button depending on the situation.

#### Using the plugin

In order to use the plugin, it needs to be included in your application with `Vue.use`.

```js
// myApp.js

import { GlToastPlugin } from '@gitlab/ui';

// Note, this has to be done before `new Vue(...)`
Vue.use(GlToastPlugin);
```

Once included in your application, the toast plugin is globally available.

```js
// myComponent.vue

this.$toast.show('Hello GitLab!');
```

#### Using the mixin

To add the toast behavior to a specific component rather than all components
in the Vue application, or if you can't call `Vue.use` before the app is
created, use `GlToastMixin` instead.

```js
// myComponent.vue

import { GlToastMixin } from '@gitlab/ui';

export default {
  mixins: [GlToastMixin],
  methods: {
    onSave() {
      this.$toast.show('Changes saved.');
    },
  },
};
```

With the mixin, `$toast` is available only on the components that apply it, not on their children.

The plugin and the mixin can safely be combined: applying the mixin to a component in an
application that already installed the plugin is a no-op.

#### Return value

`this.$toast.show()` returns a toast object that can be used to dismiss the toast programmatically:

```js
const toast = this.$toast.show('Processing…');

// Later, dismiss it manually
toast.hide();
```

The returned object has the following shape:

| **Property** | **Type** | **Description**                                     |
| ------------ | -------- | --------------------------------------------------- |
| id           | String   | Unique identifier for the toast                     |
| hide         | Function | Call to dismiss the toast before auto-hide triggers |

#### Options

Below are the options you can pass to `this.$toast.show(message, options)`:

| **Option**    | **Type** | **Default** | **Description**                                                     |
| ------------- | -------- | ----------- | ------------------------------------------------------------------- |
| autoHideDelay | Number   | 5000        | Time in milliseconds before the toast auto-dismisses (minimum 1000) |
| action        | Object   | —           | Adds a single action to the toast (see below)                       |
| onComplete    | Function | null        | Called when the toast is hidden (auto-hide or programmatic)         |

#### Action option

The `action` object supports the following properties:

| **Property** | **Type** | **Description**                                                                               |
| ------------ | -------- | --------------------------------------------------------------------------------------------- |
| text         | String   | Label for the action                                                                          |
| onClick      | Function | Called when the action is clicked, receives `(event, toast)`                                  |
| href         | String   | If provided, renders the action as a link. Otherwise renders as a button with `role="button"` |

```js
// Action as a button
this.$toast.show('Item deleted.', {
  action: {
    text: 'Undo',
    onClick: () => { ... },
  },
});

// Action as a link
this.$toast.show('Merge request created.', {
  action: {
    text: 'View merge request',
    href: mergeRequestUrl,
  },
});
```

#### Auto-hide behavior

- Toasts auto-dismiss after `autoHideDelay` milliseconds (default: 5000, minimum: 1000).
- Hovering over a toast pauses the auto-hide timer. The timer resumes when the cursor leaves.
- Multiple toasts stack vertically, with the oldest on top.
