---
name: Form group
description: Form group adds structure to forms.
---

## Examples

```vue
<!-- live-example title="Form group" -->
<gl-form-group
  label="Form group label"
  label-for="form-group-example"
  description="This is the form group description."
>
  <gl-form-input id="form-group-example" />
</gl-form-group>
```

## Structure

<todo>Add structure image.</todo>

## Guidelines

Use a form group to associate a label or legend, description, help text, and validation feedback with form controls. See the [forms pattern](/patterns/forms) for guidance on composing a form.

### Appearance

Form groups stack their label above the controls. Use `label-description` for text directly below the label and `description` for help text below the controls. Both have named slots for content that includes markup.

### Behavior

#### Labels and grouping

Set `label` to name the field, or use the `label` slot for custom content. For a single input, set `label-for` to the input's unique `id`, without a leading `#`. This renders a `<div>` containing a `<label>` associated with the input.

For multiple related controls, or checkbox and radio groups with their own input labels, omit `label-for`. The form group renders a `<fieldset>` with a `<legend>` naming the group. Each control still needs its own label. You can nest form groups to label individual fields within a related group:

```vue
<!-- live-example title="Related fields" -->
<gl-form-group label="Shipping address">
  <gl-form-group label="Street" label-for="shipping-street">
    <gl-form-input id="shipping-street" />
  </gl-form-group>
  <gl-form-group label="City" label-for="shipping-city">
    <gl-form-input id="shipping-city" />
  </gl-form-group>
</gl-form-group>
```

Set `optional` to append `(optional)` to the label, or customize it with `optional-text`. When using the `label` slot, include any optional suffix in the slot content yourself.

#### Disabled groups

The `disabled` prop disables native form controls inside the rendered `<fieldset>`. It has no effect when `label-for` is set, because the group renders a `<div>`. In that case, set `disabled` on the input itself.

#### Validation

Form groups in GitLab pair a label with an input and often description text below the label, and help text below the field, and a validation message that appears once the field is in an invalid state. Bind the same `state` to both the form group and the input so the message and the input styling stay in sync.

- `false`: Invalid. Provide `invalid-feedback` text explaining how to correct the input.
- `true`: Valid. Use `valid-feedback` only when a success message is useful.
- `null`: No validation state.

The `invalid-feedback` and `valid-feedback` slots support custom markup. Explicitly setting the group's `state` makes the corresponding feedback visible even when the input is nested in another component. Feedback appears below the controls and above help text, with `aria-live="assertive"`.

```vue
<!-- live-example title="Validated form fields" -->
<script>
const NAME_PATTERN = /^[a-zA-Z0-9_][a-zA-Z0-9_.+ -]*$/;

export default {
  data() {
    return {
      name: '',
      description: '',
      nameState: null,
    };
  },
  computed: {
    nameFeedback() {
      return this.name.length === 0
        ? 'Group name is required.'
        : 'Group name must start with a letter, digit, or underscore, and can contain only letters, digits, periods, plus signs, dashes, spaces, and underscores.';
    },
  },
  methods: {
    resetNameValidation() {
      this.nameState = null;
    },
    validateName() {
      this.nameState = NAME_PATTERN.test(this.name);
    },
  },
};
</script>

<template>
  <gl-form>
    <gl-form-group
      label="Group name"
      label-for="group-name"
      description="Must start with a letter, digit, or underscore."
      :invalid-feedback="nameFeedback"
      :state="nameState"
    >
      <gl-form-input
        id="group-name"
        v-model="name"
        width="lg"
        :state="nameState"
        @input="resetNameValidation"
        @blur="validateName"
      />
    </gl-form-group>

    <gl-form-group
      label="Group description"
      label-for="group-description"
      label-description="Supports Markdown. Shown on the group overview page."
      optional
    >
      <gl-form-textarea id="group-description" v-model="description" :rows="3" />
    </gl-form-group>

    <gl-button variant="confirm" @click="validateName">Create group</gl-button>
  </gl-form>
</template>
```

### Accessibility

Prefer a visible label. If the surrounding context already identifies the field visually, `label-sr-only` hides the label or legend while keeping its content available to screen readers, including the optional suffix and label description.

With `label-for`, the form group adds help text and the active validation feedback to the target control's `aria-describedby`, preserving existing references. The target must be inside the form group.

Without `label-for`, associate the help text and feedback with each control using `ariaDescribedby` from the scoped default slot:

```vue
<!-- live-example title="Group help text" -->
<gl-form-group
  #default="{ ariaDescribedby }"
  label="Notifications"
  description="Choose which updates to receive."
>
  <gl-form-checkbox :aria-describedby="ariaDescribedby">Issues</gl-form-checkbox>
  <gl-form-checkbox :aria-describedby="ariaDescribedby">Merge requests</gl-form-checkbox>
</gl-form-group>
```

## Code reference

### GlFormGroup

The default slot exposes `ariaDescribedby`, `descriptionId`, `id`, and `labelId`. These IDs reference the group's rendered elements and can be used to associate custom controls with them.

`label-class` accepts a string, array, or object of additional label classes. `label-size` accepts `sm` or `lg` to apply the corresponding Bootstrap label-size class; the default Pajamas label styling is recommended.

<component-api component="GlFormGroup"></component-api>
