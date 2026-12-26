---
name: Token
description: A token represents a keyword used to add or filter objects.
related:
  - filter
  - badge
  - label
---

## Examples

```vue
<!-- live-example title="Interactive" -->
<gl-token>backend</gl-token>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-141&mode=design)

## Structure

<figure-img alt="Numbered diagram of a token structure" label="Token structure" src="/img/token-structure.svg"></figure-img>

1. **Container**: Wraps the content.
1. **Avatar** (optional): Prefixes the text for a user, project, or group.
1. **Text**: Represents the query.
1. **Remove button** (optional): Permanently removes the token.

## Guidelines

### When to use

- In a search query where the user is expected to include multiple queries.
- To represent dynamic user input in a [filter](/components/filter) and verify the input by converting the text into a token.
- Allow a user to manage, filter, and search in a compact area.

### When not to use

- If you need to categorize an object, use a [label](/components/label) instead.
- To highlight more generic object metadata that is system-generated, use a [badge](/components/badge) instead.

### Variants

- **Interactive**: Include a [`close` icon](/product-foundations/iconography-directory/?q=~close) at the end of the token. When enabled, a user can click the icon to remove the token from the set.
- **View-only**: Can't be removed.
- **Avatar**: When querying for a user, project, or group, an avatar token should be used. These can be either interactive or view-only.

```vue
<!-- live-example title="View-only" -->
<gl-token view-only>critical</gl-token>
```

### Placement

- A token can be positioned inline with the text cursor in a field, or in a stacked list.
- A token can wrap to a new row.

### Behavior

A token can be used to both add and filter content where:

- An input token adds content in the form of an attribute attached to another object.
- A filter token narrows down content and is attached to a qualifier. The [filter](/components/filter) inherits a filter token.

### Accessibility

The token selector's text input must have an accessible label. There are three ways to provide one:

1. **GlFormGroup** (preferred): Pass the **GlFormGroup** `label-for` string to **GlFormToken** `:text-input-attrs: { id: label-for-string }`. This is the recommended approach because the label is accessible for all users, and focuses the input on click and touch events.

   ```vue
   <!-- live-example title="Label via GlFormGroup" -->
   <script>
   export default {
     data() {
       return {
         dropdownItems: [
           {
             id: 1,
             name: 'Vue.js',
           },
           {
             id: 2,
             name: 'Ruby On Rails',
           },
         ],
         selectedTokens: [
           {
             id: 1,
             name: 'Vue.js',
           },
         ],
       };
     },
   };
   </script>

   <template>
     <gl-form-group label="Select topics" label-for="token-selector-input">
       <gl-token-selector
         v-model="selectedTokens"
         :dropdown-items="dropdownItems"
         :text-input-attrs="{ id: 'token-selector-input' }"
       />
     </gl-form-group>
   </template>
   ```

1. **aria-labelledby**: Set an ID on the text label element and pass the ID string to **GlFormToken** `aria-labelledby`. This establishes an accessible label, but it will not respond to click or touch events without a custom handler.

   ```vue
   <!-- live-example title="Label via aria-labelledby" -->
   <script>
   export default {
     data() {
       return {
         dropdownItems: [
           {
             id: 1,
             name: 'Vue.js',
           },
           {
             id: 2,
             name: 'Ruby On Rails',
           },
         ],
         selectedTokens: [
           {
             id: 1,
             name: 'Vue.js',
           },
         ],
       };
     },
   };
   </script>

   <template>
     <div class="gl-mb-5">
       <div id="token-selector-text-label" style="margin-bottom: 0.5rem;">
         <b>Select topics text label</b> <i>(not clickable)</i>
       </div>
       <gl-token-selector
         v-model="selectedTokens"
         :dropdown-items="dropdownItems"
         aria-labelledby="token-selector-text-label"
       />
     </div>
   </template>
   ```

1. **`aria-label`**: Provide an accessible label directly to the input when a visible label is not available.

   ```vue
   <!-- live-example title="Label via aria-label" -->
   <script>
   export default {
     data() {
       return {
         dropdownItems: [
           {
             id: 1,
             name: 'Vue.js',
           },
           {
             id: 2,
             name: 'Ruby On Rails',
           },
         ],
         selectedTokens: [
           {
             id: 1,
             name: 'Vue.js',
           },
         ],
       };
     },
   };
   </script>

   <template>
     <div class="gl-mb-5">
       <gl-token-selector
         v-model="selectedTokens"
         :dropdown-items="dropdownItems"
         aria-label="Select topics"
       />
     </div>
   </template>
   ```

Do not provide both `aria-label` and `aria-labelledby` on the same input. When both are present, `aria-labelledby` takes precedence and `aria-label` is ignored.

Write labels that provide context about what the token selector is for. For example, `Select work item assignees` is more helpful than `token selector`.

## Code reference

### GlToken

<component-api component="GlToken"></component-api>

### GlTokenSelector

Choose from a provided list of tokens or add a user defined token.

```vue
<!-- live-example title="Basic token selector" -->
<script>
export default {
  data() {
    return {
      selectedTokens: [
        {
          id: 1,
          name: 'Vue.js',
        },
      ],
    };
  },
};
</script>

<template>
  <div>
    <gl-token-selector
      v-model="selectedTokens"
      :dropdown-items="[
        {
          id: 1,
          name: 'Vue.js',
        },
        {
          id: 2,
          name: 'Ruby On Rails',
        },
        {
          id: 3,
          name: 'GraphQL',
        },
        {
          id: 4,
          name: 'Redis',
        },
      ]"
    />
    {{ selectedTokens }}
  </div>
</template>
```

#### User created tokens

This component allows for users to create their own tokens when configured to do so.
There are two props that support this functionality: `allowUserDefinedTokens` and `showAddNewAlways`.

`allowUserDefinedTokens` is required to enable the functionality

When set to `true` and a user's search text returns nothing,
they will be presented with an additional dropdown item `Add ...`
that takes their current search input and emits `@input`.
The parent component can then handle the event accordingly.

Additionally, there are scenarios where the user may want the ability to add a new token
even if some search results are returned. This functionality can be enabled by additionally
setting `showAddNewAlways` to `true`.
This will allow for the `Add ...` dropdown item to appear at all times
whenever a user has inputted text, regardless if results are found.

```vue
<template>
  <div>
    <gl-token-selector
      v-model="selectedTokens"
      :dropdown-items="dropdownItems"
      allow-user-defined-items
      show-add-new-always
      @input="onTokenUpdate"
    />
    {{ selectedTokens }}
  </div>
</template>
```

#### Selecting several tokens in a row

By default, the dropdown behaves differently depending on how a token is picked: selecting
with the <kbd>Enter</kbd> key closes the dropdown, while clicking an option keeps it open.
To keep the dropdown open consistently for both clicks and the <kbd>Enter</kbd> key so
users can pick several tokens in a row, set `keepOpenOnSelect` to `true`.

```vue
<template>
  <gl-token-selector v-model="selectedTokens" :dropdown-items="dropdownItems" keep-open-on-select />
</template>
```

<component-api component="GlTokenSelector"></component-api>
