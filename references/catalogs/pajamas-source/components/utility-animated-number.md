---
name: Animated Number
description: Animated numbers provide a signifier that values are being changed.
extendedNotice:
  contactPreset: ux-designers-and-gitlab-ui
---

## Examples

```vue
<!-- live-example -->
<script>
export default {
  data() {
    return {
      updatedNumber: 100,
    };
  },
  methods: {
    updateNumber() {
      this.updatedNumber = Math.floor(Math.random() * 100);
    },
  },
};
</script>

<template>
  <div>
    <gl-animated-number :number="updatedNumber" :duration="1000" />
    <button @click="updateNumber">Update number</button>
  </div>
</template>
```

## Code reference

### GlAnimatedNumber

The animated number component can be used with or without decimal places. Decimal places will
not be rounded if chosen to be omitted.

<component-api component="GlAnimatedNumber"></component-api>
