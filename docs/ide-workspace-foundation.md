# IDE Workspace Foundation

## Summary

This document defines the foundation for a flexible, IDE-like workspace system in
`@jasonbelmonti/signal-ui`.

The current workbench exploration proved the visual direction, but it also made
the actual problem obvious: this is not just a styling exercise. A package-grade
IDE shell needs explicit layout behavior, reliable pane recovery, keyboard
controls, serialization, and theme-backed chrome primitives. Without that
foundation, the implementation turns into one large story-scene diff with too
many hidden rules.

This design keeps the package modular:

- a controlled workspace layout engine behind a package-owned adapter
- theme-backed chrome tokens instead of story-local CSS decisions
- reusable chrome primitives built on top of that foundation
- a reference `WorkbenchShell` composition that proves the model in Storybook

## Goals

- Support flexible IDE-style workspace layouts with docked panes, tabs, collapse,
  restore, resize, preset switching, and serialized layout state.
- Keep authored chrome and pane internals flexbox-first.
- Expose a small, reviewable package API instead of leaking the layout engine
  directly through the public surface.
- Make pane recovery, keyboard interaction, and reduced-motion behavior first
  class acceptance criteria.
- Integrate workspace chrome into the existing theme system rather than creating
  a separate theme stack.

## Non-goals

- Shipping full desktop-window choreography in the first stable version.
- Designing a freeform end-user theme editor.
- Replacing the existing theme system with workspace-specific configuration.
- Encoding all shell behavior in one monolithic `WorkbenchChrome` component.

## Design Principles

### Flexbox-first authorship

Use flexbox for authored pane and chrome composition. The layout engine may
manage high-level workspace geometry, but package-owned components should not
depend on grid-heavy local layout tricks for their internal structure.

### Controlled layout model

Pane visibility, active groups, preset switching, and serialized state should be
owned by a package-defined model. Consumers should not need to know about
Dockview internals to save or restore a workspace.

### Reviewable units of work

Every layer of the system should be independently reviewable:

- layout adapter
- theme integration
- chrome primitives
- reference shell composition
- ergonomics hardening
- final verification

### Low-interference chrome

The shell should communicate state clearly while receding from the main task.
Ambient visual effects are allowed, but they must never compromise text
readability, recovery paths, or input ergonomics.

## Recommended Stack

- React 19
- TypeScript
- [Dockview](https://dockview.dev/) for docked workspace geometry, tab groups,
  and layout serialization support
- package-owned adapter and types over Dockview
- Storybook for acceptance stories and interaction review
- plain CSS plus theme-generated CSS variables

Dockview is the chosen foundation because the target system is no longer “split
panes with a nice outfit.” It needs real IDE behaviors. The package should still
hide that dependency behind its own API boundary so the workspace model can stay
stable even if the underlying engine changes later.

## Architecture

### 1. Layout engine adapter

The layout engine lives behind a package-owned adapter.

Responsibilities:

- map package layout models to Dockview state
- serialize and restore workspace layouts
- expose layout change events and imperative commands
- prevent Dockview implementation types from leaking into the public API

Planned public types:

- `WorkspaceLayoutModel`
- `WorkspacePaneDefinition`
- `WorkspacePaneId`
- `WorkspacePresetId`
- `WorkspaceLayoutChangeEvent`
- `WorkspaceChromePreferences`

Planned public primitives:

- `WorkspaceLayoutProvider`
- `WorkspaceLayout`
- `WorkspacePaneRegistry`
- `useWorkspaceLayout`
- `useWorkspaceCommands`

### 2. Chrome token family

The workspace shell should extend the existing theme contract through a `chrome`
token family instead of hard-coding colors, borders, handles, and density values
inside story CSS.

Token groups:

- `chrome.surface.*`
- `chrome.border.*`
- `chrome.rail.*`
- `chrome.pane.*`
- `chrome.tab.*`
- `chrome.handle.*`
- `chrome.status.*`
- `chrome.motion.*`
- `chrome.density.*`

Preference surface:

- `chrome.density`: `compact | standard | relaxed`
- `chrome.contrast`: `subtle | balanced | strong`
- `chrome.motion`: `off | reduced | standard`

These preferences should resolve into concrete CSS variables through the existing
theme pipeline.

### 3. Chrome primitives

The first package-owned shell primitives should be small and compositional:

- `ActivityRail`
- `ChromeTabStrip`
- `PaneToolbar`
- `StatusBar`
- `WorkbenchShell` as the styled reference composition

These components should remain focused on rendering and user interaction.
Workspace mechanics should stay in shared hooks and the layout adapter.

### 4. Reference shell

`WorkbenchShell` is the proof surface, not the whole foundation.

Responsibilities:

- compose the exported primitives into a coherent IDE shell
- exercise explorer, workspace, inspector, dock, and status regions
- demonstrate preset switching and constrained-width behavior
- provide concrete review evidence in Storybook and screenshots

The reference shell should stay clearly separate from the lower-level headless
or semi-headless workspace foundation.

## Behavior Rules

### Pane states

Supported pane behavior includes:

- visible
- collapsed
- restored
- resized
- maximized, if the layout engine supports it cleanly

Every collapsible pane must have a restore path at every supported breakpoint.

### Breakpoints

The foundation should explicitly define:

- desktop layout
- laptop/compressed layout
- narrow stacked layout

If resize handles are hidden in narrow mode, recovery controls must remain
available through other package-owned affordances such as pane toolbars.

### Keyboard model

The package should document and support:

- focusable pane handles
- keyboard resize
- keyboard collapse and restore
- reset-to-default or preset restore behavior
- logical focus order across rail, tabs, panes, toolbar, and status areas

### Reduced motion

Nonessential ambient motion must yield to reduced-motion preferences without
breaking status visibility or shell usability.

## Storybook Acceptance Surface

The design is not complete until the following named stories exist:

- `focus`
- `review`
- `debug`
- `release`
- `narrow recovery`

These stories are acceptance artifacts, not decorative demos. They should prove:

- pane visibility and recovery rules
- preset switching
- keyboard-operable resize/toggle behavior
- density and chrome preference behavior
- constrained-width survivability

## Implementation Sequence

The delivery order is tracked in Linear under `AUI-17`:

1. `AUI-17A` define the workspace spec, behavior matrix, and acceptance stories
2. `AUI-17B` implement the Dockview adapter and serializable layout model
3. `AUI-17C` add the chrome token family and ergonomics preferences
4. `AUI-17D` build the core IDE chrome primitives
5. `AUI-17E` compose the reference workbench shell and preset stories
6. `AUI-17F` harden keyboard resize, collapse recovery, and responsive stacked mode
7. `AUI-17G` verify, document, and promote the stable export surface

## Material Acceptance Criteria

The workspace foundation is not considered complete until all of the following
are true:

- layout state round-trips through a package-owned serialized model
- chrome tokens are generated through the theme system
- the reference shell runs through named preset stories
- every collapsible pane is recoverable at every supported breakpoint
- pointer and keyboard pane controls are both reviewable and working
- reduced-motion behavior is explicit and verified
- `bun run typecheck`, `bun run build`, and `bun run build-storybook` pass
- review evidence includes screenshots for at least one desktop preset and one
  narrow recovery layout

## Open Questions

- Whether the first stable version should expose maximization explicitly or keep
  it internal until the preset model settles
- How much layout persistence the package should own versus leaving entirely to
  consumers
- Whether floating/popout groups belong in phase one or should wait for a later
  workspace extension lane
