# Research record schema

The site uses stable identifiers so later campaign branches can refer to canonical events without relying on titles that may change.

## Chronology entry

| Field | Purpose |
| --- | --- |
| ID | Stable identifier in the form `NAG-C1-E01` |
| Narrative order | Relative position inside the chapter |
| Title | Short original label for the event |
| Date or date band | Exact date when stated; otherwise the narrowest supported range |
| Summary | Transformative account of what occurs |
| Consequence | State change inherited by later events |
| Sources | Book and exact PDF page or page range |
| Confidence | High, qualified, or unresolved |

## Battle record

| Field | Purpose |
| --- | --- |
| ID | Stable identifier in the form `NAG-C1-B01` |
| Event link | Chronology entry or entries containing the battle |
| Location | Battlefield and wider region |
| Sides | Factions, commanders, and important forces |
| Strategic objective | What each side needs from the battle |
| Canonical result | Outcome in the narrative |
| Immediate consequences | Changes created by that result |
| Official support | Matching Book II scenario and page range, if any |
| Campaign function | Deferred assessment of why the event may merit play or branching |
| Dependencies | Required earlier state and affected later events |
| Open alternatives | Possibilities to investigate later, not assumed branches |
| Confidence and notes | Source problems or interpretive cautions |

## Design rule

Canonical facts and campaign inventions must remain visibly distinct. A plausible alternate outcome is still an original design choice, not something supported by the source merely because the source leaves room for it.

During the initial five-volume mapping phase, campaign function, dependencies, and open alternatives may remain unset. They are design fields, not requirements for declaring the canonical record complete.
