---
title: "Carbon Core"
description: "The Carbon library provides front-end developers and engineers a collection of reusable components to build websites and user interfaces."
---

## Install

The `@carbon/react` package provides components, styles and icons for the Carbon Design System.

```bash
npm i @carbon/react
```

Ensure the [peerDependencies](https://github.com/search?q=repo%3Acarbon-design-system%2Fcarbon+peerDependencies+language%3AJSON+path%3Apackages%2Freact&type=code) for `@carbon/react` are installed in your project to avoid errors.

## How to get started

### Components

Components require the use of a build pipeline in your project. This could be in the form of a bundler, framework, or other build tool. Some examples include Next.js, Vite, Parcel, and Webpack. A comprehensive list is available in the [react documentation](https://react.dev/learn/start-a-new-react-project).

To use a component, import it directly from the package:

```jsx
import { Button } from '@carbon/react';

function MyComponent() {
  return <Button>Example usage</Button>;
}
```

### Styles

To include the styles for a component, you can either import all the styles from the project or include the styles for only a specific component:

```scss
// Bring in all the styles for Carbon in your root/global stylesheet
@use '@carbon/react';

// Or bring in the styles for one component
@use '@carbon/react/scss/components/button';
```

### Icons

The `@carbon/react` package also provides icon components that you can include in your project. You can import these icon components from the `@carbon/react/icons` entrypoint:

```jsx
import { Add } from '@carbon/react/icons';

function MyComponent() {
  return <Add />;
}
```

## Resources

- [Carbon GitHub](https://github.com/carbon-design-system/carbon)
- [Carbon React](https://github.com/carbon-design-system/carbon/tree/main/packages/react)
- [Carbon React Storybook](https://react.carbondesignsystem.com/)
- [React Stackblitz](https://stackblitz.com/github/carbon-design-system/carbon/tree/main/examples/vite)
- [Carbon React tutorial](/getting-started/developing/react-tutorial)

## Troubleshooting

If you experience any issues while getting set up, please head over to the [GitHub repo](https://github.com/carbon-design-system/carbon) for more guidelines and support. Please [create an issue](https://github.com/carbon-design-system/carbon/issues/new/choose) if your issue does not already exist.
