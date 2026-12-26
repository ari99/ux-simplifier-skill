---
name: Intersection Observer
description: This intersection observer component is an invisible watcher that emits events when it appears and dissapears from view.
---

## Examples

```vue
<!-- live-example -->
<script>
export default {
  data() {
    return {
      isInView: false,
    };
  },
  computed: {
    visibility() {
      return this.isInView ? 'The observer is in view' : 'The observer is not in view';
    },
  },
  methods: {
    appear() {
      this.isInView = true;
    },
    disappear() {
      this.isInView = false;
    },
  },
};
</script>

<template>
  <div style="height: 200px; overflow-y: scroll">
    <h1>{{ visibility }}</h1>
    <p>This one is a hard one to demonstrate as it's invisible by nature.</p>
    <p>
      Underneath this block of text is an invisible component,
      <code>&lt;gl-observer /&gt;</code> that has the power to tell the vue app when it's visible,
      and when it's not.
    </p>
    <p>
      <strong>{{ visibility }}</strong> at the moment but if you scroll and arrange your window just
      right, this can be changed and will be reflected in the title.
    </p>
    <p :class="{ 'gl-text-green-600': isInView }">
      To make it even more clear, this line of text will be green when the element scrolls into
      view.
    </p>
    <p>This line appears just before the observer.</p>
    <gl-intersection-observer @appear="appear" @disappear="disappear" />
    <p>This line appears just after the observer.</p>
  </div>
</template>
```

## Code reference

`GlIntersectionObserver` acts a a vue-friendly wrapper around the [intersection observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API).

Because of it's simplicity you can use it for a lot of different things.
It's especially helpful for the lazy loading of images, and infinite scrolling of lists.

Anything slotted inside this component will become the element that is being observed.

This slot can also be used as a fallback for the browsers that don't support the intersection
observer, or in the case that the observer fails to work.
For example, adding a `Fetch more posts` button inside an observer that should fetch more posts
automatically when visible. If the observer fails to work for any reason, the button will still be
clickable, and the experience preserved.

### GlIntersectionObserver

<component-api component="GlIntersectionObserver"></component-api>
