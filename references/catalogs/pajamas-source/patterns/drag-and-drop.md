---
name: Drag and drop
summary: Provide an intuitive way for users to reorganize content, enhancing control over layout and order.
extendedNotice:
  contactPreset: ux-designers
related:
  - table
---

To move and reorder items in a collection or across similar collections, users can press and drag them to a new position.

There is a clear affordance that distinguishes draggable items from non-draggable ones:

- **Draggable** items have rounded corners, a shadow, and a handle should appear to the left of the title of the draggable item.
- **Non-draggable** items look like a plain list.

Use [system cursors](/patterns/affordance#cursors) to indicate when an element is draggable. The `grab` cursor appears on hover when an element is draggable. Once it’s dragged, the cursor will change to `grabbing`. For areas where an element cannot be dropped, use the `not-allowed` cursor.

<todo>Add visual example of non draggable item</todo>

<todo>Add visual example of draggable item (which includes border radius, shadow, and handle)</todo>

## Usage

### Draggable items

Items contained in a list can be draggable to help a user manually reorder them. The direction of list items follows only a top to bottom order whereas items in a grid may move left to right as well.

On drag, draggable items should be minimized to only show their title. For example, if you’re dragging an epic swimlane in an issue board, it would only show its title on drag and it would hide the rest of its content until it‘s dropped. This allows more drop areas to be visible and not be blocked by large draggable items.

Draggable items should not impede other functionality, like scrolling on mobile or activating a link within it.

If items can be reordered with a mouse, they should also be able to be reordered by keyboard.

### On drop

- When dragging an item over a droppable area, a solid blue line should appear to show that an item can be dropped in that area.
- Dropped items will display a short animation to visually indicate the drop of that item has been completed.
- The keyboard shortcut to undo a dropped item is to press `ctrl + z`, much like you would to undo a text change.

<todo>Add visual example of drop zone with blue line</todo>

<todo>Add visual example successful drop animation</todo>

### Limitations

Drag and drop should be disabled if the collection is sorted by a specific attribute, as the logic of either contradicts the other. Example: you cannot manually reorder issues if they are sorted by popularity.

Be cautious when allowing drag and drop in a large collection with dozens or hundreds of items. It’s mainly intended for quick reordering of items in short collections where the user can comprehend the collection’s size and scope. This is usually possible by being able to view all of the items at the same time. If the user might spend a long time going through, prioritizing, and reordering hundreds of items, consider a different design.

## Accessibility

Items that can be reordered by drag and drop must be accessible by mouse and keyboard navigation. When an item is picked up, dragged, reordered, or put down, it must announce its new state to screen readers. Voice command users must be able to reorder lists by speaking commands like `Click Engineering Team` to pick up an item and `Down arrow, Enter` to reorder and drop the item.

### Required visual cues

Drag and drop interfaces **must** provide the following visual cues:

1. Show a visible focus ring around an item that has been picked up.
1. Show a visual change in the item being dragged. This could be a horizontal shift, a background color change, a drop shadow, or another clear signal this item is being moved.
1. Show an animated "snap back" when an item drag is canceled.
1. Include a `prefers-reduced-motion` rule if the drag cancelation has a CSS animation. Emphasize a smaller visual shift and quicker transition to the non-dragging state.

### Recommended visual cues

The following visual cues are recommended for drag and drop interfaces:

1. Show drag handles or other visual cues on unique items that can be picked up and reordered when item is:
   - At rest.
   - Hovered or has keyboard focus.
   - Picked up, rearranged, or put down.
1. Drag handles can be omitted in some cases. Some examples are:
   - Kanban boards where every card can be reordered by drag and drop.
   - Interfaces where drag handles would create visual clutter.
   - Interfaces that are novel or encourage a user to discover their preferences.

### Keyboard commands

Drag and drop interfaces **must** provide the following to be keyboard accessible:

1. Drag and drop items are focusable by pressing the `Tab` key.
1. Items must have a `tabindex="0"` attribute to receive keyboard focus.
1. Items can be picked up by pressing the `Enter` or `Space` key.
1. Items can be reordered or positioned over a drop zone by pressing the arrow keys.
1. Items can be dropped by pressing the `Enter` or `Space` key.
1. The drag action can be canceled by pressing the `Escape` key. Canceled actions should retain the current order.

### Screen reader

Drag and drop interfaces **must** provide the following to be usable by screen readers:

1. All keyboard navigation criteria must be met.
1. Items must announce their current state when they are picked up, reordered, or dropped.
1. When using a drop target, ensure items announce they are over the target or provide a standard file upload.
1. Provide clear instructions for using drag and drop interfaces, especially if your interface has a drop target for file or image uploads.

## Demo

<todo>Add live component block with code example</todo>

## Design specifications

<todo>Add design specs link</todo>
