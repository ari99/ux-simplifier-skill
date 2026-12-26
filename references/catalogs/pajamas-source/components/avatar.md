---
name: Avatar
description: An avatar represents a unique entity, like a person, group, or project.
docs: in-progress
related:
  - avatar-group
  - badge
  - breadcrumb
---

## Examples

```vue
<!-- live-example title="Avatar image" -->
<gl-avatar
  :size="64"
  shape="circle"
  src="https://design.gitlab.com/img/avatar_1.png"
  alt="Sidney Jones's avatar"
/>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-2&mode=design)

## Structure

<figure-img alt="Numbered diagram of an avatar structure" label="Avatar structure" src="/img/avatar-structure.svg"></figure-img>

1. **Image or identicon**: A unique image or fallback representing the object.
1. **Label and sub-label** (optional): Text corresponding to the image or identicon.

## Guidelines

### When to use

- Use an avatar to consistently represent a person, group, or project where the visual or semantic relationship provides context to the content it's in proximity to.

### When not to use

- An avatar only represents a user, project, or group. Consider an [icon](/product-foundations/iconography) to visually represent interactive elements or other metaphors.
- For multiple user avatars, use the [avatar group](/components/avatar-group) component instead.

### Variants

#### Circle

A circle is used for a person. `shape="circle"` is the default.

```vue
<!-- live-example title="Circle avatar" -->
<gl-avatar
  :size="48"
  shape="circle"
  src="https://design.gitlab.com/img/avatar_2.png"
  alt="Zhang Wei's avatar"
/>
```

#### Square

A rounded square, set with `shape="rect"`, is used for a group or project.

```vue
<!-- live-example title="Square avatar" -->
<gl-avatar
  :size="48"
  shape="rect"
  src="https://design.gitlab.com/img/avatar_pajamas.png"
  alt="Pajamas project avatar"
/>
```

### Sizes

- The size of an avatar varies depending upon its context.
- **Available sizes** (in pixels): 16, 24, 32, 48, 64, 96.

### Content

- An avatar image is added to a profile, group, or project by a user.
  - A circle avatar for a user has a [Gravatar](https://gravatar.com) fallback of either a configured or randomly generated image.
  - A square avatar uses a text fallback (identicon) where the text character is an abbreviation of the object it represents.
- A text label identifies the subject of the avatar.
- A text sub-label provides content or metadata for the label.

When an entity has no uploaded image, pass `entity-id` and `entity-name` and the component generates
the identicon fallback described above. A project or group uses `shape="rect"`; a user uses
`shape="circle"`.

```vue
<!-- live-example title="Identicon fallback" -->
<div class="gl-flex gl-items-center gl-gap-3">
  <gl-avatar :size="48" shape="rect" :entity-id="278964" entity-name="GitLab" />
  <gl-avatar :size="48" shape="rect" :entity-id="9970" entity-name="GitLab.org" />
  <gl-avatar :size="48" shape="circle" :entity-id="1" entity-name="Sidney Jones" />
</div>
```

```vue
<!-- live-example title="Labeled avatar" -->
<gl-avatar-labeled
  shape="circle"
  :size="32"
  src="https://design.gitlab.com/img/avatar_1.png"
  label="GitLab User"
  sub-label="@gitlab-user"
/>
```

### Accessibility

- A standalone avatar image should use a descriptive `alt` tag.
- If an avatar image is adjacent to descriptive text, like a user or project name, it should use an empty `alt` tag so it can be ignored by a screen reader.
- If an avatar has a [tooltip](/components/tooltip) or a [popover](/components/popover) it must also be [focusable via keyboard](/accessibility/keyboard-only) to ensure the content is available for assistive technology. Tooltip content should match that of the `alt` attribute.
- The single text character in the fallback (identicon) has no semantic meaning and uses `aria-hidden="true"` to prevent it from being announced.

## Code reference

### GlAvatar

<component-api component="GlAvatar"></component-api>

### GlAvatarLabeled

Avatars may also be adjacent to a text alternative, such as a user or project name. In these cases,
a null `alt` text should be used so that they can be ignored by assistive technologies.

Use the `avatar-labeled` component in those scenarios. It will set a null `alt` text by default.
It allows to display a `label` and/or a `sub-label` next to the avatar image. It accepts the same
properties as the avatar component to modify the avatar’s shape and size.

#### Using the component

```vue
<gl-avatar-labeled :shape="shape" :size="size" :src="src" :label="label" :sub-label="subLabel" />
```

<component-api component="GlAvatarLabeled"></component-api>

### GlAvatarLink

`<gl-avatar-link>` decorates `<gl-avatar>` with hyperlink functionality. It accepts the same
properties as the `<gl-link>` component and it works in the same way too. The main purpose of this
component is to apply visual enhancements that makes evident that the user can interact with the
avatar.

#### Using the component

When wrapping an `<gl-avatar>` component, `<gl-avatar-link>` darkens
the border that surrounds the avatar image or fallback text when hovering over it.

```vue
<!-- live-example title="Linked avatar" -->
<gl-avatar-link href="#">
  <gl-avatar :size="32" src="https://design.gitlab.com/img/avatar_1.png" />
</gl-avatar-link>
```

When wrapping an `<avatar-labeled>` component, `<avatar-link>` underlines
the label and sub-label text when hovering over the avatar. It also applies the
same effects described in the first example.

```vue
<!-- live-example title="Linked labeled avatar" -->
<gl-avatar-link href="#">
  <gl-avatar-labeled :size="32" entity-name="GitLab" label="GitLab User" sub-label="@gitlab" />
</gl-avatar-link>
```

<component-api component="GlAvatarLink"></component-api>

### Pajamas::AvatarComponent

<lookbook-viewer component="avatar"></lookbook-viewer>
