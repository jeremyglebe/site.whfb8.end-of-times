# The End of Times

An unofficial branching narrative campaign for Warhammer Fantasy Battles 8th Edition.

The public site is a static GitHub Pages project:

- [jeremyglebe.com/site.whfb8.end-of-times](https://jeremyglebe.com/site.whfb8.end-of-times/)

The project reorganises the five-volume End Times story into a playable campaign in which the results of signature battles affect later forces, alliances, character survival, objectives, and available routes.

## Current phase

Research precedes campaign invention. The first pass is building:

- a sourced chronology;
- a battle and confrontation register;
- a map of dependencies between events;
- a distinction between canonical outcomes and possible campaign branches; and
- a record of official scenario support in each rules volume.

All five narrative volumes are now mapped. The public research pages contain 192 chronology entries, 102 battle or decisive-confrontation records, and cross-references for all 50 official narrative scenario frameworks across the five rules books.

The first interactive [story graph](graph/) now turns that research into an explorable canonical spine. It also includes the branching stages of *The Revolt of Mallobaude* as an external prelude, linking each of those nodes back to the standalone campaign site rather than reproducing it here.

The [full story summary](summary/) condenses that spine into one chronological lore primer. Its lightweight glossary gives every marked occurrence of a person, place, deity, or essential concept the same expandable explanation, without reproducing wiki-length background.

As the campaign develops, every battle designated as playable should receive at least a concise mention in the story summary. Narrative-only side battles may remain omitted when they do not change the wider sequence.

The next phase is review across volume boundaries: identifying dependencies, points of convergence, and the canonical state that each potential campaign branch would inherit. Alternate histories should still be designed only after that shared spine is checked.

The official rules offer a useful starting precedent: Glottkin can expand Marienburg into three linked engagements, while Archaon's *Halting the Apocalypse* campaign carries five simultaneous Middenheim results into the Battle of Ulric's Bones and then The End of All Things. This project will extend that result-carrying structure across the full story.

## Public and private material

This repository may contain our original campaign writing, concise research summaries, source citations, scenario adaptations, and site assets created for the project.

It must not contain scans, page images, full transcriptions, or other distributable copies of the End Times books. Those materials remain in a separate private research archive. Every important fact should retain its source book and PDF page number so it can be checked privately.

## Research documentation

- [`research/README.md`](research/README.md) describes the workflow and confidence policy.
- [`research/sources.md`](research/sources.md) lists the source editions currently available.
- [`research/schema.md`](research/schema.md) defines chronology and battle records.
- Publishable research pages live beneath [`research/`](research/).
- [`graph/README.md`](graph/README.md) records the graph’s visual grammar and data rules.

## Publishing

The site is static HTML and CSS. The graph uses Sigma.js and Graphology, bundled locally so the published page does not depend on a third-party script host. After changing [`graph/graph.js`](graph/graph.js), run `npm install` once and `npm run build:graph` to refresh the committed browser bundle.

A GitHub Actions workflow publishes the repository to GitHub Pages whenever `main` is updated.

## Related prelude

[The Revolt of Mallobaude](https://jeremyglebe.com/site.whfb8.mallobaude-english-edition/) is treated as an optional Bretonnian Civil War prelude. Its variable conclusions will need an explicit convergence policy before this campaign’s first playable branch is designed.

Warhammer and its associated names and settings belong to their respective rights holders. This is an unofficial, non-commercial fan project.
