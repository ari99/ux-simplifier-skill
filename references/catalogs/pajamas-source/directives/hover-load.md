---
name: Hover Load
description: A Vue Directive to help with preloading resources when hovering over an element.
---

## Examples

```vue
<!-- live-example expanded title="Hover Load" -->
<script>
export default {
  data() {
    return {
      endpoint: 'some/endpoint',
      isPreloaded: false,
    };
  },
  methods: {
    handlePreload() {
      fetch(this.endpoint);
      this.isPreloaded = true;
    },
  },
};
</script>

<template>
  <div>
    <a :href="endpoint" v-hover-load="handlePreload"> Hover me to preload </a>
    <span>(Preloaded: {{ isPreloaded }})</span>
  </div>
</template>
```
