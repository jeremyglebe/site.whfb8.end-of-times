import Graph from "graphology";
import Sigma from "sigma";
import { createNodeBorderProgram } from "@sigma/node-border";
import { NodeSquareProgram } from "@sigma/node-square";
import { createEdgeCurveProgram } from "@sigma/edge-curve";
import {
  createEdgeArrowProgram,
  drawDiscNodeHover,
  drawDiscNodeLabel,
} from "sigma/rendering";

const BOOKS = [
  { id: "nagash", code: "NAG", roman: "I", title: "Nagash", path: "../research/nagash/index.html", x: 0 },
  { id: "glottkin", code: "GLO", roman: "II", title: "Glottkin", path: "../research/glottkin/index.html", x: 32 },
  { id: "khaine", code: "KHA", roman: "III", title: "Khaine", path: "../research/khaine/index.html", x: 64 },
  { id: "thanquol", code: "THA", roman: "IV", title: "Thanquol", path: "../research/thanquol/index.html", x: 96 },
  { id: "archaon", code: "ARC", roman: "V", title: "Archaon", path: "../research/archaon/index.html", x: 128 },
];

const MALLOBAUDE_BASE = "https://jeremyglebe.com/site.whfb8.mallobaude-english-edition/guide.html";

const PRELUDE_NODES = [
  { id: "MAL-S01", title: "1. The Year of Woe", x: -65, y: 45, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-1`, route: "The optional Daemonic prelude leads into the revolt." },
  { id: "MAL-S02", title: "2. The Revolt", x: -65, y: 32, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-2`, route: "The struggle can repeat across Dukedoms until Aquitaine is selected." },
  { id: "MAL-S03", title: "3. The Battle of Châlons", x: -65, y: 19, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-3` },
  { id: "MAL-S04", title: "4. The Betrayal", x: -65, y: 6, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-4` },
  { id: "MAL-S05", title: "5. The Conquest", x: -65, y: -7, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-5`, route: "The struggle can repeat until Quenelles is selected. The Revelation may occur from this point onward." },
  { id: "MAL-REVELATION", title: "The Revelation", x: -47, y: -7, kind: "event", url: `${MALLOBAUDE_BASE}#revelation`, route: "Mallobaude's true nature changes the armies and unlocks two campaign interludes." },
  { id: "MAL-RED-DUKE", title: "The Red Duke", x: -42, y: 5, kind: "playable", url: `${MALLOBAUDE_BASE}#red-duke`, route: "An optional interlude; play returns to the interrupted campaign stage." },
  { id: "MAL-ASRAI", title: "The Asrai", x: -42, y: -19, kind: "event", url: `${MALLOBAUDE_BASE}#asrai`, route: "The alliance changes, then play returns to the interrupted campaign stage." },
  { id: "MAL-S06", title: "6. The Battle of Quenelles", x: -65, y: -20, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-6`, route: "Mallobaude's victory opens the Road to Couronne; Louen's victory begins the Serpent's Flight." },
  { id: "MAL-S07", title: "7. The Road to Couronne", x: -50, y: -34, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-7`, route: "The route can repeat, detour through La Maisontaal, or advance to Couronne." },
  { id: "MAL-S08", title: "8. The Twelfth Battle of La Maisontaal", x: -32, y: -22, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-8`, route: "A Rebel victory opens the duel for Alakanash; a Loyalist victory returns to the road." },
  { id: "MAL-S09", title: "9. The Duel for Alakanash", x: -25, y: -8, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-9`, route: "After the duel, the campaign returns to the Road to Couronne." },
  { id: "MAL-S10", title: "10. The Battle of Couronne", x: -20, y: 8, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-10`, route: "Its result selects the Coronation of Gilles or the Vampire King conclusion." },
  { id: "MAL-S11", title: "11. The Serpent's Flight", x: -80, y: -34, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-11`, route: "The pursuit can repeat until Mousillon is selected." },
  { id: "MAL-S12", title: "12. The Siege of Mousillon", x: -80, y: -48, kind: "playable", url: `${MALLOBAUDE_BASE}#stage-12`, route: "Its result selects one of the campaign's three written conclusions." },
  { id: "MAL-END-01", title: "The Coronation of Gilles", x: -20, y: 40, kind: "ending", url: `${MALLOBAUDE_BASE}#conclusion-1`, route: "The published canonical conclusion joins the opening record in Nagash." },
  { id: "MAL-END-02", title: "The Triumph of Louen", x: -65, y: -60, kind: "ending", url: `${MALLOBAUDE_BASE}#conclusion-2` },
  { id: "MAL-END-03", title: "The Vampire King", x: -42, y: -60, kind: "ending", url: `${MALLOBAUDE_BASE}#conclusion-3` },
];

const PRELUDE_EDGES = [
  ["MAL-S01", "MAL-S02", "Continue"],
  ["MAL-S02", "MAL-S02", "Another Dukedom"],
  ["MAL-S02", "MAL-S03", "Aquitaine selected"],
  ["MAL-S03", "MAL-S04", "Continue"],
  ["MAL-S04", "MAL-S05", "Continue"],
  ["MAL-S05", "MAL-S05", "Another Dukedom"],
  ["MAL-S05", "MAL-REVELATION", "Reveal Mallobaude"],
  ["MAL-REVELATION", "MAL-S05", "Return"],
  ["MAL-REVELATION", "MAL-RED-DUKE", "Optional interlude"],
  ["MAL-RED-DUKE", "MAL-REVELATION", "Return"],
  ["MAL-REVELATION", "MAL-ASRAI", "Alliance changes"],
  ["MAL-ASRAI", "MAL-REVELATION", "Return"],
  ["MAL-S05", "MAL-S06", "Quenelles selected"],
  ["MAL-S06", "MAL-S07", "Mallobaude wins"],
  ["MAL-S06", "MAL-S11", "Louen wins"],
  ["MAL-S07", "MAL-S07", "Another Dukedom"],
  ["MAL-S07", "MAL-S08", "La Maisontaal detour"],
  ["MAL-S08", "MAL-S09", "Rebels win"],
  ["MAL-S08", "MAL-S07", "Loyalists win"],
  ["MAL-S09", "MAL-S07", "Return"],
  ["MAL-S07", "MAL-S10", "Couronne selected"],
  ["MAL-S11", "MAL-S11", "Continue pursuit"],
  ["MAL-S11", "MAL-S12", "Mousillon selected"],
  ["MAL-S10", "MAL-END-01", "Loyalists win"],
  ["MAL-S10", "MAL-END-03", "Mallobaude wins"],
  ["MAL-S12", "MAL-END-01", "Gilles returns"],
  ["MAL-S12", "MAL-END-02", "Louen survives"],
  ["MAL-S12", "MAL-END-03", "Mallobaude wins"],
];

const COLORS = {
  event: "#5f594f",
  battle: "#9f3027",
  playable: "#c7a45b",
  ending: "#d6ba76",
  dim: "#2c2925",
  edge: "#524a41",
  edgeActive: "#c7a45b",
  prelude: "#58789b",
};

const KIND_LABELS = {
  event: "Story event",
  battle: "Narrative battle",
  playable: "Playable battle",
  ending: "Official alternate",
};

const ARROW_HEAD = {
  lengthToThicknessRatio: 5,
  widenessToThicknessRatio: 3.4,
};

const StoryArrowProgram = createEdgeArrowProgram(ARROW_HEAD);
const StoryCurvedArrowProgram = createEdgeCurveProgram({
  arrowHead: {
    extremity: "target",
    ...ARROW_HEAD,
  },
});

const CanonNodeProgram = createNodeBorderProgram({
  drawHover: drawDiscNodeHover,
  drawLabel: drawDiscNodeLabel,
  borders: [
    { size: { value: 0.11 }, color: { value: "#f0e6d0" } },
    { size: { value: 0.07 }, color: { value: "#0b0b0b" } },
    { size: { value: 0.07 }, color: { value: "#f0e6d0" } },
    { size: { fill: true }, color: { attribute: "color" } },
  ],
});

const PreludeNodeProgram = createNodeBorderProgram({
  drawHover: drawDiscNodeHover,
  drawLabel: drawDiscNodeLabel,
  borders: [
    { size: { value: 0.16 }, color: { value: COLORS.prelude } },
    { size: { value: 0.07 }, color: { value: "#0b0b0b" } },
    { size: { fill: true }, color: { attribute: "color" } },
  ],
});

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

  addPrelude(graph);

  let previousVolumeLast = null;
  const allEvents = [];

  volumeResults.forEach(({ book, events, battles }, bookIndex) => {
    const battleAssignments = assignBattlesToEvents(events, battles);
    const directionDown = bookIndex % 2 === 0;

    events.forEach((event, localIndex) => {
      const matches = battleAssignments.get(event.id) || [];
      const playable = matches.some((battle) => battle.playable);
      const kind = playable ? "playable" : matches.length ? "battle" : "event";
      const progress = events.length === 1 ? 0 : localIndex / (events.length - 1);
      const y = directionDown ? 50 - progress * 100 : -50 + progress * 100;
      const xOffset = kind === "playable" ? 4 : kind === "battle" ? 2 : 0;
      const node = {
        ...event,
        kind,
        battles: matches,
        book,
        volume: book.id,
        provenance: "canon",
        x: book.x + xOffset,
        y,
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
        type: "canon",
        kind,
        volume: book.id,
        provenance: "canon",
        forceLabel: false,
      });

      if (localIndex > 0) {
        const previous = events[localIndex - 1].id;
        graph.addDirectedEdgeWithKey(`sequence:${previous}:${node.id}`, previous, node.id, {
          type: "arrow",
          color: COLORS.edge,
          size: 1.05,
          label: "Then",
          relation: "sequence",
        });
      }
    });

    if (previousVolumeLast && events[0]) {
      graph.addDirectedEdgeWithKey(`volume:${previousVolumeLast}:${events[0].id}`, previousVolumeLast, events[0].id, {
        type: "curved",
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

function addPrelude(graph) {
  PRELUDE_NODES.forEach((node) => {
    const fullNode = {
      ...node,
      volume: "prelude",
      provenance: "prelude",
      book: { id: "prelude", roman: "P", title: "The Revolt of Mallobaude" },
      chapterLabel: "Standalone campaign prelude",
      chapterTitle: "The Bretonnian Civil War",
      summary: "This campaign stage remains on the standalone Revolt of Mallobaude site.",
      sources: [],
      battles: [],
    };
    state.nodes.set(node.id, fullNode);
    graph.addNode(node.id, {
      x: node.x,
      y: node.y,
      size: node.kind === "ending" ? 9 : nodeSize(node.kind),
      color: COLORS[node.kind],
      label: node.title,
      type: "prelude",
      kind: node.kind,
      volume: "prelude",
      provenance: "prelude",
      forceLabel: false,
    });
  });

  PRELUDE_EDGES.forEach(([source, target, label], index) => {
    const selfLoop = source === target;
    graph.addDirectedEdgeWithKey(`prelude:${index}:${source}:${target}`, source, target, {
      type: "curved",
      curvature: selfLoop ? 0.55 : index % 2 ? 0.14 : -0.14,
      color: "#496681",
      size: 1.2,
      label,
      relation: "prelude",
    });
  });
}

function addOfficialAlternate(graph) {
  const id = "ARC-OFFICIAL-ALT-01";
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
    x: 146,
    y: -28,
    url: "../research/archaon/#scenarios-title",
  };
  state.nodes.set(id, node);
  graph.addNode(id, {
    x: node.x,
    y: node.y,
    size: nodeSize("ending"),
    color: COLORS.ending,
    label: node.title,
    type: "square",
    kind: "ending",
    volume: "archaon",
    provenance: "official-alternate",
    forceLabel: false,
  });

  if (graph.hasNode("ARC-C5-E01")) {
    graph.addDirectedEdgeWithKey("official-alt:archaon", "ARC-C5-E01", id, {
      type: "curved",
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
    type: "curved",
    curvature: 0.15,
    color: "#9b824d",
    size: 1.5,
    relation: "source-bridge",
    label: "Continues in Nagash",
  });
}

function buildRenderer(graph) {
  const renderer = new Sigma(graph, graphContainer, {
    allowInvalidContainer: false,
    defaultNodeType: "canon",
    defaultEdgeType: "arrow",
    nodeProgramClasses: {
      canon: CanonNodeProgram,
      prelude: PreludeNodeProgram,
      square: NodeSquareProgram,
    },
    edgeProgramClasses: {
      arrow: StoryArrowProgram,
      curved: StoryCurvedArrowProgram,
    },
    labelColor: { color: "#e6ddca" },
    labelFont: "Georgia, serif",
    labelSize: 13,
    labelDensity: 0.08,
    labelGridCellSize: 110,
    labelRenderedSizeThreshold: 14,
    renderEdgeLabels: true,
    edgeLabelColor: { color: "#ded2bc" },
    edgeLabelFont: "Georgia, serif",
    edgeLabelSize: 11,
    edgeLabelWeight: "normal",
    minEdgeThickness: 0.8,
    enableEdgeEvents: true,
    zIndex: true,
    minCameraRatio: 0.04,
    maxCameraRatio: 2.5,
    nodeReducer: (node, data) => reduceNode(node, data),
    edgeReducer: (edge, data) => reduceEdge(edge, data),
  });

  state.renderer = renderer;

  renderer.on("enterNode", ({ node }) => {
    state.hoveredNode = node;
    renderer.refresh();
  });

  renderer.on("leaveNode", () => {
    state.hoveredNode = null;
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
}

function reduceNode(node, data) {
  const next = { ...data };
  if (!nodeIsVisible(data)) {
    next.hidden = true;
    return next;
  }

  const selected = state.selectedNode === node;
  const hovered = state.hoveredNode === node;
  if (state.selectedNode && !selected && !state.selectedNeighbors.has(node)) {
    next.color = COLORS.dim;
    next.label = "";
  }
  if (selected || hovered) {
    next.size = data.size * (selected ? 1.55 : 1.3);
    next.forceLabel = true;
    next.zIndex = 10;
  }
  return next;
}

function reduceEdge(edge, data) {
  const next = { ...data };
  const source = state.graph.source(edge);
  const target = state.graph.target(edge);
  const sourceData = state.graph.getNodeAttributes(source);
  const targetData = state.graph.getNodeAttributes(target);

  if (!nodeIsVisible(sourceData) || !nodeIsVisible(targetData)) {
    next.hidden = true;
    return next;
  }

  const selectedConnection = state.selectedNode && (source === state.selectedNode || target === state.selectedNode);
  const hoveredConnection = state.hoveredNode && (source === state.hoveredNode || target === state.hoveredNode);
  const hovered = state.hoveredEdge === edge;

  if (state.selectedNode) {
    const connected = selectedConnection;
    next.color = connected ? COLORS.edgeActive : "#25231f";
    next.size = connected ? Math.max(1.8, data.size || 1) : 0.35;
    next.zIndex = connected ? 5 : 0;
  }

  if (!state.selectedNode && hoveredConnection) {
    next.color = COLORS.edgeActive;
    next.size = Math.max(1.55, data.size || 1);
    next.zIndex = 4;
  }

  if (hovered) {
    next.color = "#f0e6d0";
    next.size = Math.max(2.2, data.size || 1);
    next.zIndex = 7;
  }

  next.forceLabel = Boolean(selectedConnection || hoveredConnection || hovered);
  return next;
}

function nodeIsVisible(data) {
  return state.activeVolumes.has(data.volume) && state.activeKinds.has(data.kind);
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
      state.renderer.getCamera().animate({ x: displayData.x, y: displayData.y, ratio: 0.16 }, { duration: 550 });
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
      <div class="details-principle"><span>Visual grammar</span><p>Arrows point forward in the story. Color answers <em>what can be played?</em> The outer outline answers <em>where did this come from?</em></p></div>
    </div>
  `;
}

function ensureNodeVisible(node) {
  state.activeVolumes.add(node.volume);
  state.activeKinds.add(node.kind);
  const volumeInput = document.querySelector(`input[name="volume"][value="${node.volume}"]`);
  const kindInput = document.querySelector(`input[name="kind"][value="${node.kind}"]`);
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
  state.activeVolumes = new Set(["prelude", ...BOOKS.map((book) => book.id)]);
  state.activeKinds = new Set(["event", "battle", "playable", "ending"]);
  searchInput.value = "";
  searchResults.replaceChildren();
  clearSelection();
  state.renderer.getCamera().animatedReset({ duration: 500 });
}

function updateTotals(events) {
  const graphNodes = [...state.nodes.values()];
  const battleMoments = graphNodes.filter((node) => node.kind === "battle" || node.kind === "playable").length;
  const playableMoments = graphNodes.filter((node) => node.kind === "playable").length;
  document.querySelector('[data-total="events"]').textContent = graphNodes.length;
  document.querySelector('[data-total="battles"]').textContent = battleMoments;
  document.querySelector('[data-total="playable"]').textContent = playableMoments;
  document.documentElement.dataset.endTimesEvents = String(events.length);
}

function nodeSize(kind) {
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
