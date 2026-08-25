(() => {
  "use strict";

  const entry = (key, name, kind, aliases, description, role) => ({ key, name, kind, aliases, description, role });

  const entries = [
    entry("mallobaude", "Mallobaude", "Person · Bretonnia", ["Mallobaude"],
      "King Louen's illegitimate son, known as the Black Knight. He gathers Bretonnian malcontents around the cursed dukedom of Mousillon and eventually becomes a Vampire.",
      "His revolt tears Bretonnia apart immediately before the wider End Times. Arkhan uses Mallobaude's ambition to weaken the kingdom and prepare for Nagash's return."),
    entry("louen", "Louen Leoncoeur", "Person · Bretonnia", ["Louen Leoncoeur", "Louen"],
      "The reigning King of Bretonnia: a Grail Knight, celebrated warrior, and Mallobaude's father.",
      "Mallobaude defeats him at Quenelles, but Louen later returns as the Lady's champion. He brings Bretonnia's remaining strength to Altdorf, destroys Ku'gath, and is killed by Festus."),
    entry("arkhan", "Arkhan the Black", "Person · Undead", ["Arkhan the Black", "Arkhan"],
      "Nagash's oldest and most loyal servant, an ancient Liche who has spent millennia preparing for his master's return.",
      "He helps create Mallobaude's rebellion, gathers Nagash's relics, performs the resurrection ritual, and remains the most dependable of the Mortarchs until his final death at Middenheim."),
    entry("drycha", "Drycha", "Person · Wood Elves", ["Drycha"],
      "A spiteful forest spirit who hates the mortal peoples living in and around Athel Loren, including most elves.",
      "She abducts the Fay Enchantress during the Bretonnian Civil War and later joins Be'lakor's attack on the Oak of Ages, where Malekith kills her."),
    entry("fay-enchantress", "The Fay Enchantress", "Person · Bretonnia", ["the Fay Enchantress", "Fay Enchantress"],
      "Bretonnia's chief prophetess and the principal mortal representative of the Lady of the Lake.",
      "Her abduction deprives Louen of a vital religious and magical authority during Mallobaude's revolt. Mannfred holds her as one of the sacred captives intended for Nagash's ritual."),
    entry("mannfred", "Mannfred von Carstein", "Person · Vampire Counts", ["Mannfred von Carstein", "Mannfred"],
      "A brilliant, treacherous Vampire Count of Sylvania. Mannfred wants the power of Nagash without accepting anyone's permanent rule over him.",
      "He gathers the ritual captives, helps resurrect Nagash, and serves as a Mortarch while repeatedly plotting against his allies. At the end, his murder of Gelt breaks the successful containment ritual and destroys the world."),
    entry("ariel", "Ariel", "Person · Wood Elves", ["Ariel"],
      "The immortal queen of Athel Loren and living avatar of the elven goddess Isha, bound to the forest and to Orion.",
      "She is wounded during the Bretonnian Civil War and poisoned as part of Lileath's hidden plan. Her life and power later merge with Alarielle."),
    entry("gilles", "Gilles le Breton · The Green Knight", "Person · Bretonnia", ["Gilles le Breton", "the Green Knight", "Green Knight", "Gilles"],
      "Gilles is Bretonnia's legendary founder. The Green Knight is ultimately revealed to be Gilles returned in an ageless, supernatural form.",
      "He kills Mallobaude at Couronne, reclaims the throne, and prevents the surviving dukes from beginning another civil war."),
    entry("archaon", "Archaon", "Person · Warriors of Chaos", ["Archaon", "the Everchosen", "Everchosen"],
      "The Everchosen is the supreme mortal champion of all four Chaos Gods. Archaon believes the gods' game can only be ended by destroying the world on which it is played.",
      "He unites the northern hosts, deliberately lets plague and Skaven wars exhaust his enemies, takes Middenheim, and opens the final rift. Sigmar defeats him in battle, but he survives long enough to witness the world's destruction."),
    entry("great-horned-rat", "The Great Horned Rat", "Deity · Skaven", ["the Great Horned Rat", "Great Horned Rat"],
      "The Chaos god worshipped by the Skaven: a deity of ruin, vermin, disease, and endless treachery.",
      "He forces the normally self-defeating Skaven clans into the Great Uprising and ultimately lends their civilisation to Archaon's final war."),
    entry("gelt", "Balthasar Gelt", "Person · The Empire", ["Balthasar Gelt", "Gelt"],
      "The Empire's Supreme Patriarch and greatest practitioner of the Lore of Metal. He is ingenious, pragmatic, and increasingly desperate.",
      "Gelt creates the Auric Bastion, falls into necromancy, and later becomes the Incarnate of Metal. Mannfred murders him during the final ritual, releasing the Wind that Teclis cannot replace."),
    entry("eltharion", "Eltharion", "Person · High Elves", ["Eltharion"],
      "A grim High Elf prince and veteran defender of Ulthuan, famous for pursuing threats far beyond his homeland.",
      "He leads the last rescue attempt for Aliathra, reaches Nagash's ritual circle, and is destroyed by Arkhan moments before the sacrifice."),
    entry("aliathra", "Aliathra", "Person · High Elves", ["Aliathra"],
      "The daughter of Tyrion and Alarielle, publicly treated as the Everqueen's heir. Her blood carries powerful elven divinity, though not the exact lineage Nagash expects.",
      "Her sacrifice supplies the divine blood needed to resurrect Nagash, but her true parentage helps make his attempt to seize all death magic incomplete."),
    entry("volkmar", "Volkmar the Grim", "Person · The Empire", ["Volkmar the Grim", "Volkmar"],
      "The Grand Theogonist, highest priest of Sigmar in the Empire, and one of its most formidable religious leaders.",
      "Mannfred captures him for the resurrection ritual. Volkmar's body becomes the mortal vessel through which Nagash returns."),
    entry("nagash", "Nagash", "Person · Undead", ["Nagash"],
      "The first necromancer and would-be god of the dead. Nagash seeks an ordered world in which every soul and corpse obeys him.",
      "His resurrection creates a third world power between the living and Chaos. He destroys Nehekhara, becomes the Incarnate of Death, and joins the final alliance only after losing the Black Pyramid and his chance to win alone."),
    entry("teclis", "Teclis", "Person · High Elves", ["Teclis"],
      "A physically frail but extraordinarily powerful High Elf mage. Teclis follows plans revealed by Lileath even when they require manipulation and sacrifice.",
      "He limits Nagash's resurrection, engineers the elven reunification, unbinds the Great Vortex, creates the Incarnate alliance, resurrects Tyrion, and dies trying to hold three Winds after Mannfred's betrayal."),
    entry("mortarchs", "The Mortarchs", "Faction · Undead", ["Mortarchs", "Mortarch"],
      "Nagash's chosen lieutenants: powerful undead rulers and generals entrusted with parts of his war.",
      "Their ranks include Arkhan, Mannfred, Neferata, Vlad, Krell, and other champions. Their loyalty ranges from absolute devotion to open self-interest."),
    entry("neferata", "Neferata", "Person · Vampire Counts", ["Neferata"],
      "The first Vampire and queen of the Silver Pinnacle, famed for political manipulation as much as battlefield power.",
      "Nagash names her a Mortarch. She helps open the path to Valaya, distracts Nehekhara through the battle at Lahmia, and is later left to rule Sylvania."),
    entry("vlad", "Vlad von Carstein", "Person · Vampire Counts", ["Vlad von Carstein", "Vlad"],
      "Sylvania's most famous Vampire Count and a former claimant to the Imperial throne. Unlike Mannfred, Vlad values stable rule and can cooperate with the living when their survival serves his realm.",
      "Nagash resurrects him as a Mortarch. Vlad repeatedly saves Imperial forces, defends Altdorf, fights Nurgle in Sylvania, and ultimately sacrifices himself to free Isabella."),
    entry("valaya", "Valaya", "Deity · Dwarfs", ["Valaya"],
      "A Dwarf ancestor goddess associated with protection, healing, the hearth, and the survival of the holds.",
      "She lies bound beneath the World's Edge Mountains until Nagash breaches her sanctuary and consumes her stored divine power."),
    entry("settra", "Settra", "Person · Tomb Kings", ["Settra"],
      "The imperious first king of Khemri and supreme ruler of Nehekhara. Settra's defining trait is that he serves no one—not even a god.",
      "He defeats Nagash's servants in the open field but cannot prevent the attack on the Black Pyramid. Nagash tears him apart after he refuses submission; the Chaos Gods later restore him for an unresolved offer of revenge."),
    entry("changeling", "The Changeling", "Person · Daemons of Chaos", ["the Changeling", "Changeling"],
      "A shape-shifting daemon of Tzeentch that steals identities and engineers disaster through impersonation.",
      "It frames allies as traitors and drives Gelt into attacking the Imperial leadership, helping bring down the Auric Bastion without defeating it directly."),
    entry("walach", "Walach Harkon", "Person · Vampire Counts", ["Walach Harkon", "Walach"],
      "A Vampire knight and leader of the Blood Dragons, raised by Nagash as one of his Mortarchs.",
      "At Heffengen he abandons Nagash for Khorne and attacks the exhausted Imperial army, turning a costly victory over Chaos into a rout."),
    entry("glottkin", "The Glottkin", "People · Warriors of Chaos", ["the Glottkin brothers", "Glottkin brothers", "the Glottkin", "Glottkin"],
      "Otto, Ethrac, and Ghurk Glott are three Norscan brothers transformed into Nurgle's chosen champions: warrior, sorcerer, and monster.",
      "They lead the western plague invasion, breach Altdorf, and kill Karl Franz before his supernatural return banishes them to Nurgle's garden."),
    entry("gutrot", "Gutrot Spume", "Person · Warriors of Chaos", ["Gutrot Spume", "Spume"],
      "A mutated Norscan sea-reaver and one of Nurgle's foremost mortal champions.",
      "He commands the northern plague route through the Drakwald and reaches Altdorf along a corridor of corrupted vegetation."),
    entry("orghotts", "Orghotts Daemonspew", "Person · Warriors of Chaos", ["Orghotts Daemonspew", "Orghotts"],
      "A Maggoth Rider who considers himself Nurgle's greatest mortal general.",
      "He leads the eastern plague army through Talabheim and attacks Altdorf alongside the Glottkin and Spume."),
    entry("festus", "Festus the Leechlord", "Person · Warriors of Chaos", ["Festus the Leechlord", "Festus"],
      "A former Imperial physician turned servant of Nurgle, obsessed with discovering cures by creating worse diseases.",
      "He prepares the ritual beneath Altdorf, kills Louen, and is destroyed by Vlad inside the corrupted city."),
    entry("kugath", "Ku'gath Plaguefather", "Person · Daemons of Chaos", ["Ku'gath Plaguefather", "Ku'gath"],
      "A Great Unclean One and favoured daemon of Nurgle, devoted to brewing a perfect plague.",
      "He supplies the plague armies and opens the gate between Altdorf and Nurgle's garden. Louen destroys him with blessed blood."),
    entry("helborg", "Kurt Helborg", "Person · The Empire", ["Kurt Helborg", "Helborg"],
      "Reiksmarshal of the Empire and commander of the Reiksguard, responsible for the army when Karl Franz is missing.",
      "His refusal to recognise Vlad delays the undead alliance. He finally accepts it during Altdorf's fall and dies defending the palace."),
    entry("karl-franz", "Karl Franz", "Person · The Empire", ["Karl Franz"],
      "Emperor of the Empire and bearer of Ghal Maraz. He begins the End Times as a capable mortal statesman and commander.",
      "His death at Altdorf allows Sigmar's spirit to inhabit him. He later loses the Wind of Heavens, but survives as the vessel through which Sigmar returns for the final war."),
    entry("lileath", "Lileath · The Lady of the Lake", "Deity · Elves and Bretonnia", ["the Lady of the Lake", "the Lady", "Lileath"],
      "Elven goddess of prophecy, dreams, and fortune. She foresees the world's destruction and creates a hidden Haven intended to survive it.",
      "As the Lady of the Lake, she has also guided Bretonnia for centuries. Her secret plan drives Teclis, poisons Ariel, and reunites the elves at enormous cost. When the Haven is lost, she sacrifices her remaining divinity to send the final alliance to Middenheim."),
    entry("malekith", "Malekith", "Person · Elves", ["Malekith"],
      "The Witch King of the Dark Elves and son of the first Phoenix King. His ancient failure in Asuryan's flame began the division of the elven peoples.",
      "He is revealed as the rightful Phoenix King, becomes the Incarnate of Shadow, and rules the reunited elves as Eternity King. He fights beside former enemies in the final alliance."),
    entry("imrik", "Imrik", "Person · High Elves", ["Imrik"],
      "Prince of Caledor and the greatest living High Elf dragon lord.",
      "After communing with Caledor Dragontamer, he supports Malekith's return and provides the betrayal that opens Ulthuan to the invasion."),
    entry("asuryan", "Asuryan", "Deity · Elves", ["Asuryan"],
      "The creator and highest god of the traditional elven pantheon, whose sacred flame judges each Phoenix King.",
      "Malekith's passage through the true flame proves that his ancient claim was not false, overturning the political order of Ulthuan."),
    entry("tyrion", "Tyrion", "Person · High Elves", ["Tyrion"],
      "Ulthuan's greatest living warrior, twin brother of Teclis, and secret father of Aliathra.",
      "Grief and Khaine's influence turn him into the Avatar of Khaine and leader of the losing side in the elven civil war. Teclis later resurrects him as the Incarnate of Light; he kills Mannfred before the world ends."),
    entry("widowmaker", "The Widowmaker", "Artefact · Elves", ["the Widowmaker", "Widowmaker"],
      "The Sword of Khaine, an overwhelmingly powerful weapon that magnifies its bearer's rage and binds them to the elven god of murder.",
      "Tyrion draws it on the Blighted Isle and becomes Khaine's avatar. After Tyrion dies, its power departs and Malekith throws the blade into the sea."),
    entry("khaine", "Khaine", "Deity · Elves", ["Khaine"],
      "The elven god of murder, war, and violent excellence. His influence is embodied in the Widowmaker.",
      "Khaine's power consumes Tyrion and turns Ulthuan's political war into a murderous religious division."),
    entry("morathi", "Morathi", "Person · Dark Elves", ["Morathi"],
      "Malekith's mother, an ancient sorceress and tireless manipulator whose ambitions helped cause the original elven Sundering.",
      "She supports Tyrion's transformation into the Avatar of Khaine and leads his faction from behind the throne. The collapsing Great Vortex drags her away."),
    entry("alarielle", "Alarielle", "Person · High and Wood Elves", ["Alarielle"],
      "The Everqueen of Ulthuan, spiritual counterpart to the Phoenix King and mother of Aliathra.",
      "She merges with Ariel, becomes the Incarnate of Life, marries Malekith to seal the elven reunification, and joins the final effort to close the rift."),
    entry("orion", "Orion", "Person · Wood Elves", ["Orion"],
      "The immortal king of Athel Loren and avatar of the hunter-god Kurnous, reborn with the forest's seasons.",
      "He opposes Tyrion's invasion of the forest and is killed by the Avatar of Khaine, a loss from which Athel Loren never recovers."),
    entry("alith-anar", "Alith Anar", "Person · High Elves", ["Alith Anar"],
      "The ageless Shadow King of Nagarythe, enemy of Malekith but no friend to Ulthuan's complacent rulers.",
      "His arrow kills Tyrion in the Final Battle, ending the Avatar of Khaine and allowing the Great Vortex to be unbound."),
    entry("caradryan", "Caradryan", "Person · High Elves", ["Caradryan"],
      "Captain of the Phoenix Guard, a warrior-priest accustomed to obeying destinies revealed by Asuryan.",
      "Fire first chooses him when the Vortex is unbound and chooses him again after Ungrim's death. He dies fighting Ka'Bandha at Middenheim, leaving Fire without a bearer."),
    entry("thanquol", "Grey Seer Thanquol", "Person · Skaven", ["Grey Seer Thanquol", "Thanquol"],
      "A powerful, paranoid Grey Seer whose grand plans often survive only because someone else suffers the consequences.",
      "He restores his standing by summoning Skreech Verminking and overseeing Nuln's destruction. He represents the Skaven's mix of immense power, rivalry, and accidental success."),
    entry("skreech", "Skreech Verminking", "Person · Skaven", ["Skreech Verminking", "Skreech"],
      "The ruler of the Verminlords, formed from the souls of ancient Skaven leaders and empowered directly by the Great Horned Rat.",
      "He gives Thanquol authority, directs the Great Uprising, and negotiates the Skaven alliance with Archaon."),
    entry("queek", "Queek Headtaker", "Person · Skaven", ["Queek Headtaker", "Queek"],
      "Clan Mors' most feared warlord, a direct and unusually courageous fighter by Skaven standards.",
      "He kills Belegar and claims Karak Eight Peaks, then leads the assault on Karaz-a-Karak. Thorgrim kills him during the Dwarfs' last great battlefield victory."),
    entry("belegar", "Belegar Ironhammer", "Person · Dwarfs", ["Belegar Ironhammer", "Belegar"],
      "The Dwarf king attempting to reclaim Karak Eight Peaks from Skaven and Night Goblins.",
      "Years of three-sided war leave him isolated. Queek kills him in the Hall of Pillared Iron, ending the Dwarf claim inside the hold."),
    entry("ungrim", "Ungrim Ironfist", "Person · Dwarfs", ["Ungrim Ironfist", "Ungrim"],
      "The Slayer King of Karak Kadrin, bound both to rule his people and to seek an honourable death.",
      "He finds his hold exterminated, becomes the Incarnate of Fire, helps save Karaz-a-Karak, and finally dies covering the retreat from Averheim."),
    entry("thorgrim", "Thorgrim Grudgebearer", "Person · Dwarfs", ["Thorgrim Grudgebearer", "Thorgrim"],
      "The High King of the Dwarfs and keeper of their accumulated grievances.",
      "He kills Queek and routs the Skaven besieging Karaz-a-Karak, but Snikch assassinates him after the victory and leaves the capital leaderless."),
    entry("snikch", "Deathmaster Snikch", "Person · Skaven", ["Deathmaster Snikch", "Snikch"],
      "Clan Eshin's greatest assassin, used when the Skaven Council needs a death no army can reliably deliver.",
      "He murders the exhausted Thorgrim inside Karaz-a-Karak, turning a Dwarf battlefield victory into the fall of their realm."),
    entry("mazdamundi", "Lord Mazdamundi", "Person · Lizardmen", ["Lord Mazdamundi", "Mazdamundi"],
      "The most active of the ancient Slann mage-priests and the leading interpreter of the Old Ones' Great Plan.",
      "He coordinates Lustria's defence, launches the temple-ships, and dies diverting the fragments of Morrslieb away from the planet."),
    entry("kroak", "Lord Kroak", "Person · Lizardmen", ["Lord Kroak", "Kroak"],
      "A mummified relic-priest whose spirit remains one of the strongest magical beings in the world.",
      "His final spell contains the worst of Morrslieb's destruction long enough for the Lizardmen exodus to escape."),
    entry("valten", "Valten", "Person · The Empire", ["Valten"],
      "A blacksmith's son hailed as a chosen of Sigmar and armed with Ghal Maraz while Karl Franz is missing.",
      "He becomes a symbol of resistance, reaches besieged Middenheim, and is murdered by Lurklox before his promised duel with Archaon."),
    entry("martak", "Gregor Martak", "Person · The Empire", ["Gregor Martak", "Martak"],
      "A shaman and Amber Wizard whose visions repeatedly guide the Empire through the final invasions.",
      "He finds Karl Franz before Altdorf, helps defend the Empire, and receives Ulric's last divine spark at Middenheim before Archaon kills him."),
    entry("todbringer", "Boris Todbringer", "Person · The Empire", ["Boris Todbringer", "Todbringer"],
      "Elector Count of Middenland and ruler of Middenheim, defined by his long war against the Beastlord Khazrak.",
      "He kills Khazrak during the siege but is torn apart by the surrounding Beastmen, leaving Middenheim without its count."),
    entry("khazrak", "Khazrak the One-Eye", "Person · Beastmen", ["Khazrak the One-Eye", "Khazrak"],
      "A calculating Beastlord and Boris Todbringer's lifelong enemy in the forests of Middenland.",
      "Their feud ends during Middenheim's siege when Todbringer kills him, only to die moments later among Khazrak's herd."),
    entry("lurklox", "Lurklox", "Person · Skaven", ["Lurklox"],
      "A shadowy Verminlord allied with the Skaven assault on Middenheim.",
      "He murders Valten from behind and later helps open Karaz-a-Karak to the Skaven, deciding two wars through treachery rather than open combat."),
    entry("ulric", "Ulric", "Deity · The Empire", ["Ulric"],
      "The northern Imperial god of winter, wolves, battle, and self-reliance. Middenheim is the centre of his worship.",
      "His last power passes into Martak during the city's fall. Archaon kills Martak and extinguishes Ulric's presence in the world."),
    entry("isabella", "Isabella von Carstein", "Person · Vampire Counts", ["Isabella von Carstein", "Isabella"],
      "Vlad's wife and fellow Vampire Count, resurrected and possessed by Nurgle during the last war.",
      "She leads the Army of Blight into Sylvania. Vlad later uses the Carstein Ring and a mutual death to free her from the daemon controlling her."),
    entry("luthor-huss", "Luthor Huss", "Person · The Empire", ["Luthor Huss"],
      "A warrior-priest of Sigmar known for absolute conviction and contempt for corrupt authority.",
      "The spirit called the Nameless possesses him during Nurgle's invasion of Sylvania. Vlad manoeuvres the possession into breaking, but Isabella kills Huss soon after."),
    entry("belakor", "Be'lakor", "Person · Daemons of Chaos", ["Be'lakor"],
      "The first Daemon Prince of Chaos, condemned to crown later Everchosen and consumed by resentment toward them.",
      "He manipulates the Bretonnian Civil War, corrupts Athel Loren's defenders, releases Mannfred, and attacks the Incarnates while seeking to ruin both Archaon and the world."),
    entry("jerrod", "Jerrod", "Person · Bretonnia", ["Jerrod"],
      "A Grail Knight and veteran of Bretonnia's wars who reaches the final council as one of his kingdom's last great champions.",
      "Mannfred's revelation destroys his faith in the Lady of the Lake, but Jerrod still protects Lileath from Be'lakor. His choice helps expose the threat beneath Middenheim and sends the alliance to its final battle."),
    entry("hellebron", "Hellebron", "Person · Dark Elves", ["Hellebron"],
      "The ancient Hag Queen of Har Ganeth and a fanatical servant of Khaine.",
      "Unable to accept Malekith's new order, she joins Be'lakor's attack on Athel Loren and later dies fighting Alarielle at Middenheim."),
    entry("grimgor", "Grimgor Ironhide", "Person · Orcs & Goblins", ["Grimgor Ironhide", "Grimgor"],
      "The most powerful Orc warlord of the age, interested above all in finding and defeating the strongest possible opponent.",
      "He arrives as the Incarnate of Beasts and folds Malekith's army into his Waaagh!. He nearly defeats Archaon and damages the Eye of Sheerian before the Everchosen beheads him."),
    entry("sigmar", "Sigmar", "Deity · The Empire", ["Sigmar"],
      "Founder of the Empire, worshipped as its chief god, and original wielder of Ghal Maraz.",
      "His spirit enters Karl Franz after Altdorf. Reunited with his hammer at Middenheim, he fully awakens, kills Ka'Bandha, defeats Archaon, and survives the world's end only as a glowing remnant."),
    entry("durthu", "Durthu", "Person · Wood Elves", ["Durthu"],
      "The eldest surviving Treeman Ancient and one of Athel Loren's most powerful guardians.",
      "He defends Alarielle through the elven civil war, kills the corrupted Coeddil, and gives his remaining life to heal Alarielle at Middenheim."),
    entry("krell", "Krell", "Person · Undead", ["Krell"],
      "An ancient Chaos champion raised as a Wight King and bound to Nagash's service through Arkhan.",
      "He serves as a Mortarch and leads Nagash's armies through several campaigns. Sigvald destroys him during the final assault on Middenheim."),
    entry("kabandha", "Ka'Bandha", "Person · Daemons of Chaos", ["Ka'Bandha"],
      "One of Khorne's greatest Bloodthirsters, sent to hunt the Emperor and break the Incarnate alliance.",
      "He kills Caradryan at Middenheim, releasing Fire, before the fully awakened Sigmar destroys him."),

    entry("mousillon", "Mousillon", "Place · Bretonnia", ["Mousillon"],
      "A ruined, plague-haunted Bretonnian dukedom whose nobility has long been associated with corruption and undeath.",
      "It gives Mallobaude a power base, soldiers, and a grievance against the rest of Bretonnia."),
    entry("athel-loren", "Athel Loren", "Place · Wood Elves", ["Athel Loren"],
      "A vast magical forest bordering Bretonnia, home to the Wood Elves and bound together by the living network called the Weave.",
      "It shelters the elven survivors after Ulthuan sinks and later becomes the meeting place of the Incarnates. It is the last realm erased when the world ends."),
    entry("sylvanian", "Sylvania", "Place · The Empire", ["Sylvania"],
      "An eastern province of the Empire dominated by the von Carstein Vampires, haunted forests, and a population accustomed to undead rulers.",
      "It is the site of Nagash's resurrection, the anchor of the Wind of Death, and the final capital of his undead realm."),
    entry("kislev", "Kislev", "Place · Human realm", ["Kislev"],
      "The northern human kingdom that traditionally absorbs the first impact of Chaos invasions before they reach the Empire.",
      "Its collapse removes the Old World's main northern shield and exposes the Empire directly to Archaon's hosts."),
    entry("nehekhara", "Nehekhara", "Place · Tomb Kings", ["Nehekhara"],
      "The ancient desert civilisation of the Tomb Kings, lying south of the Old World and ruled from city-sized necropolises.",
      "Nagash invades it to conquer its underworld, destroy Settra, and reclaim the Black Pyramid at Khemri."),
    entry("khemri", "Khemri", "Place · Nehekhara", ["Khemri"],
      "Settra's capital and the greatest city of the Tomb Kings, built around the Black Pyramid created by Nagash in ancient times.",
      "Settra wins the battle outside it, but Nagash enters by treachery, seizes the underworld, and erases the city."),
    entry("black-pyramid", "The Black Pyramid", "Place and artefact · Undead", ["the Black Pyramid", "Black Pyramid"],
      "A colossal magical pyramid built by Nagash to collect and amplify death magic.",
      "Nagash recovers it at Khemri and makes it the heart of his new realm. Skaven bombs later destroy it and the stored power he needed to become a true god."),
    entry("auric-bastion", "The Auric Bastion", "Place and spell · The Empire", ["the Auric Bastion", "Auric Bastion"],
      "A vast magical wall raised by Gelt across the Empire's northern frontier and maintained by both wizardry and priestly faith.",
      "It delays Chaos long enough for the Empire to mobilise, but infiltration, plague, Gelt's disgrace, and the withdrawal of religious support cause it to fail."),
    entry("altdorf", "Altdorf", "Place · The Empire", ["Altdorf"],
      "Capital of the Empire, seat of Karl Franz, the Colleges of Magic, and the Grand Theogonist.",
      "Nurgle's vanguard turns the city into an overlap with the Plague God's garden. The defenders survive, but Altdorf is effectively destroyed as a functioning capital."),
    entry("ulthuan", "Ulthuan", "Place · High Elves", ["Ulthuan"],
      "The ring-shaped island homeland of the High Elves, held above the sea by ancient magic and centred on the Great Vortex.",
      "It becomes the battlefield of the elven civil war. Unbinding the Vortex removes the magic supporting the island, and Ulthuan sinks."),
    entry("naggaroth", "Naggaroth", "Place · Dark Elves", ["Naggaroth"],
      "The cold western continent ruled by Malekith and the Dark Elves after their exile from Ulthuan.",
      "Chaos and Skaven invasions make it indefensible, forcing Malekith to abandon it and stake everything on Ulthuan."),
    entry("great-vortex", "The Great Vortex", "Place and spell · Ulthuan", ["the Great Vortex", "Great Vortex"],
      "An ancient magical vortex at Ulthuan's centre that draws excess Chaos magic out of the world and makes daemonic existence harder to sustain.",
      "Teclis unbinds it to free the eight Winds of Magic. That creates the Incarnates but also removes a central protection against Chaos and causes Ulthuan to sink."),
    entry("nuln", "Nuln", "Place · The Empire", ["Nuln"],
      "The Empire's great industrial and artillery city, home to its largest foundries and engineering works.",
      "Thanquol and Skreech destroy it from below, depriving the Empire of weapons and demonstrating that no city is safe from the Under-Empire."),
    entry("eight-peaks", "Karak Eight Peaks", "Place · World's Edge Mountains", ["Karak Eight Peaks"],
      "A vast ruined Dwarf hold contested for generations by Belegar's Dwarfs, Skarsnik's Night Goblins, and Queek's Skaven.",
      "Queek kills Belegar during the final struggle, ending the Dwarf attempt to reclaim it."),
    entry("karak-kadrin", "Karak Kadrin", "Place · Dwarfs", ["Karak Kadrin"],
      "The Slayer Keep, ruled by Ungrim Ironfist and sacred to the Dwarf god Grimnir.",
      "Skaven poison gas exterminates the hold while Ungrim is away. His discovery of its dead helps trigger his transformation into the Incarnate of Fire."),
    entry("karaz-a-karak", "Karaz-a-Karak", "Place · Dwarfs", ["Karaz-a-Karak"],
      "The Everpeak, ancestral capital of the Dwarf realms and seat of the High King.",
      "Thorgrim wins the last open battle outside it, but his assassination lets the Skaven penetrate the hold and break the Dwarf realm."),
    entry("lustria", "Lustria", "Place · Lizardmen", ["Lustria"],
      "The jungle continent west of the Old World, filled with Lizardmen temple-cities and ruled by the ancient Slann.",
      "The Skaven plague its cities and shatter Morrslieb above it. Falling moon fragments devastate the continent as the surviving Lizardmen escape in temple-ships."),
    entry("morrslieb", "Morrslieb", "Celestial body · Chaos", ["Morrslieb"],
      "The unstable green Chaos moon, rich in warpstone and treated with fear across the world.",
      "Clan Skryre shatters it as a weapon against the Slann. Its fragments destroy Lustria and the Southlands despite the Lizardmen's efforts to save the planet."),
    entry("middenheim", "Middenheim", "Place · The Empire", ["Middenheim"],
      "A heavily fortified Imperial city built atop the mountain called the Fauschlag and sacred to Ulric.",
      "Archaon captures it in 2527, extinguishes Ulric, and excavates the artefact beneath it. The city becomes the battlefield on which the world finally ends."),
    entry("fauschlag", "The Fauschlag", "Place · Middenheim", ["the Fauschlag", "Fauschlag"],
      "The immense rock on which Middenheim stands, riddled with ancient tunnels and structures older than the city.",
      "Archaon excavates an artefact beneath it that collapses into the final Chaos rift."),
    entry("averheim", "Averheim", "Place · The Empire", ["Averheim"],
      "Capital of Averland in the southern Empire and the last Imperial city still holding after Middenheim falls.",
      "Its destruction in 2528 forces Karl Franz, Gelt, Ungrim, and the surviving refugees to abandon the Empire for Athel Loren."),
    entry("oak-of-ages", "The Oak of Ages", "Place · Athel Loren", ["the Oak of Ages", "Oak of Ages"],
      "The spiritual heart of Athel Loren and a living nexus of the worldroots connecting distant forests and hidden paths.",
      "It shelters the elven survivors, anchors the last realm of life, and disappears only at the very end of the world's destruction."),
    entry("incarnates", "The Incarnates", "Concept · Magic", ["the Incarnates", "Incarnates", "Incarnate"],
      "Mortal vessels chosen to contain and wield one of the eight unbound Winds of Magic as a single concentrated power.",
      "Their alliance is the only force strong enough to oppose Archaon and close the final rift. Its success depends on keeping all eight Winds under control."),
    entry("ghal-maraz", "Ghal Maraz", "Artefact · The Empire", ["Ghal Maraz"],
      "Sigmar's legendary warhammer and the chief symbol of Imperial rule, carried by Karl Franz before being entrusted to Valten.",
      "Reclaiming it at Middenheim lets Sigmar fully awaken within Karl Franz and confront Archaon at his original strength."),
    entry("slayer-of-kings", "The Slayer of Kings", "Artefact · Chaos", ["the Slayer of Kings", "Slayer of Kings"],
      "Archaon's daemon-bound sword, containing the greater daemon U'zuhl.",
      "Its released strength lets Archaon kill Grimgor. Sigmar later destroys the blade during their duel."),
  ];

  const byKey = new Map(entries.map((item) => [item.key, item]));
  const aliases = entries
    .flatMap((item) => item.aliases.map((alias) => ({ alias, key: item.key })))
    .sort((a, b) => b.alias.length - a.alias.length);

  const escapePattern = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const aliasPattern = new RegExp(`(?<![\\p{L}\\p{N}])(${aliases.map(({ alias }) => escapePattern(alias)).join("|")})(?![\\p{L}\\p{N}])`, "giu");
  const aliasLookup = new Map(aliases.map(({ alias, key }) => [alias.toLocaleLowerCase(), key]));

  const shouldSkip = (node) => {
    const parent = node.parentElement;
    return !parent || parent.closest("a, button, dialog, script, style, textarea, [data-no-glossary]");
  };

  const annotate = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!shouldSkip(node) && aliasPattern.test(node.nodeValue)) textNodes.push(node);
      aliasPattern.lastIndex = 0;
    }

    textNodes.forEach((node) => {
      const fragment = document.createDocumentFragment();
      let cursor = 0;
      aliasPattern.lastIndex = 0;
      for (const match of node.nodeValue.matchAll(aliasPattern)) {
        fragment.append(node.nodeValue.slice(cursor, match.index));
        const label = match[0];
        const key = aliasLookup.get(label.toLocaleLowerCase());
        const button = document.createElement("button");
        button.type = "button";
        button.className = "glossary-term";
        button.dataset.glossary = key;
        button.setAttribute("aria-haspopup", "dialog");
        button.textContent = label;
        fragment.append(button);
        cursor = match.index + label.length;
      }
      fragment.append(node.nodeValue.slice(cursor));
      node.replaceWith(fragment);
    });
  };

  const dialog = document.querySelector("#glossary-dialog");
  const title = document.querySelector("#glossary-title");
  const kind = document.querySelector("#glossary-kind");
  const description = document.querySelector("#glossary-description");
  const role = document.querySelector("#glossary-role");
  const closeButton = dialog?.querySelector(".glossary-dialog__close");
  let returnFocus = null;

  const closeDialog = () => {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else {
      dialog.removeAttribute("open");
      returnFocus?.focus();
    }
  };

  const openDialog = (key, trigger) => {
    const item = byKey.get(key);
    if (!dialog || !item) return;
    title.textContent = item.name;
    kind.textContent = item.kind;
    description.textContent = item.description;
    role.textContent = item.role;
    returnFocus = trigger;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    closeButton?.focus();
  };

  annotate(document.querySelector(".summary-sheet"));

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-glossary]");
    if (trigger) openDialog(trigger.dataset.glossary, trigger);
  });

  closeButton?.addEventListener("click", closeDialog);
  dialog?.addEventListener("close", () => returnFocus?.focus());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });
})();
