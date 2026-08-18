export type SourceReference = {
  source: "Nagash Book I" | "Nagash Book II";
  pages: string;
};

export type ChronologyEntry = {
  id: string;
  order: string;
  title: string;
  summary: string;
  consequence: string;
  sources: SourceReference[];
  confidence: "High" | "Qualified";
};

export type BattleRecord = {
  id: string;
  title: string;
  location: string;
  sides: string;
  result: string;
  campaignFunction: string;
  rulesSupport: string;
  sources: SourceReference[];
};

export const chapterOne = {
  title: "An Accursed Alliance",
  dateBand: "Autumn 2523–Summer 2524 IC",
  scope:
    "Arkhan and Mannfred form a temporary alliance and recover the three relics still required for Nagash's resurrection.",
  status:
    "First-pass chronology complete. Relative order is firm; the book gives the chapter a broad date band rather than dates for each event.",
};

export const chronology: ChronologyEntry[] = [
  {
    id: "NAG-C1-E01",
    order: "Prelude",
    title: "The Bretonnian war casts survivors into Sylvania",
    summary:
      "News reaches Mannfred that Mallobaude's undead rebellion has been defeated after bloodying the armies of Louen Leoncoeur and Athel Loren. Fugitive necromancers cross into Sylvania, where Mannfred binds the survivors to his service.",
    consequence:
      "The official narrative directly joins the Bretonnian Civil War to the opening of the End Times and reveals that Gelt's wall can be crossed from outside Sylvania.",
    sources: [{ source: "Nagash Book I", pages: "PDF p. 66" }],
    confidence: "High",
  },
  {
    id: "NAG-C1-E02",
    order: "01",
    title: "Arkhan confronts Mannfred at Valsborg Bridge",
    summary:
      "Arkhan enters Sylvania to reclaim Nagash's crown, severed hand, and books. He and Mannfred fight an evenly matched sorcerous duel until Mannfred realizes that victory would weaken the enchantments protecting his realm. They agree to a truce, each intending to use the other.",
    consequence:
      "The chapter's central alliance is formed: Arkhan needs a powerful instrument, while Mannfred believes Nagash can be raised and then controlled.",
    sources: [{ source: "Nagash Book I", pages: "PDF pp. 66–70" }],
    confidence: "High",
  },
  {
    id: "NAG-C1-E03",
    order: "02",
    title: "The remaining relics are identified",
    summary:
      "At Castle Sternieste, Arkhan adds his two books to the seven already held by Mannfred. He identifies three more necessities: Alakanash at La Maisontaal, the Fellblade beneath Mad Dog Pass, and Morikhane inside Heldenhame. Holy prisoners—including Aliathra—are already feeding Mannfred's protective ritual.",
    consequence:
      "Arkhan sacrifices Lupio Blaze to open a temporary passage through Gelt's wall. Arkhan and Mannfred divide their forces before planning to reunite for Heldenhame.",
    sources: [{ source: "Nagash Book I", pages: "PDF pp. 71–76" }],
    confidence: "High",
  },
  {
    id: "NAG-C1-E04",
    order: "03",
    title: "La Maisontaal falls",
    summary:
      "Arkhan, Krell, and Heinrich Kemmler assault La Maisontaal. Duke Theodoric nearly destroys Arkhan but is killed by Anark von Carstein. Duke Jerrod's relief force briefly restores the Bretonnian line before wild magic devastates the field. Kemmler reveals his allegiance to Chaos and tries to steal Alakanash; Arkhan survives their duel and emerges with the staff.",
    consequence:
      "Bretonnia loses another holy site and many defenders. Arkhan gains Alakanash, but Kemmler's betrayal confirms that Chaos is actively opposing Nagash's return.",
    sources: [
      { source: "Nagash Book I", pages: "PDF pp. 89–98" },
      { source: "Nagash Book II", pages: "PDF pp. 67–73" },
    ],
    confidence: "High",
  },
  {
    id: "NAG-C1-E05",
    order: "04",
    title: "Mannfred finds the southern realms collapsing",
    summary:
      "Travelling toward Mad Dog Pass, Mannfred finds the Border Princes devastated and learns from dead Skaven that Tilea has already fallen while Estalia and the Border Princes are under attack. He fights repeated Skaven forces, including a great swarm at Skull River.",
    consequence:
      "The relic quest reveals that the Skaven war has already become a world-scale crisis, although its full importance is not yet understood by the northern realms.",
    sources: [{ source: "Nagash Book I", pages: "PDF pp. 101–104" }],
    confidence: "High",
  },
  {
    id: "NAG-C1-E06",
    order: "05",
    title: "The Battle of Mordkin Lair",
    summary:
      "Mannfred drives an undead host through Clan Mordkin's tunnels, crosses a chasm on a bridge made from reshaped corpses, and raises the remains of the dragon Ithragar. Warlord Feskit takes up the Fellblade, but Mannfred avoids a fair fight, kills him, and claims the weapon.",
    consequence:
      "The Fellblade—and the curse preventing Nagash from returning at full strength—passes into Mannfred's hands.",
    sources: [
      { source: "Nagash Book I", pages: "PDF pp. 112–120" },
      { source: "Nagash Book II", pages: "PDF pp. 74–76" },
    ],
    confidence: "High",
  },
  {
    id: "NAG-C1-E07",
    order: "06",
    title: "The allies return to a failing cage",
    summary:
      "Arkhan and Mannfred return to Sternieste with two relics. Arkhan recognizes a pattern of intervention by Chaos, including the daemon attack that delayed Mallobaude's uprising. Mannfred discovers that sacrificing one of the holy captives has begun to weaken his protective enchantment while Gelt's outer wall still stands.",
    consequence:
      "Both conspirators are forced forward: Arkhan fears growing opposition, and Mannfred can no longer preserve Sylvania indefinitely without completing the plan.",
    sources: [{ source: "Nagash Book I", pages: "PDF pp. 124–126" }],
    confidence: "High",
  },
  {
    id: "NAG-C1-E08",
    order: "07",
    title: "The Fall of Heldenhame",
    summary:
      "Arkhan attacks Heldenhame's damaged western wall and draws the Knights of Sigmar's Blood away from the central castle. Mannfred then sends flying and ethereal forces over its defences. He kills Seneschal Rudolph Weskar, breaches the trophy vault, and takes Morikhane before the knights can return.",
    consequence:
      "All three missing relics are secured. Heldenhame's defenders are devastated, and an arriving Beastman host prevents an immediate retaliatory march on Sylvania.",
    sources: [
      { source: "Nagash Book I", pages: "PDF pp. 130–144" },
      { source: "Nagash Book II", pages: "PDF pp. 77–79" },
    ],
    confidence: "High",
  },
];

export const battles: BattleRecord[] = [
  {
    id: "NAG-C1-B01",
    title: "Duel at Valsborg Bridge",
    location: "Valsborg Bridge, Sylvania",
    sides: "Mannfred von Carstein against Arkhan the Black",
    result: "Mutual disengagement and a temporary alliance",
    campaignFunction: "Inciting confrontation; best treated as a narrative decision rather than a full army battle.",
    rulesSupport: "No dedicated Book II scenario identified.",
    sources: [{ source: "Nagash Book I", pages: "PDF pp. 67–70" }],
  },
  {
    id: "NAG-C1-B02",
    title: "The Battle of La Maisontaal",
    location: "La Maisontaal Abbey, southern Bretonnia",
    sides: "Arkhan, Krell, Kemmler, and the undead against the forces of Brionne and Quenelles",
    result: "Undead victory; Alakanash recovered; Theodoric and most of the Companions of Quenelles slain",
    campaignFunction: "A natural major branch: the rules already support two linked battlefields whose results affect each other.",
    rulesSupport: "The Battle of La Maisontaal and Theodoric's Last Charge can be combined as The Fate of La Maisontaal.",
    sources: [
      { source: "Nagash Book I", pages: "PDF pp. 89–98" },
      { source: "Nagash Book II", pages: "PDF pp. 67–73" },
    ],
  },
  {
    id: "NAG-C1-B03",
    title: "The Battle of Mordkin Lair",
    location: "Beneath Mad Dog Pass",
    sides: "Mannfred's undead vanguard against Clan Mordkin",
    result: "Mannfred kills Feskit and takes the Fellblade",
    campaignFunction: "A relic-control branch with immediate consequences for Nagash's possible resurrection.",
    rulesSupport: "Dedicated scenario centred on the Mannfred–Feskit confrontation, with Ithragar and staggered reinforcements.",
    sources: [
      { source: "Nagash Book I", pages: "PDF pp. 112–120" },
      { source: "Nagash Book II", pages: "PDF pp. 74–76" },
    ],
  },
  {
    id: "NAG-C1-B04",
    title: "The Fall of Heldenhame",
    location: "Heldenhame, Talabecland",
    sides: "Arkhan and Mannfred's divided host against the city garrison and Knights of Sigmar's Blood",
    result: "Undead victory; Morikhane stolen from the castle vault",
    campaignFunction: "A diversion-and-heist branch: the canonical plan succeeds only because the city's main defenders are drawn away.",
    rulesSupport: "The official scenario represents Mannfred's assault on the inner castle rather than the full outer-wall battle.",
    sources: [
      { source: "Nagash Book I", pages: "PDF pp. 130–144" },
      { source: "Nagash Book II", pages: "PDF pp. 77–79" },
    ],
  },
];

export const openQuestions = [
  "How should the fan campaign's possible Bretonnian endings converge on—or deliberately diverge from—the official statement that Mallobaude was defeated?",
  "Should Kemmler's betrayal become its own playable interlude, or remain a consequence inside La Maisontaal's linked scenarios?",
  "How much of Arkhan's western-wall diversion at Heldenhame needs tabletop resolution before Mannfred's official castle scenario begins?",
  "Which non-scenario engagements, such as Skull River, are valuable connective battles and which should remain narrative transitions?",
];
