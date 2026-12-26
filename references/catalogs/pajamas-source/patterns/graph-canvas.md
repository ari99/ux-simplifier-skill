---
name: Graph canvas
summary: A shared visual language and interaction model for canvas-based UIs across GitLab, covering visualization, navigation, and manipulation of node-edge graphs.
extendedNotice:
  contactPreset: ux-designers
related:
  - /product-foundations/layout
  - /patterns/drag-and-drop
  - /patterns/duo-agents-and-flows
---

## Layout

A graph canvas is a zoomable, pannable surface that renders nodes and their relationships. A graph reads in the direction of its layout. A left-to-right graph starts at the top-left of the canvas container and a top-to-bottom graph starts at the top-center. Keep the start of the graph clear so a user can orient themselves before anything else competes for attention.

The canvas container is divided into zones, and each kind of content has one home:

<figure-img alt="Wireframe of a graph canvas with markers identifying the canvas container, the search and filter controls, the graph inset, the view controls, the minimap, and the empty bottom-left zone" label="Graph canvas composition" src="/img/layout-graph-canvas.svg"></figure-img>

1. **Canvas container:** The region a user can pan and zoom.
1. **Search, filter:** Search and/or filter options
1. **Graph inset:** The padding between the outermost nodes and the edge of the canvas.
1. **View controls:** Zoom and fit actions for the whole canvas.
1. **Minimap:** A scaled-down rendering of the whole graph with an indicator for the visible viewport.
1. **Legend slot:** Nothing by default. Use it for a legend when the canvas needs one.

Canvas-level actions that aren't navigation, for example a layout switch or an expand-to-full-screen action, belong in the page toolbar above the canvas rather than on the canvas container.

Content that describes a single node, such as its details or actions, doesn't belong in the canvas container. Open it in a [drawer](/components/drawer) or a [dynamic panel](/product-foundations/layout#panel-based-layout) so the canvas keeps its full extent.

### Canvas container

The interactive region where a user pans and zooms the content is a [section container](/product-foundations/layout#section) with a dot grid background, which sets it apart from the page and gives a sense of motion when panning. It contains everything else in this section.

### Search and filter

[Search](/components/search) and [filter](/components/filter) controls are anchored to the top-left corner, `16px` (`spacing-scale.5`) from the nearest edges, so they sit at the start of the graph's reading direction. They act on the graph's content rather than its view: search locates a node, filter reduces which nodes are shown. Each is an [overlap container](/product-foundations/layout#overlap) that floats above the canvas container, and the graph inset is measured from their inner edge.

### Graph inset

The graph inset is the minimum distance between any node and the canvas boundary. It gives the outermost nodes room to breathe and stops a node from sitting flush against an edge, where it reads as clipped.

- The inset is `32px` (`spacing-scale.7`) on every side, the same value used to separate sections of content.
- Where the view controls or the minimap sit, measure the inset from their inner edge rather than from the canvas edge. A node never renders beneath either of them when the graph is fit to view.
- The inset applies when the graph is fit to view and on initial render. Once a user pans or zooms, nodes can move to the edge and beyond, which is expected.
- When the graph is smaller than the available space, center it inside the inset rather than anchoring it to a corner.

Within the graph, spacing between nodes follows the [spacing scale](/product-foundations/spacing). Use `48px` (`spacing-scale.9`) between columns or rows of nodes in the flow direction, and `24px` (`spacing-scale.6`) between sibling nodes that share a column or row. The node itself is specified under [Node](#node).

### View controls

The view controls are anchored to the top-right corner, `16px` (`spacing-scale.5`) from the nearest edges, and stacked vertically, so they stay clear of the graph's reading direction and of the minimap. They're an [overlap container](/product-foundations/layout#overlap) that floats above the canvas container.

Use one vertical [button group](/components/button-group) of icon-only default buttons in this order, top to bottom:

1. **Zoom in**: `search-plus` icon.
1. **Zoom out**: `search-minus` icon.
1. **Fit to view**: `maximize` icon. Centers the whole graph and zooms so it fits inside the graph inset. Fit to view never zooms above `100%`.
1. **Reset zoom**: Shows the current zoom level as text, for example `100%`. Selecting it returns the canvas to `100%` without changing the pan position.

Zoom in and out step through `10%` increments between `10%` and `200%`. Every control has a tooltip that names the action and its keyboard shortcut, and is disabled at the end of its range.

### Minimap

The minimap is anchored to the bottom-right corner, `16px` (`spacing-scale.5`) from the nearest edges. It renders every node at reduced scale and draws the current viewport as an outlined rectangle. Dragging the rectangle pans the canvas.

- Default size is `160×96px`. Don't exceed a quarter of the canvas width.
- Style it as an overlap container: `background.color.overlap`, `border.color.default`, and `gl-shadow-sm`.
- Show it only when the whole graph doesn't fit in the viewport at the current zoom. A graph that fits doesn't need an overview.
- Hide it when the canvas container is narrower than `480px`. Use a container query rather than a media query, so the minimap responds to the canvas, not the viewport.

### Canvas behaviors

#### Initial view

On first render, fit the graph to view if that results in a zoom of `50%` or more. Otherwise render at `50%` anchored to the start of the graph, so the first nodes are legible and the minimap shows the rest.

#### Responsive adaptation

The canvas container keeps a minimum height of `320px`. Below `480px` container width, hide the minimap and reduce the view controls to zoom in, zoom out, and fit to view. The graph inset doesn't shrink; a smaller canvas shows less of the graph rather than crowding its edges.

#### Empty and loading states

When there are no nodes to show, hide the view controls and the minimap and show the [empty state](/patterns/empty-states) in the center of the canvas container. Don't show anything that invites navigation when there's nothing to navigate. While the graph loads, keep the canvas container at its final size so the navigation aids don't jump into place.

#### Focus and stacking

The canvas container is a positioned element that establishes its own stacking context. The view controls and minimap use `gl-z-1` inside that context and are never raised above the application chrome. Keyboard focus moves through the canvas container, then the view controls, then the minimap, matching their position in the DOM.

## Guidelines

### When to use

- Communicating relationships between entities as the primary information (for example, pipeline stages and jobs, or workflow steps).
- Providing a more visual representation when the number and complexity of items make a linear list insufficient.
- Helping a user understand structure through spatial reasoning (for example, logical branching compared to sequential execution).

### When not to use

- Monitoring the status of things rather than helping a user understand how things relate. A graph is usually the wrong call even when the underlying data has a graph shape. A list with a status column is always faster to scan, filter, and make accessible than a canvas.

## Visualization

### Sequence

A graph reads in one direction. Choose the direction that matches the data and keep it consistent across the whole canvas.

#### Horizontal

Use for sequential flows such as CI/CD pipelines and workflow builders, where execution order reads naturally horizontally from start to end (default being left to right).

<div class="gl-my-7 gl-flex">
  <div>
    <figure-img class="!gl-my-0 !gl-text-left" alt="Four stages connected by dashed lines with an arrow above them pointing right" label="Left-to-right" src="/img/graph-canvas-sequence-ltr.svg"></figure-img>
  </div>
</div>

#### Vertical

Use when hierarchy is the primary relationship (for example, dependency trees).

Default reading direction is from top to bottom.

<div class="gl-my-7 gl-flex">
  <div>
    <figure-img class="!gl-my-0 !gl-text-left" alt="Group, sub-group, project, and issue stacked vertically with an arrow beside them pointing down" label="Top-to-bottom" src="/img/graph-canvas-sequence-ttb.svg"></figure-img>
  </div>
</div>

Refer to the [Layout](#layout) section above to understand where the graph sits on the canvas, how far it stays from the boundary, and where the minimap and view controls live.

### Node

A node is the unit a user reads, compares, and acts on. Every node kind shares the same structure so the graph reads as one system:

- **Tile**: A rounded square that carries the node's state through a status color. Keep the tile the same size for every node kind so the graph reads as a grid.
- **Status icon**: Sits centered inside the tile and pairs with the status color, so state is never communicated by color alone.
- **Caption**: A single line directly under the tile that names the node. Truncate a long name with an ellipsis and expose the full name in a [tooltip](/components/tooltip).
- **Secondary line**: An optional single line under the caption for one supporting detail. For example, an environment name or a change request number. Use only one per node kind so nodes stay scannable.

### Connectors

A connector is a direct line between two nodes. Route a connector orthogonally, not as a free curve. Connectors that fan out from one node or fan in to one node share a single run between the two columns, so a busy graph reads as a set of lanes rather than a tangle.

### Grouping box

<div class="gl-my-7 gl-flex gl-flex-wrap gl-items-end gl-gap-7">
  <div>
    <figure-img class="!gl-my-0 !gl-text-left" alt="A grouping box showing four node tiles in a two-by-two grid" label="Expanded" src="/img/graph-canvas-group-expanded.svg"></figure-img>
  </div>
  <div class="gl-pl-7">
    <figure-img class="!gl-my-0 !gl-text-left" alt="A grouping box collapsed to a single node labeled 4 nodes" label="Collapsed" src="/img/graph-canvas-group-collapsed.svg"></figure-img>
  </div>
</div>

Use a grouping box when nodes belong to a distinct phase or tier within a larger flow and a user needs to reason about that phase as a unit, not just as individual nodes.

- **Boundary**: A subtle enclosure that sets the group apart from the canvas without competing with the nodes inside it.
- **Label**: Names the phase along the top edge of the boundary.
- **Expand and collapse control**: Lets a user reduce the group to a single node and restore it. Use the [collapse](/components/collapse) component.
- **Collapsed summary node**: Represents the whole group as one node. Its state reflects the worst status among its members, so a problem inside a collapsed group stays visible.

This section describes what each element communicates and how it behaves. Dimensions and design tokens for these elements are layout concerns, and belong with [positioning canvas overlays](/product-foundations/layout#position-canvas-overlays) in the layout foundations rather than in this pattern.
