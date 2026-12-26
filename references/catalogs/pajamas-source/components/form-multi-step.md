---
name: Multi-step form template
description: A multi-step form template is used to format a form with multiple steps.
related:
  - form-fields
extendedNotice:
  contactPreset: ux-designers-and-gitlab-ui
---

## Examples

```vue
<!-- live-example title="Multi-step form template" -->
<gl-multi-step-form-template title="Create new project" :current-step="1" :steps-total="2">
  <div
    class="gl-border gl-flex gl-min-h-13 gl-items-center gl-justify-center gl-rounded-lg gl-border-dashed gl-p-5"
  >
    <div class="gl-text-center">
      <code>#default</code>&nbsp;slot (for the main content of the step)
    </div>
  </div>
  <template #back>
    <div
      class="gl-border gl-flex gl-items-center gl-justify-center gl-rounded-lg gl-border-dashed gl-p-5"
    >
      <div class="gl-text-center"><code>#back</code>&nbsp;slot for a back button</div>
    </div>
  </template>
  <template #next>
    <div
      class="gl-border gl-flex gl-items-center gl-justify-center gl-rounded-lg gl-border-dashed gl-p-5"
    >
      <div class="gl-text-center"><code>#next</code>&nbsp;slot for a next button</div>
    </div>
  </template>
  <template #footer>
    <div
      class="gl-border gl-flex gl-min-h-13 gl-items-center gl-justify-center gl-rounded-lg gl-border-dashed gl-p-5"
    >
      <div class="gl-text-center">
        <code>#footer</code>&nbsp;slot (for form inputs/controls not specific to the current step)
      </div>
    </div>
  </template>
</gl-multi-step-form-template>
```

## Structure

<figure-img alt="Multi-step form template structure" label="Multi-step form template structure" src="/img/multi-step-form-template-structure.svg"></figure-img>

1. **Title**: Text that identifies the multi-step form.
1. **Step count and total**: Text showing the current step and total number of steps.
1. **Main step content area**: Container for the [form field](/components/form-fields) content of the current step.
1. **Back button area**: Container for a button to navigate to the previous step.
1. **Next button area**: Container for a button to navigate to the next step.
1. **Footer area** (optional): Container for additional inputs and controls related to the whole form but not the specific step.

## Guidelines

### When to use

- When users need to progress sequentially through multiple steps in a form.

### When not to use

- When a form has only a single step, or when step progression is non-linear, or when you need significant layout customization.

### Behavior

- The title should not change from step to step.
- If the current step number is passed, then the current step will be shown at the top of the template, below the title. In English, this is formatted as `Step n` where `n` is the number.
- If an optional total number of steps is passed, that will also be displayed, but only if a current page number is passed. The two numbers are formatted together in English as `Step n of x` where `n` is the current step and `x` is the total number of steps.
- Show the back button only when there is a previous step the user can navigate back to.
- Show the next button only when there is a next step the user can navigate to.

## Code reference

### Usage

Generally, the `GlMultiStepFormTemplate` component is wrapped in a `<form>` that places submit and cancel buttons outside of/below the templating component. This provides expected form behaviors while focus is on form fields inside a step.

### Slots

| Name      | Description                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------- |
| `default` | Used to render the main content of the current step.                                                          |
| `back`    | Used to render a back button, if the user can navigate back to a previous step.                               |
| `next`    | Used to render a next button, if the user can navigate forward to a next step.                                |
| `footer`  | Used to optionally render additional form input and control content that is not specific to the current step. |

A working step fills the default slot with form fields and puts a real button in `#next` and `#back`.

Keep the form submit button disabled until the last step. While the button is disabled, add an
`aria-describedby` attribute that points to an element with readable text that says what to do to
enable it.

```vue
<!-- live-example title="Two-step project form" -->
<script>
export default {
  data() {
    return {
      step: 1,
      name: '',
      visibility: 'private',
      visibilityOptions: [
        { value: 'private', text: 'Private' },
        { value: 'internal', text: 'Internal' },
        { value: 'public', text: 'Public' },
      ],
    };
  },
};
</script>

<template>
  <form @submit.prevent>
    <gl-multi-step-form-template title="Create new project" :current-step="step" :steps-total="2">
      <template v-if="step === 1">
        <gl-form-group label="Project name" label-for="project-name">
          <gl-form-input id="project-name" v-model="name" width="lg" />
        </gl-form-group>
        <gl-form-group label="Visibility level" label-for="project-visibility">
          <gl-form-select
            id="project-visibility"
            v-model="visibility"
            :options="visibilityOptions"
            class="gl-form-input-lg"
          />
        </gl-form-group>
      </template>
      <template v-else>
        <gl-form-group
          label="Project description"
          label-description="Supports Markdown."
          label-for="project-description"
          optional
        >
          <gl-form-textarea id="project-description" :rows="4" />
        </gl-form-group>
      </template>

      <template v-if="step > 1" #back>
        <gl-button @click="step -= 1">Go back</gl-button>
      </template>
      <template v-if="step < 2" #next>
        <gl-button category="primary" variant="confirm" @click="step += 1">Next step</gl-button>
      </template>
    </gl-multi-step-form-template>

    <div class="gl-mt-5 gl-flex gl-gap-3">
      <gl-button
        type="submit"
        variant="confirm"
        :disabled="step < 2"
        :aria-describedby="step < 2 ? 'create-project-help' : null"
      >
        Create project
      </gl-button>
      <gl-button>Cancel</gl-button>
    </div>
    <p v-if="step < 2" id="create-project-help" class="gl-sr-only">
      Complete the next step to create the project.
    </p>
  </form>
</template>
```

### GlMultiStepFormTemplate

<component-api component="GlMultiStepFormTemplate"></component-api>
