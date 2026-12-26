---
name: Form input group
description: A form input group allows prepending or appending content to text inputs.
---

## Examples

A `prepend` slot is typically a fixed prefix the user cannot change, such as the base URL a group path is appended to.

```vue
<!-- live-example title="Form input group" -->
<gl-form-group label="Group path" label-for="group-path">
  <gl-form-input-group id="group-path">
    <template #prepend>
      <gl-input-group-text>gitlab.com/</gl-input-group-text>
    </template>
  </gl-form-input-group>
</gl-form-group>
```

## Structure

<todo>Add structure image.</todo>

## Guidelines

<todo>Add guidelines.</todo>

### Appearance

<todo>Add appearance.</todo>

### Behavior

<todo>Add behavior.</todo>

### Accessibility

<todo>Add accessibility.</todo>

## Code reference

### Readonly input

Use `readonly` when users must not edit the value in the input field.

### Preselect the text to copy

Users can still select and copy the text of a `readonly` input manually. To select the whole value when a user clicks anywhere in the input field, set `select-on-click`.

The most common use in GitLab is a generated value the user needs to copy but not edit: a token, a registration command, or a clone URL. Combine `readonly` and `select-on-click` with a copy button in the `append` slot.

```vue
<!-- live-example title="Copyable value" -->
<script>
export default {
  data() {
    return {
      token: 'glpat-EXAMPLEtoken1234567890',
    };
  },
};
</script>

<template>
  <gl-form-group
    label="Personal access token"
    label-for="personal-access-token"
    label-description="Copy this token now. You will not be able to see it again."
  >
    <gl-form-input-group id="personal-access-token" :value="token" readonly select-on-click>
      <template #append>
        <gl-button v-gl-tooltip="'Copy token'" icon="copy-to-clipboard" aria-label="Copy token" />
      </template>
    </gl-form-input-group>
  </gl-form-group>
</template>
```

### GlFormInputGroup

The `GlFormInputGroup` component allows one to build more advanced text input fields than generic `GlFormInput` when one needs that flexibility. Basic usage of the component:

```vue
<!-- live-example title="Prepend and append text" -->
<gl-form-input-group>
  <template #prepend>
    <gl-input-group-text>Prepend</gl-input-group-text>
  </template>
  <template #append>
    <gl-input-group-text>Append</gl-input-group-text>
  </template>
</gl-form-input-group>
```

One can use any other component (custom or `<gl-*>`) in both slots or not to use the slots at all. In the latter, the component will fallback to simple `GlFormInput`.

<component-api component="GlFormInputGroup"></component-api>

### GlInputGroupText

GlInputGroupText components are used to add text to an input group.

<component-api component="GlInputGroupText"></component-api>
