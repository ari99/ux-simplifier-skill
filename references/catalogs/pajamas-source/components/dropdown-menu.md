---
name: Menu
status: experimental
description: A menu is a button that opens a panel of related settings, where a user checks one option in each group.
related:
  - dropdown-disclosure
  - dropdown-combobox
---

<warning title="Experimental">This component is an experiment. Its guidelines, API, and behavior might change.</warning>

## Examples

```vue
<!-- live-example title="Model and effort" height="560px" -->
<script>
const providers = [
  {
    text: 'Anthropic',
    options: [
      { text: 'Claude Opus 5.5', value: 'claude_opus_5_5', description: 'For complex work' },
      {
        text: 'Claude Sonnet 5.5',
        value: 'claude_sonnet_5_5',
        description: 'Balanced speed and quality',
      },
      {
        text: 'Claude Haiku 5.5',
        value: 'claude_haiku_5_5',
        description: 'Fastest for quick answers',
      },
      {
        text: 'Claude Haiku 4.5',
        value: 'claude_haiku_4_5_20251001',
        description: 'Previous generation',
      },
    ],
  },
  {
    text: 'Bedrock',
    options: [
      {
        text: 'Claude Sonnet 5.5',
        value: 'claude_sonnet_5_5_bedrock',
        description: 'Balanced speed and quality',
      },
      {
        text: 'Claude Haiku 5.5',
        value: 'claude_haiku_5_5_bedrock',
        description: 'Fastest for quick answers',
      },
      { text: 'Llama 4', value: 'llama_4_bedrock', description: 'Open weights' },
    ],
  },
  {
    text: 'Gemini Enterprise',
    options: [
      { text: 'Gemini 3 Pro', value: 'gemini_3_pro_vertex', description: 'For complex work' },
      {
        text: 'Gemini 3 Flash',
        value: 'gemini_3_flash_vertex',
        description: 'Fastest for quick answers',
      },
      {
        text: 'Claude Sonnet 5.5',
        value: 'claude_sonnet_5_5_vertex',
        description: 'Balanced speed and quality',
      },
    ],
  },
  {
    text: 'Fireworks',
    options: [
      { text: 'Llama 4', value: 'llama_4_fireworks', description: 'Open weights' },
      { text: 'Qwen 3', value: 'qwen_3_fireworks', description: 'Open weights' },
      { text: 'DeepSeek V4', value: 'deepseek_v4_fireworks', description: 'Open weights' },
    ],
  },
  {
    text: 'OpenAI',
    options: [
      { text: 'GPT-5', value: 'gpt_5', description: 'For complex work' },
      { text: 'GPT-5 mini', value: 'gpt_5_mini', description: 'Fastest for quick answers' },
    ],
  },
  {
    text: 'Custom',
    options: [
      {
        text: 'my-finetune-v2',
        value: 'gid://gitlab/Ai::SelfHostedModel/1',
        description: 'Self-hosted',
      },
    ],
  },
];

const auto = {
  text: 'Auto',
  value: 'auto',
  description: 'Picks the best model for each task',
  recommended: true,
};

const recent = [
  { text: 'DeepSeek V4', value: 'deepseek_v4_fireworks', description: 'Fireworks' },
  { text: 'Gemini 3 Pro', value: 'gemini_3_pro_vertex', description: 'Gemini Enterprise' },
  { text: 'Claude Sonnet 5.5', value: 'claude_sonnet_5_5_bedrock', description: 'Bedrock' },
];

const efforts = [
  { text: 'High', value: 'high', description: 'Thinks longer for harder tasks' },
  { text: 'Medium', value: 'medium', description: 'Balanced speed and depth' },
  { text: 'Low', value: 'low', description: 'Answers fastest' },
];

export default {
  data() {
    return {
      selected: { model: 'auto', effort: 'medium' },
      items: [
        { name: 'model', text: 'Auto', textSrOnly: true, items: [auto] },
        { name: 'model', text: 'Recent', items: recent },
        { name: 'model', text: 'Providers', items: providers },
        {
          name: 'effort',
          text: 'Settings',
          textSrOnly: true,
          items: [{ text: 'Effort', options: efforts }],
        },
      ],
    };
  },
};
</script>

<template>
  <gl-menu-dropdown v-model="selected" :items="items" toggle-text="Select a model">
    <template #list-item="{ item }">
      <span class="gl-flex gl-flex-col">
        <span class="gl-flex gl-items-center gl-gap-2">
          {{ item.text }} <gl-badge v-if="item.recommended" variant="info">Recommended</gl-badge>
        </span>
        <span
          v-if="item.description"
          class="gl-text-sm gl-text-subtle"
          :class="{ 'gl-mt-1': item.recommended }"
        >
          {{ item.description }}
        </span>
      </span>
    </template>
  </gl-menu-dropdown>
</template>
```

## Structure

1. **Button**: Triggers the panel to open or close.
1. **Group**: Options and branches under a heading. One option is checked per group.
1. **Option**: A choice, with a check mark when checked.
1. **Branch**: A parent of options, which opens in place of the root level. It shows its checked option below its name.
1. **Back**: The open branch's row. Returns to the root level.
1. **Header and footer** (optional): A title, and related actions.

## Guidelines

### When to use

- Use a menu to show two or more settings that apply to the same thing. Each setting is a group with one selected option. Selecting an option applies it immediately.
- Use a branch to group options under a parent.

### When not to use

- For links or navigation, use a [disclosure dropdown](/components/dropdown-disclosure). Links in a menu are announced as menu items, not links. Put a related link in the footer instead.
- To select a single value, or to search options, use a [combobox](/components/dropdown-combobox).
- In a [form](/patterns/forms), use a [select](/components/select), [radio group](/components/radio-button), or [toggle](/components/toggle).

### Behavior

- A branch opens in place of the root level, in the same panel, and hides the other items.
- Checking an option closes the menu. With `auto-close` set to `false`, the menu stays open, and checking an option in a branch returns to the root level.
- Closing the menu resets it to the root level.

### Content

- Name a group after the setting it changes. Visually hide the heading only when the group's options make it clear, such as a single Auto option.
- Put frequently used options in their own group at the root level. Groups with the same `name` share one checked option.

### Accessibility

- The menu follows the [WAI-ARIA Menu Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/). Options are `menuitemradio` items in a labelled `role="group"`. Branches are `menuitem` items with `aria-haspopup="menu"` and `aria-expanded`.
- An open branch's options are a `role="menu"` named by the branch. A branch is named by its text. A collapsed branch also shows its checked option, which screen readers announce with `Selected`, like `Effort Selected: Medium`.
- Drill-down branches aren't a WAI-ARIA pattern. Test changes to them with screen readers.
- In Safari with VoiceOver, <kbd>End</kbd> can move focus to the last item of the current group, not the last item of the menu. This is a VoiceOver bug, which also affects the [WAI-ARIA editor menubar example](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/examples/menubar-editor/).
- When focus moves into the menu, screen readers such as JAWS and NVDA switch from browse mode to focus mode. In focus mode, arrow keys move between menu items instead of reading the surrounding page, and the screen reader goes back to browse mode when the menu closes. Refer to the following section on keyboard interactions in focus mode.

#### Keyboard interactions

| Key                                                               | Behavior                                       |
| ----------------------------------------------------------------- | ---------------------------------------------- |
| <kbd>Enter</kbd>, <kbd>Space</kbd>, or <kbd>↓</kbd> on the button | Opens the menu and focuses the first item.     |
| <kbd>↓</kbd>, <kbd>↑</kbd>, <kbd>Home</kbd>, <kbd>End</kbd>       | Moves focus, skipping disabled options.        |
| <kbd>Enter</kbd> or <kbd>Space</kbd> on an option                 | Checks the option.                             |
| <kbd>→</kbd>, <kbd>Enter</kbd>, or <kbd>Space</kbd> on a branch   | Opens the branch.                              |
| <kbd>←</kbd> or <kbd>Esc</kbd> in a branch                        | Returns to the root level.                     |
| <kbd>Esc</kbd> at the root level                                  | Closes the menu.                               |
| A character key                                                   | Moves focus to the next item starting with it. |

## Code reference

The `items` prop takes groups (`{ name, text, textSrOnly, items }`) of
options (`{ text, value, disabled }`) and branches (`{ text, options }`). Bind `selected` with
`v-model`, as an object of the checked value of each group `name`, like
`{ model: 'claude_sonnet_5_5', effort: 'medium' }`. The `list-item` slot receives the `item` and its `group`.

### Icon-only menu

Icon-only menus must have an accessible name.
You can provide this with the combination of `toggleText` and `textSrOnly` props.

```vue
<!-- live-example title="Icon-only menu" height="320px" -->
<script>
const colorModes = [
  { text: 'Light', value: 'light' },
  { text: 'Dark', value: 'dark' },
  { text: 'Auto', value: 'auto' },
];

const themes = [
  { text: 'Indigo', value: 'indigo' },
  { text: 'Blue', value: 'blue' },
  { text: 'Green', value: 'green' },
  { text: 'Red', value: 'red' },
  { text: 'Neutral', value: 'neutral' },
];

const setting = (name, text, options) => ({
  name,
  text,
  textSrOnly: true,
  items: [{ text, options }],
});

export default {
  data() {
    return {
      selected: { colorMode: 'auto', theme: 'indigo' },
      items: [setting('colorMode', 'Color mode', colorModes), setting('theme', 'Theme', themes)],
    };
  },
};
</script>

<template>
  <gl-menu-dropdown
    v-model="selected"
    :items="items"
    icon="appearance"
    toggle-text="Appearance"
    category="tertiary"
    no-caret
    text-sr-only
  />
</template>
```

### Custom toggle

Override the default toggle button using the `#toggle` scoped slot. Use the `accessibilityAttributes` slot prop to make sure the component is accessible for keyboard and screen reader users. Bind all of it, including the `id`, to the button. The button names the menu, unless you set `header-text`, which names the menu instead.

```vue
<template #toggle="{ accessibilityAttributes }">
  <button v-bind="accessibilityAttributes">// Custom toggle details</button>
</template>
```

```vue
<!-- live-example title="Custom toggle" height="320px" -->
<script>
const colorModes = [
  { text: 'Light', value: 'light' },
  { text: 'Dark', value: 'dark' },
  { text: 'Auto', value: 'auto' },
];

const themes = [
  { text: 'Indigo', value: 'indigo' },
  { text: 'Blue', value: 'blue' },
  { text: 'Green', value: 'green' },
  { text: 'Red', value: 'red' },
  { text: 'Neutral', value: 'neutral' },
];

const setting = (name, text, options) => ({
  name,
  text,
  textSrOnly: true,
  items: [{ text, options }],
});

export default {
  data() {
    return {
      selected: { colorMode: 'auto', theme: 'indigo' },
      items: [setting('colorMode', 'Color mode', colorModes), setting('theme', 'Theme', themes)],
    };
  },
};
</script>

<template>
  <gl-menu-dropdown v-model="selected" :items="items">
    <template #toggle="{ accessibilityAttributes }">
      <gl-button category="tertiary" icon="appearance" v-bind="accessibilityAttributes">
        Appearance
      </gl-button>
    </template>
  </gl-menu-dropdown>
</template>
```

### GlMenuDropdown

<component-api component="GlMenuDropdown"></component-api>
