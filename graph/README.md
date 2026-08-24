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
- **Directed edges** point from the earlier or prerequisite moment toward the later event or outcome. Selecting or hovering a node labels its immediate routes; zooming in reveals labels between visible event names.
- **The detail panel** lists every incoming and outgoing connection for the selected node, including branch conditions and repeat loops, and can be used to step through the graph.

Future campaign-authored decision nodes will use diamonds. They should never receive the canonical double outline merely because they branch from a canonical event.

## Build

The readable source is `graph.js`; `graph.bundle.js` is the browser-ready Sigma.js bundle committed for GitHub Pages.

```sh
npm install
npm run build:graph
```
