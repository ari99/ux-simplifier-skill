---
name: Select
description: An HTML element, typically used in a form.
---

## Examples

```vue
<!-- live-example title="Select" -->
<gl-form-group label="Type" label-for="work-item-type">
  <gl-form-select
    id="work-item-type"
    value="issue"
    :options="[
      { value: 'issue', text: 'Issue' },
      { value: 'task', text: 'Task' },
      { value: 'epic', text: 'Epic' }
    ]"
  />
</gl-form-group>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=49840-75722&mode=design)

## Structure

<todo>Add structure image.</todo>

## Guidelines

### When to use

- To indicate a selection of a single item from a list of options.
- To present sort options when the sort order button isn't required (see the [sorting](/components/sorting) component for a comparison).

### When not to use

- If there are five or less options to select from or the user needs to easily see all of options, then consider using [radio buttons](/components/radio-button) instead.
- If more than one option can be selected, consider using [checkboxes](/components/checkbox) instead.
- If the option is a binary decision that takes immediate effect, consider using a [toggle](/components/toggle) instead.
- If selecting from a list of options outside of a [form](/patterns/forms) or for more complex interactions, then a combobox is preferred.

### Appearance

<todo>Add appearance.</todo>

### Behavior

<todo>Add behavior.</todo>

### Accessibility

- When using `GlFormGroup`, the `label` prop alone does not give the input an accessible name.
- The `label-for` prop must also be provided to give the input an accessible name.

#### Select with label

```vue
<!-- live-example title="With visible label" -->
<script>
export default {
  data() {
    return {
      options: [
        { value: '', text: 'Select a status', disabled: true },
        { value: 'open', text: 'Open' },
        { value: 'in-progress', text: 'In progress' },
        { value: 'blocked', text: 'Blocked' },
        { value: 'closed', text: 'Closed' },
      ],
      selected: '',
    };
  },
};
</script>

<template>
  <gl-form-group label="Issue status" label-for="issue-status">
    <gl-form-select id="issue-status" v-model="selected" :options="options" />
  </gl-form-group>
</template>
```

#### Select with hidden label

```vue
<!-- live-example title="With hidden label" -->
<script>
export default {
  data() {
    return {
      options: [
        { value: '', text: 'Select a status', disabled: true },
        { value: 'open', text: 'Open' },
        { value: 'in-progress', text: 'In progress' },
        { value: 'blocked', text: 'Blocked' },
        { value: 'closed', text: 'Closed' },
      ],
      selected: '',
    };
  },
};
</script>

<template>
  <gl-form-group label="Issue status" label-for="issue-status" label-sr-only>
    <gl-form-select id="issue-status" v-model="selected" :options="options" />
  </gl-form-group>
</template>
```

## Code reference

`GlFormSelect` is typically wrapped in a [`GlFormGroup`](/components/form-group), which supplies the label and layout.

```vue
<!-- live-example title="In a form group" -->
<script>
export default {
  data() {
    return {
      visibility: 'private',
      options: [
        { value: 'private', text: 'Private' },
        { value: 'internal', text: 'Internal' },
        { value: 'public', text: 'Public' },
      ],
    };
  },
};
</script>

<template>
  <gl-form-group
    label="Visibility level"
    label-for="project-visibility"
    label-description="Who can see this project."
  >
    <gl-form-select
      id="project-visibility"
      v-model="visibility"
      :options="options"
      class="gl-form-input-lg"
    />
  </gl-form-group>
</template>
```

### Options

Supply options with the `options` prop, as `<option>` and `<optgroup>` children in the default slot, or both.

#### Options prop

Each entry in `options` can be a string or an object with these fields:

- `value`: The value set on `v-model` when the option is selected. Can be a string, number, or simple object. Avoid complex types.
- `text`: The display text. If `value` is missing, `text` is used as the value.
- `disabled`: When `true`, the option can't be selected.

A string entry is used as both the `value` and the `text`. Strings and objects can be mixed in the same array.

```vue
<!-- live-example title="With options prop" -->
<script>
export default {
  data() {
    return {
      selected: 'Maintainer',
      options: [
        'Guest',
        'Reporter',
        'Developer',
        'Maintainer',
        { text: 'Owner', value: 'Owner', disabled: true },
      ],
    };
  },
};
</script>

<template>
  <gl-form-group label="Role" label-for="member-role">
    <gl-form-select id="member-role" v-model="selected" :options="options" />
  </gl-form-group>
</template>
```

#### Option groups

To group options, add an object with a `label` for the group's name and an `options` array.

```vue
<!-- live-example title="With option groups" -->
<script>
export default {
  data() {
    return {
      selected: 'main',
      options: [
        {
          label: 'Branches',
          options: [
            { value: 'main', text: 'main' },
            { value: 'feature', text: 'feature' },
          ],
        },
        {
          label: 'Tags',
          options: [
            { value: 'v2.0.0', text: 'v2.0.0' },
            { value: 'v1.0.0', text: 'v1.0.0', disabled: true },
          ],
        },
      ],
    };
  },
};
</script>

<template>
  <gl-form-group label="Target ref" label-for="target-ref">
    <gl-form-select id="target-ref" v-model="selected" :options="options" />
  </gl-form-group>
</template>
```

#### Option elements

Options can also be supplied as `<option>` and `<optgroup>` children. This is useful when each option needs its own markup, or when the list is rendered with `v-for`.

```vue
<!-- live-example title="With option elements" -->
<script>
export default {
  data() {
    return {
      keepN: 10,
      counts: [1, 5, 10, 25, 50, 100],
    };
  },
};
</script>

<template>
  <gl-form-group label="Number of tags to keep per image name" label-for="keep-n">
    <gl-form-select id="keep-n" v-model="keepN" class="gl-form-input-lg">
      <option v-for="count in counts" :key="count" :value="count">
        {{ count }} tags per image name
      </option>
    </gl-form-select>
  </gl-form-group>
</template>
```

#### Combining the options prop and option elements

Option elements in the default slot appear _after_ the options from the `options` prop. To place them _before_, use the `first` slot.

```vue
<!-- live-example title="Combining options prop and option elements" -->
<script>
export default {
  data() {
    return {
      selected: 'weekly',
      options: [
        { value: 'daily', text: 'Daily' },
        { value: 'weekly', text: 'Weekly' },
      ],
    };
  },
};
</script>

<template>
  <gl-form-group label="Cleanup frequency" label-for="cleanup-frequency">
    <gl-form-select id="cleanup-frequency" v-model="selected" :options="options">
      <template #first>
        <option value="never">Never</option>
      </template>
      <option value="monthly">Monthly</option>
    </gl-form-select>
  </gl-form-group>
</template>
```

#### Placeholder option

If the initial `v-model` value doesn't match any option, the select renders with nothing selected. On iOS, the user then can't select the first option, because no `change` event fires. Provide a disabled first option with an empty value instead.

```vue
<!-- live-example title="With placeholder option" -->
<script>
export default {
  data() {
    return {
      selected: '',
      options: ['Open', 'Closed'],
    };
  },
};
</script>

<template>
  <gl-form-group label="State" label-for="issue-state">
    <gl-form-select id="issue-state" v-model="selected" :options="options">
      <template #first>
        <option value="" disabled>Select a state</option>
      </template>
    </gl-form-select>
  </gl-form-group>
</template>
```

### Custom field names

To read option fields from other property names, set `value-field`, `text-field`, `disabled-field`, `label-field` (group name), or `options-field` (group options).

```vue
<!-- live-example title="With custom field names" -->
<script>
export default {
  data() {
    return {
      selected: 1,
      projects: [
        { id: 1, name: 'GitLab' },
        { id: 2, name: 'GitLab UI' },
        { id: 3, name: 'Archived project', archived: true },
      ],
    };
  },
};
</script>

<template>
  <gl-form-group label="Project" label-for="project">
    <gl-form-select
      id="project"
      v-model="selected"
      :options="projects"
      value-field="id"
      text-field="name"
      disabled-field="archived"
    />
  </gl-form-group>
</template>
```

### Multiple select support (deprecated)

> NOTE: Use [`<gl-collapsible-listbox>`](/components/dropdown-combobox) instead for selecting multiple values.

### Sizing

Set the maximum width of `<gl-form-select>` with the `width` prop, as with `<gl-form-input>`. The available sizes are:

- `xs`
- `sm`
- `md`
- `lg`
- `xl`
- unset or `null`

By default `<gl-form-select>` will occupy the full width of the container that
it appears in.

### Autofocus

When the `autofocus` prop is set on `<gl-form-select>`, the select will be auto-focused when it is
inserted (i.e. **mounted**) into the document or re-activated when inside a Vue `<keep-alive>`
component. Note that this prop **does not** set the `autofocus` attribute on the select, nor can it
tell when the select becomes visible.

### Contextual states

`<gl-form-select>` includes validation styles for `valid` and `invalid` states.

Generally speaking, you'll want to use a particular state for specific types of feedback:

- `false` (denotes invalid state) is great for when there's a blocking or required field. A user
  must fill in this field properly to submit the form.
- `true` (denotes valid state) is ideal for situations when you have per-field validation throughout
  a form and want to encourage a user through the rest of the fields.
- `null` Displays no validation state (neither valid nor invalid)

To apply one of the contextual states on `<gl-form-select>`, set the `state` prop to `false`
(for invalid), `true` (for valid), or `null` (no validation state).

#### Conveying contextual validation state to assistive technologies and colorblind users

Using these contextual states to denote the state of a form control only provides a visual,
color-based indication, which will not be conveyed to users of assistive technologies - such as
screen readers - or to colorblind users.

Ensure that an alternative indication of state is also provided. For instance, you could include a
hint about state in the form control's `<label>` text itself, or by providing an additional help
text block (via `<gl-form-group>`). Specifically for assistive technologies,
invalid selects get an `aria-invalid="true"` attribute (see below).

#### ARIA `aria-invalid` attribute

When `state` is `false`, `<gl-form-select>` sets `aria-invalid="true"` on the select automatically.
Setting the `aria-invalid` prop as well isn't necessary.

To mark the select as invalid for assistive technologies without applying the visual invalid state,
set the `aria-invalid` prop to `true` and leave `state` unset.

### GlFormSelect

<component-api component="GlFormSelect"></component-api>
