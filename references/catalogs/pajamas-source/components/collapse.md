---
name: Collapse
description: Collapse is used to keep pages focused on the overview of what the user can do.
---

Collapse is used to keep pages focused on the overview of what the user can do. Details and
additional actions are hidden in the fold, and can be opened if the user wants to interact with
those elements.

## Examples

```vue
<!-- live-example title="Collapse" -->
<script>
export default {
  data() {
    return { visible: false };
  },
  methods: {
    toggle() {
      this.visible = !this.visible;
    },
  },
};
</script>

<template>
  <div>
    <h1>Auto DevOps</h1>
    <gl-button
      class="gl-float-right"
      category="primary"
      @click="toggle"
      :aria-expanded="visible ? 'true' : 'false'"
      aria-controls="collapse-4"
    >
      {{ visible ? 'Collapse' : 'Expand' }}
    </gl-button>
    <gl-collapse :visible="visible" class="gl-mt-2" id="collapse-4">
      <span>
        Auto DevOps builds, tests, and deploys your application using a predefined CI/CD
        configuration, so details like these can stay hidden until a user asks for them.
      </span>
    </gl-collapse>
  </div>
</template>
```

## Code reference

### `v-model` support

The component's collapsed (visible) state can be set with `v-model` which binds internally to
the `visible` prop.

Note that when using `v-model` to control `<gl-collapse>`, the `aria-*` attributes are not
automatically placed on the trigger button. Specifically, you should add `aria-expanded` to
reflect the state of the target `<gl-collapse>` component, and `aria-controls` should be set
to the ID(s) of the target `<gl-collapse>` component(s).

```vue
<!-- live-example title="Collapse with v-model" -->
<script>
export default {
  data() {
    return {
      visible: true,
    };
  },
};
</script>

<template>
  <div>
    <gl-button
      :class="visible ? null : 'collapsed'"
      :aria-expanded="visible ? 'true' : 'false'"
      aria-controls="collapse-4"
      @click="visible = !visible"
    >
      {{ visible ? 'Hide' : 'Show' }} runner details
    </gl-button>
    <gl-collapse id="collapse-4" v-model="visible">
      <span>4 runners are assigned to this project: 3 online, 1 offline.</span>
    </gl-collapse>
  </div>
</template>
```

### Troubleshooting

When collapsing the container, padding on the collapse component causes
complications with the height calculations.
The result is a bit of jumpiness at the end of the collapse animation.

The quick solution is to bring the padding into an inner container, which
simplifies the height calculations and removes the jumpiness.

```vue
<!-- bad -->
<gl-collapse class="gl-p-3">
    <!-- content -->
</gl-collapse>

<!-- good -->
<gl-collapse>
    <div class="gl-p-3">
        <!-- content -->
    </div>
</gl-collapse>
```

### GlCollapse

<component-api component="GlCollapse"></component-api>
