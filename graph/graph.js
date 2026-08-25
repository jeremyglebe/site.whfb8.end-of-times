import Graph from "graphology";
import Sigma, { DEPTHLESS_STYLES } from "sigma";
import { layerBorder } from "@sigma/node-border";
import {
  extremityArrow,
  layerPlain,
  pathCurved,
  pathLine,
  pathLoop,
  sdfCircle,
  sdfSquare,
} from "sigma/rendering";

const BOOKS = [
  { id: "nagash", code: "NAG", roman: "I", title: "Nagash", path: "../research/nagash/index.html", x: 4 },
  { id: "glottkin", code: "GLO", roman: "II", title: "Glottkin", path: "../research/glottkin/index.html", x: 60 },
  { id: "khaine", code: "KHA", roman: "III", title: "Khaine", path: "../research/khaine/index.html", x: 116 },
  { id: "thanquol", code: "THA", roman: "IV", title: "Thanquol", path: "../research/thanquol/index.html", x: 172 },
  { id: "archaon", code: "ARC", roman: "V", title: "Archaon", path: "../research/archaon/index.html", x: 228 },
];

const MALLOBAUDE_BASE = "https://jeremyglebe.com/site.whfb8.mallobaude-english-edition/guide.html";
const POSITION_STORAGE_KEY = "end-times-story-graph-positions:v3";
const SACRED_PRELUDE_PATH = [
  "MAL-S01",
  "MAL-S02",
  "MAL-S03",
  "MAL-S04",
  "MAL-S05",
  "MAL-S06",
  "MAL-S07",
  "MAL-S10",
  "MAL-END-01",
];
const SACRED_PRELUDE_EDGES = new Set(
  SACRED_PRELUDE_PATH.slice(0, -1).map((node, index) => `${node}:${SACRED_PRELUDE_PATH[index + 1]}`),
);

const PRELUDE_NODES = [
  { id: "MAL-S01", title: "1. The Year of Woe", x: -210, y: 6, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-1`, route: "The optional Daemonic prelude leads into the revolt." },
  { id: "MAL-S02", title: "2. The Revolt", x: -191, y: 6, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-2`, route: "The struggle can repeat across Dukedoms until Aquitaine is selected." },
  { id: "MAL-REPEAT-S02", title: "Repeat The Revolt", label: "↻", x: -191, y: 24.5, kind: "route", routeForKind: "playable", url: `${MALLOBAUDE_BASE}#stage-2`, summary: "The campaign may return to The Revolt in another Dukedom." },
  { id: "MAL-S03", title: "3. The Battle of Châlons", x: -174, y: 6, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-3` },
  { id: "MAL-S04", title: "4. The Betrayal", x: -157, y: 6, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-4` },
  { id: "MAL-S05", title: "5. The Conquest", x: -140, y: 6, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-5`, route: "The struggle can repeat until Quenelles is selected. The Revelation may occur from this point onward." },
  { id: "MAL-REPEAT-S05", title: "Repeat The Conquest", label: "↻", x: -140, y: 24.5, kind: "route", routeForKind: "playable", url: `${MALLOBAUDE_BASE}#stage-5`, summary: "The campaign may return to The Conquest in another Dukedom." },
  { id: "MAL-REVELATION", title: "The Revelation", x: -143, y: -17.5, kind: "event", url: `${MALLOBAUDE_BASE}#revelation`, route: "Mallobaude's true nature changes the armies and unlocks two campaign interludes." },
  { id: "MAL-RED-DUKE", title: "The Red Duke", x: -143, y: -42, kind: "playable", url: `${MALLOBAUDE_BASE}#red-duke`, route: "An optional interlude; play returns to the interrupted campaign stage." },
  { id: "MAL-ASRAI", title: "The Asrai", x: -163, y: -17.5, kind: "event", url: `${MALLOBAUDE_BASE}#asrai`, route: "The alliance changes, then play returns to the interrupted campaign stage." },
  { id: "MAL-S06", title: "6. The Battle of Quenelles", x: -122, y: 6, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-6`, route: "Mallobaude's victory opens the Road to Couronne; Louen's victory begins the Serpent's Flight." },
  { id: "MAL-S07", title: "7. The Road to Couronne", x: -104, y: 18, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-7`, route: "The route can repeat, detour through La Maisontaal, or advance to Couronne." },
  { id: "MAL-REPEAT-S07", title: "Repeat The Road to Couronne", label: "↻", x: -99, y: 8.5, kind: "route", routeForKind: "playable", url: `${MALLOBAUDE_BASE}#stage-7`, summary: "The campaign may return to the Road to Couronne through another Dukedom." },
  { id: "MAL-S08", title: "8. The Twelfth Battle of La Maisontaal", x: -117, y: 24.5, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-8`, route: "A Rebel victory opens the duel for Alakanash; a Loyalist victory returns to the road." },
  { id: "MAL-S09", title: "9. The Duel for Alakanash", x: -102, y: 31, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-9`, route: "After the duel, the campaign returns to the Road to Couronne." },
  { id: "MAL-S10", title: "10. The Battle of Couronne", x: -85, y: 29, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-10`, route: "Its result selects the Coronation of Gilles or the Vampire King conclusion." },
  { id: "MAL-S11", title: "11. The Serpent's Flight", x: -104, y: -9.5, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-11`, route: "The pursuit can repeat until Mousillon is selected." },
  { id: "MAL-REPEAT-S11", title: "Continue The Serpent's Flight", label: "↻", x: -119, y: -9.5, kind: "route", routeForKind: "playable", url: `${MALLOBAUDE_BASE}#stage-11`, summary: "The pursuit may continue before Mousillon is selected." },
  { id: "MAL-S12", title: "12. The Siege of Mousillon", x: -75, y: -9.5, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-12`, route: "Its result selects one of the campaign's three written conclusions." },
  { id: "MAL-END-01", title: "The Coronation of Gilles", x: -32, y: 46, kind: "ending", url: `${MALLOBAUDE_BASE}#conclusion-1`, route: "The published canonical conclusion joins the opening record in Nagash." },
  { id: "MAL-END-02", title: "The Triumph of Louen", x: -32, y: -37, kind: "ending", url: `${MALLOBAUDE_BASE}#conclusion-2` },
  { id: "MAL-END-03", title: "The Vampire King", x: -32, y: 13.5, kind: "ending", url: `${MALLOBAUDE_BASE}#conclusion-3` },
];

const PRELUDE_EDGES = [
  { source: "MAL-S01", target: "MAL-S02", label: "Continue" },
  { source: "MAL-S02", target: "MAL-REPEAT-S02", label: "Another Dukedom", curvature: 0.24 },
  { source: "MAL-REPEAT-S02", target: "MAL-S02", label: "Try again", curvature: 0.24 },
  { source: "MAL-S02", target: "MAL-S03", label: "Aquitaine selected" },
  { source: "MAL-S03", target: "MAL-S04", label: "Continue" },
  { source: "MAL-S04", target: "MAL-S05", label: "Continue" },
  { source: "MAL-S05", target: "MAL-REPEAT-S05", label: "Another Dukedom", curvature: 0.24 },
  { source: "MAL-REPEAT-S05", target: "MAL-S05", label: "Try again", curvature: 0.24 },
  { source: "MAL-S05", target: "MAL-REVELATION", label: "Reveal Mallobaude" },
  { source: "MAL-REVELATION", target: "MAL-S05", label: "Return", curvature: 0.2 },
  { source: "MAL-REVELATION", target: "MAL-RED-DUKE", label: "Optional interlude" },
  { source: "MAL-RED-DUKE", target: "MAL-REVELATION", label: "Return", curvature: 0.2 },
  { source: "MAL-REVELATION", target: "MAL-ASRAI", label: "Alliance changes" },
  { source: "MAL-ASRAI", target: "MAL-REVELATION", label: "Return", curvature: 0.2 },
  { source: "MAL-S05", target: "MAL-S06", label: "Quenelles selected" },
  { source: "MAL-S06", target: "MAL-S07", label: "Mallobaude wins" },
  { source: "MAL-S06", target: "MAL-S11", label: "Louen wins" },
  { source: "MAL-S07", target: "MAL-REPEAT-S07", label: "Another Dukedom", curvature: 0.24 },
  { source: "MAL-REPEAT-S07", target: "MAL-S07", label: "Try again", curvature: 0.24 },
  { source: "MAL-S07", target: "MAL-S08", label: "La Maisontaal detour" },
  { source: "MAL-S08", target: "MAL-S09", label: "Rebels win" },
  { source: "MAL-S08", target: "MAL-S07", label: "Loyalists win", curvature: 0.35 },
  { source: "MAL-S09", target: "MAL-S07", label: "Return", curvature: 0.22 },
  { source: "MAL-S07", target: "MAL-S10", label: "Couronne selected" },
  { source: "MAL-S11", target: "MAL-REPEAT-S11", label: "Continue pursuit", curvature: 0.24 },
  { source: "MAL-REPEAT-S11", target: "MAL-S11", label: "Continue pursuit", curvature: 0.24 },
  { source: "MAL-S11", target: "MAL-S12", label: "Mousillon selected" },
  { source: "MAL-S10", target: "MAL-END-01", label: "Loyalists win" },
  { source: "MAL-S10", target: "MAL-END-03", label: "Mallobaude wins" },
  { source: "MAL-S12", target: "MAL-END-01", label: "Gilles returns", curvature: 0.35 },
  { source: "MAL-S12", target: "MAL-END-02", label: "Louen survives" },
  { source: "MAL-S12", target: "MAL-END-03", label: "Mallobaude wins", curvature: -0.35 },
];

const COLORS = {
  event: "#5f594f",
  battle: "#9f3027",
  playable: "#c7a45b",
  ending: "#d6ba76",
  route: "#58789b",
  dim: "#2c2925",
  edge: "#524a41",
  edgeActive: "#c7a45b",
  prelude: "#58789b",
  sacred: "#e0b85b",
};

const KIND_LABELS = {
  event: "Story event",
  battle: "Narrative battle",
  playable: "Playable battle",
  ending: "Official alternate",
  route: "Repeat route",
};

const state = {
  graph: null,
  renderer: null,
  nodes: new Map(),
  activeVolumes: new Set(["prelude", ...BOOKS.map((book) => book.id)]),
  activeKinds: new Set(["event", "battle", "playable", "ending"]),
  selectedNode: null,
  hoveredNode: null,
  hoveredEdge: null,
  selectedNeighbors: new Set(),
  authoredPositions: new Map(),
  sacredTimeline: true,
  sacredNodes: new Set(),
  sacredEdges: new Set(),
  sacredCanvas: null,
};

const graphContainer = document.querySelector("#story-graph");
const loading = document.querySelector("#graph-loading");
const details = document.querySelector("#graph-details");
const searchInput = document.querySelector("#graph-search");
const searchResults = document.querySelector("#search-results");

init().catch((error) => {
  console.error(error);
  loading.innerHTML = `<p>Unable to assemble the graph. The research pages remain available from the navigation above.</p>`;
  loading.classList.add("graph-load-error");
});

async function init() {
  const volumeResults = await Promise.all(BOOKS.map(loadBook));
  const graph = new Graph({ type: "directed", multi: true, allowSelfLoops: true });
  state.graph = graph;

  addPrelude(graph, PRELUDE_NODES);

  let previousVolumeLast = null;
  const allEvents = [];

  volumeResults.forEach(({ book, events, battles }) => {
    const battleAssignments = assignBattlesToEvents(events, battles);

    events.forEach((event, localIndex) => {
      const matches = battleAssignments.get(event.id) || [];
      const playable = matches.some((battle) => battle.playable);
      const kind = playable ? "playable" : matches.length ? "battle" : "event";
      const position = volumeGridPosition(book, localIndex);
      const node = {
        ...event,
        kind,
        battles: matches,
        book,
        volume: book.id,
        provenance: "canon",
        x: position.x,
        y: position.y,
        url: `${book.path}#${event.chapterId}`,
      };

      state.nodes.set(node.id, node);
      allEvents.push(node);
      graph.addNode(node.id, {
        x: node.x,
        y: node.y,
        size: nodeSize(kind),
        color: COLORS[kind],
        label: node.title,
        shape: "circle",
        kind,
        volume: book.id,
        provenance: "canon",
        ...canonBorderAttributes(),
      });

      if (localIndex > 0) {
        const previous = events[localIndex - 1].id;
        graph.addDirectedEdgeWithKey(`sequence:${previous}:${node.id}`, previous, node.id, {
          path: "line",
          head: "arrow",
          color: COLORS.edge,
          size: 1.05,
          label: "Then",
          relation: "sequence",
        });
      }
    });

    if (previousVolumeLast && events[0]) {
      graph.addDirectedEdgeWithKey(`volume:${previousVolumeLast}:${events[0].id}`, previousVolumeLast, events[0].id, {
        path: "curved",
        head: "arrow",
        curvature: 0.12,
        color: "#806b3f",
        size: 1.4,
        label: `Continue to ${book.title}`,
        relation: "volume",
      });
    }

    previousVolumeLast = events.at(-1)?.id || previousVolumeLast;
  });

  addOfficialAlternate(graph);
  connectPreludeToCanon(graph);
  identifySacredTimeline(graph);
  rememberAuthoredPositions(graph);
  restoreSavedPositions(graph);
  buildRenderer(graph);
  bindControls();
  updateTotals(allEvents);
  if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
    document.documentElement.dataset.graphDiagnostics = JSON.stringify([...state.nodes.values()].map((node) => ({
      id: node.id,
      title: node.title,
      volume: node.volume,
      kind: node.kind,
      battles: (node.battles || []).map((battle) => battle.id),
    })));
  }
  loading.hidden = true;
}

async function loadBook(book) {
  const response = await fetch(book.path);
  if (!response.ok) throw new Error(`Could not load ${book.title}: ${response.status}`);
  const html = await response.text();
  const doc = new DOMParser().parseFromString(html, "text/html");
  return {
    book,
    events: parseEvents(doc, book),
    battles: parseBattles(doc, book),
  };
}

function parseEvents(doc, book) {
  const events = [];
  doc.querySelectorAll(".chapter-block").forEach((chapter, chapterIndex) => {
    const chapterId = chapter.id;
    const chapterTitle = cleanText(chapter.querySelector(".chapter-heading h3"));
    const chapterLabel = cleanText(chapter.querySelector(".chapter-heading span"));
    const dateBand = cleanText(chapter.querySelector(".chapter-heading > p"));

    chapter.querySelectorAll(".chronology-entry").forEach((entry, eventIndex) => {
      const id = cleanText(entry.querySelector(".entry-index small"));
      const sources = [...entry.querySelectorAll(".source-list li")].map(cleanText);
      events.push({
        id,
        title: cleanText(entry.querySelector(".entry-body > h3")),
        summary: cleanText(entry.querySelector(".entry-body > p")),
        consequence: cleanText(entry.querySelector(".consequence p")),
        sources,
        chapterId,
        chapterKey: id.replace(/-E\d+$/i, ""),
        chapterTitle,
        chapterLabel,
        dateBand,
        chapterIndex,
        eventIndex,
        pagesI: parsePages(sources, "I"),
        pagesII: parsePages(sources, "II"),
        volume: book.id,
      });
    });
  });
  return events;
}

function parseBattles(doc, book) {
  const section = doc.querySelector('section[aria-labelledby="battles-title"]');
  if (!section) return [];
  const cards = [...section.querySelectorAll(".battle-card")];

  if (cards.length) {
    return cards.map((card) => {
      const fields = {};
      card.querySelectorAll("dl > div").forEach((row) => {
        fields[cleanText(row.querySelector("dt")).toLowerCase()] = cleanText(row.querySelector("dd"));
      });
      const id = cleanText(card.querySelector(".battle-card-header > span"));
      const sources = [...card.querySelectorAll(".source-list li")].map(cleanText);
      const officialSupport = fields["official support"] || "";
      const pageText = [...sources, officialSupport];
      return {
        id,
        title: cleanText(card.querySelector(".battle-card-header h3")),
        location: cleanText(card.querySelector(".battle-card-header p")),
        outcome: fields["canonical result"] || "",
        officialSupport,
        sources,
        chapterKey: id.replace(/-B\d+$/i, ""),
        pagesI: parsePages(pageText, "I"),
        pagesII: parsePages(pageText, "II"),
        playable: isPlayableSupport(officialSupport),
        volume: book.id,
      };
    });
  }

  return [...section.querySelectorAll(".scenario-table tbody tr")].map((row) => {
    const cells = [...row.querySelectorAll("td")].map(cleanText);
    const [id, title, outcome, officialSupport] = cells;
    const pageText = [officialSupport || ""];
    return {
      id,
      title,
      location: "",
      outcome,
      officialSupport,
      sources: officialSupport ? [officialSupport] : [],
      chapterKey: id.replace(/-B\d+$/i, ""),
      pagesI: parsePages(pageText, "I"),
      pagesII: parsePages(pageText, "II"),
      playable: isPlayableSupport(officialSupport),
      volume: book.id,
    };
  }).filter((battle) => /-B\d+$/i.test(battle.id));
}

function assignBattlesToEvents(events, battles) {
  const assignments = new Map();

  battles.forEach((battle) => {
    const chapterEvents = events.filter((event) => event.chapterKey === battle.chapterKey);
    let candidates = chapterEvents
      .map((event) => ({ event, score: battleEventScore(event, battle) }))
      .filter(({ score }) => Number.isFinite(score))
      .sort((a, b) => b.score - a.score || a.event.eventIndex - b.event.eventIndex);

    if (!candidates.length) {
      candidates = events
        .map((event) => ({ event, score: battleEventScore(event, battle) }))
        .filter(({ score }) => Number.isFinite(score))
        .sort((a, b) => b.score - a.score || a.event.chapterIndex - b.event.chapterIndex || a.event.eventIndex - b.event.eventIndex);
    }

    const best = candidates[0]?.event;
    if (!best) return;
    const assigned = assignments.get(best.id) || [];
    assigned.push(battle);
    assignments.set(best.id, assigned);
  });

  return assignments;
}

function battleEventScore(event, battle) {
  const sourceOverlap = setIntersectionSize(event.pagesI, battle.pagesI);
  const rulesOverlap = setIntersectionSize(event.pagesII, battle.pagesII);
  const eventTitleWords = meaningfulWords(event.title);
  const eventBodyWords = meaningfulWords(`${event.title} ${event.summary}`);
  const battleTitleWords = meaningfulWords(battle.title);
  const battleContextWords = meaningfulWords(`${battle.title} ${battle.location}`);
  const titleMatches = setIntersectionSize(eventTitleWords, battleTitleWords);
  const contextMatches = setIntersectionSize(eventBodyWords, battleContextWords);
  const normalizedEvent = normalize(`${event.title} ${event.summary}`);
  const normalizedBattle = normalize(battle.title.replace(/^(battle|siege|defence|defense|fall) (of|at) /i, ""));
  const phraseMatch = normalizedBattle.length > 5 && normalizedEvent.includes(normalizedBattle) ? 45 : 0;

  if (!sourceOverlap && !rulesOverlap && !titleMatches && !contextMatches && !phraseMatch) {
    return Number.NEGATIVE_INFINITY;
  }

  return (rulesOverlap * 120) + (sourceOverlap * 4) + (titleMatches * 24) + (contextMatches * 6) + phraseMatch;
}

function parsePages(chunks, book) {
  const pages = new Set();
  chunks.forEach((chunk) => {
    const text = String(chunk);
    const marker = book === "I"
      ? /(?:Book\s+I\b[^0-9]*|(?:^|[;·])\s*I(?!I)\s+)([0-9][0-9\s,–—-]*)/i
      : /(?:Book\s+II\b[^0-9]*|(?:^|[;·])\s*II\s+)([0-9][0-9\s,–—-]*)/i;
    const match = text.match(marker);
    if (!match) return;
    const pageExpression = match[1];
    pageExpression.split(",").forEach((part) => {
      const range = part.trim().match(/^(\d+)\s*[–—-]\s*(\d+)$/);
      if (range) {
        const start = Number(range[1]);
        const end = Number(range[2]);
        for (let page = start; page <= end; page += 1) pages.add(page);
        return;
      }
      const single = part.trim().match(/^\d+$/);
      if (single) pages.add(Number(single[0]));
    });
  });
  return pages;
}

function isPlayableSupport(support = "") {
  const text = support.toLowerCase();
  if (!text) return false;
  if (/no (?:dedicated |naval |battlefield |playable )?scenario|reported after the fact|scenario prologue only|briefly reported/.test(text)) return false;
  if (/threshold recap/.test(text)) return false;
  return /scenario|campaign|linked framework/.test(text);
}

function volumeGridPosition(book, index) {
  const columns = 6;
  const row = Math.floor(index / columns);
  const rawColumn = index % columns;
  const column = row % 2 === 0 ? rawColumn : columns - 1 - rawColumn;
  return {
    x: book.x + column * 5.5,
    y: 46 - row * 9.5,
  };
}

function addPrelude(graph, preludeNodes) {
  preludeNodes.forEach((node) => {
    const fullNode = {
      ...node,
      volume: "prelude",
      provenance: "prelude",
      book: { id: "prelude", roman: "P", title: "The Revolt of Mallobaude" },
      chapterLabel: node.kind === "route" ? "Campaign routing" : "Standalone campaign prelude",
      chapterTitle: node.kind === "route" ? "Repeat route" : "The Bretonnian Civil War",
      summary: node.summary || "This campaign stage remains on the standalone Revolt of Mallobaude site.",
      sources: [],
      battles: [],
    };
    state.nodes.set(node.id, fullNode);
    graph.addNode(node.id, {
      x: node.x,
      y: node.y,
      size: node.kind === "ending" ? 9 : nodeSize(node.kind),
      color: COLORS[node.kind],
      label: node.label || node.title,
      shape: "circle",
      kind: node.kind,
      routeForKind: node.routeForKind,
      volume: "prelude",
      provenance: "prelude",
      labelVisibility: node.kind === "route" ? "visible" : "auto",
      ...preludeBorderAttributes(),
    });
  });

  PRELUDE_EDGES.forEach(({ source, target, label, curvature }, index) => {
    graph.addDirectedEdgeWithKey(`prelude:${index}:${source}:${target}`, source, target, {
      path: curvature === undefined ? "line" : "curved",
      head: "arrow",
      ...(curvature === undefined ? {} : { curvature }),
      color: "#496681",
      size: 1.2,
      label,
      relation: "prelude",
    });
  });
}

function addOfficialAlternate(graph) {
  const id = "ARC-OFFICIAL-ALT-01";
  const branchPoint = graph.hasNode("ARC-C5-E01") ? graph.getNodeAttributes("ARC-C5-E01") : { x: BOOKS.at(-1).x, y: 0 };
  const node = {
    id,
    title: "The apocalypse is halted",
    summary: "In the published Halting the Apocalypse campaign, an Incarnate Host victory explicitly averts the world's ending, at least for an unknown time.",
    consequence: "The official rules stop here; what follows is deliberately left unresolved.",
    sources: ["Archaon Book II · PDF pp. 11–12, 79–80"],
    chapterId: "scenarios-title",
    chapterLabel: "Official rules branch",
    chapterTitle: "Halting the Apocalypse",
    kind: "ending",
    battles: [],
    book: BOOKS.at(-1),
    volume: "archaon",
    provenance: "official-alternate",
    x: branchPoint.x + 15,
    y: branchPoint.y - 12,
    url: "../research/archaon/#scenarios-title",
  };
  state.nodes.set(id, node);
  graph.addNode(id, {
    x: node.x,
    y: node.y,
    size: nodeSize("ending"),
    color: COLORS.ending,
    label: node.title,
    shape: "square",
    kind: "ending",
    volume: "archaon",
    provenance: "official-alternate",
    ...alternateBorderAttributes(),
  });

  if (graph.hasNode("ARC-C5-E01")) {
    graph.addDirectedEdgeWithKey("official-alt:archaon", "ARC-C5-E01", id, {
      path: "curved",
      head: "arrow",
      curvature: -0.24,
      color: COLORS.edgeActive,
      size: 1.6,
      relation: "official-alternate",
      label: "Incarnate Host victory",
    });
  }
}

function connectPreludeToCanon(graph) {
  if (!graph.hasNode("MAL-END-01") || !graph.hasNode("NAG-P-E04")) return;
  graph.addDirectedEdgeWithKey("prelude-to-nagash", "MAL-END-01", "NAG-P-E04", {
    path: "curved",
    head: "arrow",
    curvature: 0.15,
    color: "#9b824d",
    size: 1.5,
    relation: "source-bridge",
    label: "Continues in Nagash",
  });
}

function borderAttributes(outerSize, outerColor, middleSize, middleColor, innerSize, innerColor) {
  return {
    borderOuterSize: outerSize,
    borderOuterColor: outerColor,
    borderMiddleSize: middleSize,
    borderMiddleColor: middleColor,
    borderInnerSize: innerSize,
    borderInnerColor: innerColor,
  };
}

function canonBorderAttributes() {
  return borderAttributes(0.11, "#f0e6d0", 0.07, "#0b0b0b", 0.07, "#f0e6d0");
}

function preludeBorderAttributes() {
  return borderAttributes(0.16, COLORS.prelude, 0.07, "#0b0b0b", 0, COLORS.prelude);
}

function alternateBorderAttributes() {
  return borderAttributes(0.08, "#f0e6d0", 0.04, "#0b0b0b", 0, "#f0e6d0");
}

function identifySacredTimeline(graph) {
  const preludeNodes = new Set(SACRED_PRELUDE_PATH);
  state.sacredNodes = new Set();
  state.sacredEdges = new Set();

  graph.forEachNode((node, attributes) => {
    if (attributes.provenance === "canon" || preludeNodes.has(node)) {
      state.sacredNodes.add(node);
      graph.setNodeAttribute(node, "sacred", true);
    }
  });

  graph.forEachEdge((edge, attributes, source, target) => {
    const isBookSequence = attributes.relation === "sequence" || attributes.relation === "volume";
    const isPreludeSequence = attributes.relation === "prelude" && SACRED_PRELUDE_EDGES.has(`${source}:${target}`);
    const isBridge = attributes.relation === "source-bridge";
    if (isBookSequence || isPreludeSequence || isBridge) {
      state.sacredEdges.add(edge);
      graph.setEdgeAttribute(edge, "sacred", true);
    }
  });
}

function buildRenderer(graph) {
  const renderer = new Sigma(graph, graphContainer, {
    primitives: {
      depthLayers: ["edges", "sacredEdges", "nodes", "topEdges", "sacredNodes", "topNodes"],
      nodes: {
        shapes: [sdfCircle(), sdfSquare({ cornerRadius: 0 })],
        variables: {
          borderOuterSize: { type: "number", default: 0.11 },
          borderOuterColor: { type: "color", default: "#f0e6d0" },
          borderMiddleSize: { type: "number", default: 0.07 },
          borderMiddleColor: { type: "color", default: "#0b0b0b" },
          borderInnerSize: { type: "number", default: 0.07 },
          borderInnerColor: { type: "color", default: "#f0e6d0" },
        },
        layers: [
          layerBorder({
            borders: [
              { size: { attribute: "borderOuterSize" }, color: { attribute: "borderOuterColor" }, mode: "relative" },
              { size: { attribute: "borderMiddleSize" }, color: { attribute: "borderMiddleColor" }, mode: "relative" },
              { size: { attribute: "borderInnerSize" }, color: { attribute: "borderInnerColor" }, mode: "relative" },
              { size: 0, color: { attribute: "color" }, fill: true },
            ],
          }),
        ],
        label: {
          font: { family: "Georgia, serif", size: 13, weight: "normal" },
          color: "#e6ddca",
          margin: 4,
        },
        backdrop: {
          color: { attribute: "backdropColor", default: "rgba(11, 11, 11, 0.94)" },
          shadowColor: { attribute: "backdropShadowColor", default: "rgba(0, 0, 0, 0.65)" },
          shadowBlur: { attribute: "backdropShadowBlur", default: 12 },
          padding: { attribute: "backdropPadding", default: 5 },
        },
      },
      edges: {
        paths: [pathLine(), pathCurved(), pathLoop()],
        extremities: [extremityArrow({ lengthRatio: 5, widthRatio: 3.4 })],
        layers: [layerPlain()],
        defaultHead: "arrow",
        defaultTail: "none",
        label: {
          font: { family: "Georgia, serif", size: 11, weight: "normal" },
          color: "#ded2bc",
          position: "auto",
          margin: 5,
        },
      },
    },
    styles: {
      nodes: [
        DEPTHLESS_STYLES.nodes,
        {
          shape: { attribute: "shape", defaultValue: "circle" },
          borderOuterSize: { attribute: "borderOuterSize", defaultValue: 0.11 },
          borderOuterColor: { attribute: "borderOuterColor", defaultValue: "#f0e6d0" },
          borderMiddleSize: { attribute: "borderMiddleSize", defaultValue: 0.07 },
          borderMiddleColor: { attribute: "borderMiddleColor", defaultValue: "#0b0b0b" },
          borderInnerSize: { attribute: "borderInnerSize", defaultValue: 0.07 },
          borderInnerColor: { attribute: "borderInnerColor", defaultValue: "#f0e6d0" },
          labelColor: "#e6ddca",
          labelFont: "Georgia, serif",
          labelSize: 13,
          depth: "nodes",
          cursor: "grab",
          backdropArea: "node",
          backdropVisibility: "hidden",
        },
      ],
      edges: [
        DEPTHLESS_STYLES.edges,
        {
          path: { attribute: "path", defaultValue: "line" },
          head: { attribute: "head", defaultValue: "arrow" },
          tail: "none",
          curvature: { attribute: "curvature", defaultValue: 0 },
          labelColor: "#ded2bc",
          labelFont: "Georgia, serif",
          labelSize: 11,
          labelPosition: "auto",
          depth: "edges",
          cursor: "pointer",
        },
      ],
    },
    settings: {
      allowInvalidContainer: false,
      itemSizesReference: "screen",
      autoRescale: "once",
      labelDensity: 0.08,
      labelGridCellSize: 110,
      labelRenderedSizeThreshold: 14,
      renderEdgeLabels: true,
      minEdgeThickness: 0.8,
      enableEdgeEvents: true,
      enableNodeDrag: true,
      enableCameraMouseRotation: false,
      minCameraRatio: 0.04,
      maxCameraRatio: 2.5,
    },
    nodeReducer: (node, data, attributes) => reduceNode(node, data, attributes),
    edgeReducer: (edge, data, attributes) => reduceEdge(edge, data, attributes),
  });

  state.renderer = renderer;
  renderer.setCustomBBox(renderer.getBBox());
  setupSacredTimelineLayer(renderer, graph);

  renderer.on("enterNode", ({ node }) => {
    state.hoveredNode = node;
    graphContainer.classList.add("is-node-hovered");
    renderer.refresh();
  });

  renderer.on("leaveNode", () => {
    state.hoveredNode = null;
    if (!graphContainer.classList.contains("is-dragging-node")) graphContainer.classList.remove("is-node-hovered");
    renderer.refresh();
  });

  renderer.on("enterEdge", ({ edge }) => {
    state.hoveredEdge = edge;
    renderer.refresh();
  });

  renderer.on("leaveEdge", () => {
    state.hoveredEdge = null;
    renderer.refresh();
  });

  renderer.on("clickNode", ({ node }) => selectNode(node, true));
  renderer.on("clickStage", () => clearSelection());
  bindNodeDragging(renderer, graph);
}

function bindNodeDragging(renderer, graph) {
  renderer.on("nodeDragStart", () => {
    graphContainer.classList.add("is-dragging-node");
  });

  renderer.on("nodeDrag", ({ allDraggedNodes }) => {
    allDraggedNodes.forEach((node) => {
      const position = graph.getNodeAttributes(node);
      const record = state.nodes.get(node);
      if (record) Object.assign(record, { x: position.x, y: position.y });
    });
  });

  renderer.on("nodeDragEnd", () => {
    saveCustomPositions(graph);
    graphContainer.classList.remove("is-dragging-node");
    graphContainer.classList.remove("is-node-hovered");
  });
}

function setupSacredTimelineLayer(renderer, graph) {
  const canvas = renderer.createCanvas("sacred-timeline", {
    beforeLayer: "stage",
    style: {
      inset: "0",
      pointerEvents: "none",
    },
  });
  state.sacredCanvas = canvas;

  const draw = () => drawSacredTimeline(renderer, graph, canvas);
  renderer.on("afterRender", draw);
  renderer.on("resize", draw);
  requestAnimationFrame(draw);
}

function drawSacredTimeline(renderer, graph, canvas) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const { width, height } = renderer.getDimensions();
  const pixelRatio = window.devicePixelRatio || 1;
  const scaledWidth = Math.max(1, Math.round(width * pixelRatio));
  const scaledHeight = Math.max(1, Math.round(height * pixelRatio));
  if (canvas.width !== scaledWidth || canvas.height !== scaledHeight) {
    canvas.width = scaledWidth;
    canvas.height = scaledHeight;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  }

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.clearRect(0, 0, width, height);
  if (!state.sacredTimeline) return;

  const visibleSacredEdges = [...state.sacredEdges].filter((edge) => {
    const source = graph.source(edge);
    const target = graph.target(edge);
    return nodeIsVisible(graph.getNodeAttributes(source)) && nodeIsVisible(graph.getNodeAttributes(target));
  });

  context.save();
  context.globalCompositeOperation = "lighter";
  context.lineCap = "round";
  context.lineJoin = "round";

  context.strokeStyle = "rgba(224, 184, 91, 0.13)";
  context.lineWidth = 5;
  context.shadowColor = "rgba(255, 213, 105, 0.65)";
  context.shadowBlur = 10;
  traceSacredEdges(context, renderer, graph, visibleSacredEdges);
  context.stroke();

  context.strokeStyle = "rgba(255, 232, 160, 0.23)";
  context.lineWidth = 1.8;
  context.shadowBlur = 4;
  traceSacredEdges(context, renderer, graph, visibleSacredEdges);
  context.stroke();

  context.strokeStyle = "rgba(255, 222, 128, 0.2)";
  context.lineWidth = 1.25;
  context.shadowBlur = 6;
  state.sacredNodes.forEach((node) => {
    if (!graph.hasNode(node)) return;
    const attributes = graph.getNodeAttributes(node);
    if (!nodeIsVisible(attributes)) return;
    const displayData = renderer.getNodeDisplayData(node);
    if (!displayData || displayData.visibility === "hidden") return;
    const position = renderer.graphToViewport({ x: attributes.x, y: attributes.y });
    const radius = Math.max(3, renderer.scaleSize(displayData.size) + 3.5);
    context.beginPath();
    context.arc(position.x, position.y, radius, 0, Math.PI * 2);
    context.stroke();
  });

  context.restore();
}

function traceSacredEdges(context, renderer, graph, edges) {
  context.beginPath();
  edges.forEach((edge) => {
    const sourceAttributes = graph.getNodeAttributes(graph.source(edge));
    const targetAttributes = graph.getNodeAttributes(graph.target(edge));
    const edgeAttributes = graph.getEdgeAttributes(edge);
    const source = renderer.graphToViewport({ x: sourceAttributes.x, y: sourceAttributes.y });
    const target = renderer.graphToViewport({ x: targetAttributes.x, y: targetAttributes.y });
    context.moveTo(source.x, source.y);

    if (edgeAttributes.path === "curved") {
      const curvature = Number(edgeAttributes.curvature) || 0;
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const midpointX = (source.x + target.x) / 2;
      const midpointY = (source.y + target.y) / 2;
      const controlX = midpointX - dy * curvature;
      const controlY = midpointY + dx * curvature;
      context.quadraticCurveTo(controlX, controlY, target.x, target.y);
      return;
    }

    context.lineTo(target.x, target.y);
  });
}

function rememberAuthoredPositions(graph) {
  graph.forEachNode((node, attributes) => {
    state.authoredPositions.set(node, { x: attributes.x, y: attributes.y });
  });
}

function restoreSavedPositions(graph) {
  const positions = readSavedPositions();
  Object.entries(positions).forEach(([node, position]) => {
    if (!graph.hasNode(node) || !validPosition(position)) return;
    graph.mergeNodeAttributes(node, { x: position.x, y: position.y });
    const record = state.nodes.get(node);
    if (record) Object.assign(record, position);
  });
}

function saveCustomPositions(graph) {
  const positions = {};
  graph.forEachNode((node, attributes) => {
    const authored = state.authoredPositions.get(node);
    if (!authored || (Math.abs(attributes.x - authored.x) < 0.001 && Math.abs(attributes.y - authored.y) < 0.001)) return;
    positions[node] = { x: attributes.x, y: attributes.y };
  });

  try {
    if (Object.keys(positions).length) localStorage.setItem(POSITION_STORAGE_KEY, JSON.stringify(positions));
    else localStorage.removeItem(POSITION_STORAGE_KEY);
  } catch {
    // The graph remains draggable even when browser storage is unavailable.
  }
}

function readSavedPositions() {
  try {
    const value = JSON.parse(localStorage.getItem(POSITION_STORAGE_KEY) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function validPosition(position) {
  return position && Number.isFinite(position.x) && Number.isFinite(position.y);
}

function resetNodePositions() {
  state.graph.updateEachNodeAttributes((node, attributes) => {
    const authored = state.authoredPositions.get(node);
    if (!authored) return attributes;
    const record = state.nodes.get(node);
    if (record) Object.assign(record, authored);
    return { ...attributes, x: authored.x, y: authored.y };
  }, { attributes: ["x", "y"] });

  try {
    localStorage.removeItem(POSITION_STORAGE_KEY);
  } catch {
    // Resetting the visible layout still succeeds when storage is unavailable.
  }

  state.renderer.setCustomBBox(null);
  state.renderer.refresh();
  state.renderer.setCustomBBox(state.renderer.getBBox());
}

function reduceNode(node, data, attributes) {
  const next = { ...data };
  if (!nodeIsVisible(attributes)) {
    next.visibility = "hidden";
    return next;
  }

  const selected = state.selectedNode === node;
  const hovered = state.hoveredNode === node;
  if (state.sacredTimeline && state.sacredNodes.has(node)) {
    next.borderOuterColor = COLORS.sacred;
    next.depth = "sacredNodes";
  }
  if (state.selectedNode && !selected && !state.selectedNeighbors.has(node)) {
    next.color = COLORS.dim;
    next.label = "";
    next.labelVisibility = "hidden";
  }
  if (selected || hovered) {
    next.size = data.size * (selected ? 1.55 : 1.3);
    next.labelVisibility = "visible";
    next.backdropVisibility = "visible";
    next.backdropColor = "rgba(11, 11, 11, 0.92)";
    next.backdropShadowColor = selected ? "rgba(224, 184, 91, 0.72)" : "rgba(0, 0, 0, 0.72)";
    next.backdropShadowBlur = selected ? 18 : 12;
    next.backdropPadding = 5;
    next.depth = "topNodes";
    next.zIndex = 10;
  }
  return next;
}

function reduceEdge(edge, data, attributes) {
  const next = { ...data };
  const source = state.graph.source(edge);
  const target = state.graph.target(edge);
  const sourceData = state.graph.getNodeAttributes(source);
  const targetData = state.graph.getNodeAttributes(target);

  if (!nodeIsVisible(sourceData) || !nodeIsVisible(targetData)) {
    next.visibility = "hidden";
    return next;
  }

  const selectedConnection = state.selectedNode && (source === state.selectedNode || target === state.selectedNode);
  const hoveredConnection = state.hoveredNode && (source === state.hoveredNode || target === state.hoveredNode);
  const hovered = state.hoveredEdge === edge;
  const showLabel = hovered;

  if (state.sacredTimeline && state.sacredEdges.has(edge)) {
    next.color = COLORS.sacred;
    next.size = Math.max(1.45, data.size || 1);
    next.depth = "sacredEdges";
    next.zIndex = 2;
  }

  if (state.selectedNode) {
    const connected = selectedConnection;
    next.color = connected ? COLORS.edgeActive : "#25231f";
    next.size = connected ? Math.max(1.8, data.size || 1) : 0.35;
    next.depth = connected ? "topEdges" : "edges";
    next.zIndex = connected ? 5 : 0;
  }

  if (!state.selectedNode && hoveredConnection) {
    next.color = COLORS.edgeActive;
    next.size = Math.max(1.55, data.size || 1);
    next.depth = "topEdges";
    next.zIndex = 4;
  }

  if (hovered) {
    next.color = "#f0e6d0";
    next.size = Math.max(2.2, data.size || 1);
    next.depth = "topEdges";
    next.zIndex = 7;
  }

  next.labelVisibility = showLabel ? "visible" : "hidden";
  if (!showLabel) next.label = "";
  return next;
}

function nodeIsVisible(data) {
  const kindVisible = data.kind === "route" ? state.activeKinds.has(data.routeForKind) : state.activeKinds.has(data.kind);
  return state.activeVolumes.has(data.volume) && kindVisible;
}

function bindControls() {
  document.querySelectorAll('input[name="volume"]').forEach((input) => {
    input.addEventListener("change", () => {
      toggleSet(state.activeVolumes, input.value, input.checked);
      state.renderer.refresh();
    });
  });

  document.querySelectorAll('input[name="kind"]').forEach((input) => {
    input.addEventListener("change", () => {
      toggleSet(state.activeKinds, input.value, input.checked);
      state.renderer.refresh();
    });
  });

  document.querySelector("#sacred-timeline").addEventListener("change", (event) => {
    state.sacredTimeline = event.currentTarget.checked;
    state.renderer.refresh();
  });

  searchInput.addEventListener("input", renderSearchResults);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") clearSearch();
    if (event.key === "Enter") {
      const first = searchResults.querySelector("button");
      if (first) first.click();
    }
  });
  document.querySelector("#clear-search").addEventListener("click", clearSearch);
  document.querySelector("#reset-graph").addEventListener("click", resetGraph);
}

function renderSearchResults() {
  const query = normalize(searchInput.value);
  searchResults.replaceChildren();
  if (query.length < 2) return;

  const matches = [...state.nodes.values()]
    .map((node) => ({ node, score: searchScore(node, query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.node.title.localeCompare(b.node.title));

  matches.slice(0, 8).forEach(({ node }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "search-result";
    button.innerHTML = `<strong>${escapeHtml(node.title)}</strong><small>${escapeHtml(volumeLabel(node))} · ${escapeHtml(kindLabel(node))}</small>`;
    button.addEventListener("click", () => {
      ensureNodeVisible(node);
      selectNode(node.id, true);
      searchResults.replaceChildren();
    });
    searchResults.append(button);
  });

  if (!matches.length) {
    searchResults.innerHTML = '<p class="search-more">No matching event</p>';
  } else if (matches.length > 8) {
    const more = document.createElement("p");
    more.className = "search-more";
    more.textContent = `${matches.length - 8} more matches—keep typing to narrow the list.`;
    searchResults.append(more);
  }
}

function searchScore(node, query) {
  const title = normalize(node.title);
  const supporting = normalize([
    node.summary,
    node.consequence,
    node.chapterTitle,
    node.dateBand,
    ...(node.battles || []).flatMap((battle) => [battle.title, battle.location, battle.outcome]),
  ].join(" "));
  if (title === query) return 100;
  if (title.startsWith(query)) return 70;
  if (title.includes(query)) return 50;
  if (supporting.includes(query)) return 20;
  return 0;
}

function selectNode(nodeId, moveCamera = false) {
  const node = state.nodes.get(nodeId);
  if (!node) return;
  state.selectedNode = nodeId;
  state.selectedNeighbors = new Set(state.graph.neighbors(nodeId));
  renderDetails(node);
  state.renderer.refresh();

  if (moveCamera) {
    const displayData = state.renderer.getNodeDisplayData(nodeId);
    if (displayData) {
      const connectionCount = state.graph.degree(nodeId);
      const ratio = connectionCount >= 5 ? 0.29 : connectionCount >= 3 ? 0.23 : 0.18;
      state.renderer.getCamera().animate({ x: displayData.x, y: displayData.y, ratio }, { duration: 550 });
    }
  }
}

function clearSelection() {
  state.selectedNode = null;
  state.hoveredEdge = null;
  state.selectedNeighbors = new Set();
  renderEmptyDetails();
  state.renderer.refresh();
}

function renderDetails(node) {
  const sourceBadge = node.provenance === "canon"
    ? "Published canon"
    : node.provenance === "prelude"
      ? "Standalone fan-book prelude"
      : "Official noncanonical result";
  const sourceClass = node.provenance === "prelude" ? "prelude-source" : "";
  const battleMarkup = (node.battles || []).map((battle) => `
    <div class="battle-reference">
      <strong>${escapeHtml(battle.title)}</strong>
      ${battle.outcome ? `<p>${escapeHtml(battle.outcome)}</p>` : ""}
      ${battle.officialSupport ? `<p class="battle-support">${escapeHtml(battle.officialSupport)}</p>` : ""}
    </div>
  `).join("");
  const sourcesMarkup = (node.sources || []).map((source) => `<li>${escapeHtml(source)}</li>`).join("");
  const linkLabel = node.provenance === "prelude" ? "Open this stage on the Mallobaude site →" : "Open the complete research entry →";
  const connectionMarkup = renderConnections(node.id);

  details.innerHTML = `
    <div class="details-content">
      <div class="details-meta">
        <span class="kind-${escapeHtml(node.kind)}">${escapeHtml(kindLabel(node))}</span>
        <span class="${sourceClass}">${escapeHtml(sourceBadge)}</span>
        <span>${escapeHtml(volumeLabel(node))}</span>
      </div>
      <p class="details-id">${escapeHtml(node.id)}</p>
      <h2>${escapeHtml(node.title)}</h2>
      <p class="details-summary">${escapeHtml(node.summary)}</p>
      ${node.route ? `<div class="details-section"><h3>Campaign route</h3><p>${escapeHtml(node.route)}</p></div>` : ""}
      ${connectionMarkup}
      ${node.consequence ? `<div class="details-section"><h3>State change</h3><p>${escapeHtml(node.consequence)}</p></div>` : ""}
      ${battleMarkup ? `<div class="details-section"><h3>Recorded conflict support</h3>${battleMarkup}</div>` : ""}
      ${sourcesMarkup ? `<div class="details-section"><h3>Sources</h3><ul class="details-sources">${sourcesMarkup}</ul></div>` : ""}
      <a class="details-link" href="${escapeAttribute(node.url)}"${node.provenance === "prelude" ? ' target="_blank" rel="noopener"' : ""}>${linkLabel}</a>
    </div>
  `;

  details.querySelectorAll("[data-connection-node]").forEach((button) => {
    button.addEventListener("click", () => selectNode(button.dataset.connectionNode, true));
  });
}

function renderConnections(nodeId) {
  const outgoing = state.graph.outEdges(nodeId).map((edge) => connectionRecord(edge, "outgoing"));
  const incoming = state.graph.inEdges(nodeId)
    .filter((edge) => state.graph.source(edge) !== nodeId)
    .map((edge) => connectionRecord(edge, "incoming"));

  if (!outgoing.length && !incoming.length) return "";

  const outgoingMarkup = outgoing.map(renderConnection).join("");
  const incomingMarkup = incoming.map(renderConnection).join("");
  return `
    <div class="details-section details-connections">
      <h3>Connections</h3>
      ${incomingMarkup ? `<p class="connection-group-label">Arrives from</p>${incomingMarkup}` : ""}
      ${outgoingMarkup ? `<p class="connection-group-label">Leads to</p>${outgoingMarkup}` : ""}
    </div>
  `;
}

function connectionRecord(edge, direction) {
  const data = state.graph.getEdgeAttributes(edge);
  const source = state.graph.source(edge);
  const target = state.graph.target(edge);
  const selfLoop = source === target;
  const neighborId = direction === "outgoing" ? target : source;
  return {
    direction,
    label: connectionDetailLabel(data, direction, selfLoop),
    neighborId,
    neighbor: state.nodes.get(neighborId),
    selfLoop,
  };
}

function connectionDetailLabel(data, direction, selfLoop) {
  if (selfLoop) return `${data.label || "Repeat"} · loops back here`;
  if (data.relation === "sequence") {
    return direction === "outgoing" ? "Next in the published chronology" : "Previous in the published chronology";
  }
  if (data.relation === "volume" && direction === "incoming") return "Previous End Times volume";
  return data.label || (direction === "outgoing" ? "Then" : "Previously");
}

function renderConnection(connection) {
  const arrow = connection.direction === "outgoing" ? "→" : "←";
  const nodeTitle = connection.selfLoop ? "This event may repeat" : connection.neighbor?.title || connection.neighborId;
  const tag = connection.selfLoop ? "div" : "button";
  const attributes = connection.selfLoop
    ? 'class="connection-link connection-loop"'
    : `class="connection-link" type="button" data-connection-node="${escapeAttribute(connection.neighborId)}"`;
  return `
    <${tag} ${attributes}>
      <span class="connection-arrow" aria-hidden="true">${arrow}</span>
      <span><strong>${escapeHtml(connection.label)}</strong><small>${escapeHtml(nodeTitle)}</small></span>
    </${tag}>
  `;
}

function renderEmptyDetails() {
  details.innerHTML = `
    <div class="details-empty">
      <p class="eyebrow">Select a node</p>
      <h2>The record opens here.</h2>
      <p>Choose any point in the graph—or search by title, place, or character—to see what leads into it, what follows it, and the complete supporting record.</p>
      <div class="details-principle"><span>Visual grammar</span><p>Arrows point forward, every possible route remains visible, and any node can be dragged into a clearer position. Color answers <em>what can be played?</em></p></div>
    </div>
  `;
}

function ensureNodeVisible(node) {
  const filterKind = node.kind === "route" ? node.routeForKind : node.kind;
  state.activeVolumes.add(node.volume);
  state.activeKinds.add(filterKind);
  const volumeInput = document.querySelector(`input[name="volume"][value="${node.volume}"]`);
  const kindInput = document.querySelector(`input[name="kind"][value="${filterKind}"]`);
  if (volumeInput) volumeInput.checked = true;
  if (kindInput) kindInput.checked = true;
}

function clearSearch() {
  searchInput.value = "";
  searchResults.replaceChildren();
  searchInput.focus();
}

function resetGraph() {
  document.querySelectorAll('input[name="volume"], input[name="kind"]').forEach((input) => { input.checked = true; });
  document.querySelector("#sacred-timeline").checked = true;
  state.activeVolumes = new Set(["prelude", ...BOOKS.map((book) => book.id)]);
  state.activeKinds = new Set(["event", "battle", "playable", "ending"]);
  state.sacredTimeline = true;
  searchInput.value = "";
  searchResults.replaceChildren();
  clearSelection();
  resetNodePositions();
  state.renderer.getCamera().reset({ duration: 500 });
}

function updateTotals(events) {
  const graphNodes = [...state.nodes.values()].filter((node) => node.kind !== "route");
  const battleMoments = graphNodes.filter((node) => node.kind === "battle" || node.kind === "playable").length;
  const playableMoments = graphNodes.filter((node) => node.kind === "playable").length;
  document.querySelector('[data-total="events"]').textContent = graphNodes.length;
  document.querySelector('[data-total="battles"]').textContent = battleMoments;
  document.querySelector('[data-total="playable"]').textContent = playableMoments;
  document.documentElement.dataset.endTimesEvents = String(events.length);
}

function nodeSize(kind) {
  if (kind === "route") return 4.2;
  if (kind === "playable") return 9;
  if (kind === "battle") return 7;
  if (kind === "ending") return 11;
  return 4.8;
}

function meaningfulWords(text) {
  const ignored = new Set(["the", "and", "against", "battle", "of", "at", "in", "to", "a", "an", "for", "on", "with", "from"]);
  return new Set(normalize(text).split(" ").filter((word) => word.length > 3 && !ignored.has(word)));
}

function setsOverlap(a, b) {
  if (!a?.size || !b?.size) return false;
  for (const value of a) if (b.has(value)) return true;
  return false;
}

function setIntersectionSize(a, b) {
  if (!a?.size || !b?.size) return 0;
  let count = 0;
  for (const value of a) if (b.has(value)) count += 1;
  return count;
}

function toggleSet(set, value, enabled) {
  if (enabled) set.add(value);
  else set.delete(value);
}

function cleanText(element) {
  return element?.textContent.replace(/\s+/g, " ").trim() || "";
}

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function volumeLabel(node) {
  if (node.volume === "prelude") return "Prelude · Mallobaude";
  return `Volume ${node.book.roman} · ${node.book.title}`;
}

function kindLabel(node) {
  if (node.provenance === "prelude" && node.kind === "ending") return "Campaign conclusion";
  return KIND_LABELS[node.kind];
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character]);
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}
