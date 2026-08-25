# Story graph

The graph is an interactive view of the project’s source map. It is not yet the designed branching End Times campaign.

## Source layers

- **End Times canon:** the 192 chronology entries are loaded directly from the five public research pages at runtime. Their detail text and citations therefore remain single-sourced.
- **Conflict support:** each of the 102 battle records is assigned to the best matching chronology entry using chapter, Book I pages, Book II pages, title, and location. Multiple conflicts may belong to one chronology node.
- **Mallobaude prelude:** the stages, interludes, branches, and written conclusions are a small linking index. Their full content remains on the standalone site.
- **Official alternate:** the published successful ending of *Halting the Apocalypse* is represented as an official but noncanonical branch.

## Visual grammar

The graph deliberately keeps independent meanings independent:

- **Fill color** identifies story events, narrative-only battles, and playable battles.
- **Shape** distinguishes ordinary moments from endings and, later, decisions.
- **Outer treatment** identifies provenance: double ivory for published End Times canon, blue for the standalone fan-book prelude, and no canonical ring for an official alternate.
- **The Sacred Timeline** toggle adds a restrained golden perimeter and route glow to the published End Times sequence and the canonical path through the Mallobaude prelude. It leaves alternate conclusions, detours, and repeat routes visible without giving them the canon emphasis.
- **Directed edges** point from the earlier or prerequisite moment toward the later event or outcome. Selecting a node highlights its immediate routes; hovering one edge labels it directly.
- **Every route remains visible** in the overview, including repeat routes, return paths, and links to shared conclusions. Repetition is represented by a labeled routing node and two ordinary directed edges, rather than a special self-loop renderer.
- **The authored prelude layout minimizes crossings.** Its hand-tuned positions keep the opening stages on one line, separate the two late branches, and align all three conclusions at the same right edge. Reverse and return paths use individually tuned curves.
- **The five books form compact chronological clusters, not fixed screen lanes.** Each volume follows a crossing-free snake within its cluster, and the deliberately longer inter-volume edge marks the transition to the next book. Volume names stay in the filters and node details so they remain meaningful at every zoom level.
- **The detail panel** lists every incoming and outgoing connection for the selected node, including branch conditions and repeat loops, and can be used to step through the graph.
- **Node positions are editable.** Dragging any node stores only that visitor's changed coordinates in local browser storage. The reset control clears those saved coordinates and restores the authored layout along with the filters and camera.

Future campaign-authored decision nodes will use diamonds. They should never receive the canonical double outline merely because they branch from a canonical event.

## Build

The readable source is `graph.js`; `graph.bundle.js` is the browser-ready Sigma.js 4 bundle committed for GitHub Pages. Node shapes, borders, paths, arrows, labels, dragging, and depth are declared through Sigma 4 primitives and styles. The Sacred Timeline's soft bloom is drawn on a synchronized canvas beneath Sigma's WebGL stage.

```sh
npm install
npm run build:graph
```
