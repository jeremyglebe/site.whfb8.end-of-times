const volumes = [
  { numeral: "I", title: "Nagash", note: "Death returns", state: "Research underway" },
  { numeral: "II", title: "Glottkin", note: "The north descends", state: "Source indexed" },
  { numeral: "III", title: "Khaine", note: "Ulthuan divided", state: "Source indexed" },
  { numeral: "IV", title: "Thanquol", note: "The underworld rises", state: "Source indexed" },
  { numeral: "V", title: "Archaon", note: "The final reckoning", state: "Source indexed" },
];

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="The End of Times home">
          <span className="wordmark-mark">E·T</span>
          <span>The End of Times</span>
        </a>
        <div className="nav-links">
          <a href="#campaign">Campaign</a>
          <a href="/research/nagash">Research</a>
          <a href="#prelude">Prelude</a>
        </div>
        <span className="edition-mark">WFB 8th Edition</span>
      </nav>

      <section className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">An unofficial branching narrative campaign</p>
          <h1>
            The End
            <span>of Times</span>
          </h1>
          <p className="hero-statement">
            The story is written.
            <br />
            <strong>The outcome is not.</strong>
          </p>
          <p className="hero-description">
            A campaign framework for the signature battles of Warhammer&apos;s
            final age—where victories endure, heroes can survive, and every
            ending must be earned at the table.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#campaign">
              Enter the campaign
            </a>
            <a className="button button-secondary" href="/research/nagash">
              Follow the research
            </a>
          </div>
        </div>

        <div className="fate-map" aria-label="The five campaign volumes">
          <div className="fate-line" aria-hidden="true" />
          {volumes.map((volume, index) => (
            <article
              className={`fate-node ${index === 0 ? "fate-node-active" : ""}`}
              key={volume.title}
            >
              <span className="fate-number">{volume.numeral}</span>
              <div>
                <p>{volume.state}</p>
                <h2>{volume.title}</h2>
                <span>{volume.note}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="campaign-intro" id="campaign">
        <div className="section-heading">
          <p className="eyebrow">Five volumes · One changing war</p>
          <h2>A campaign the End Times never had</h2>
        </div>
        <div className="intro-copy">
          <p>
            The original books told a continuous story and supplied many
            individual battle scenarios, but never bound the whole saga into a
            single playable campaign. This project begins there.
          </p>
          <p>
            Canonical battles form the spine. Their results create consequences:
            who survives, which armies remain, what alliances hold, and which
            battlefield the story reaches next.
          </p>
        </div>
        <div className="principles" aria-label="Campaign principles">
          <article>
            <span>01</span>
            <h3>Begin with the record</h3>
            <p>Every scenario starts with the chronology, participants, and consequences established in the original books.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Let victories matter</h3>
            <p>Battle results alter later forces, objectives, alliances, and available routes instead of being forgotten by the next chapter.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Keep the world playable</h3>
            <p>Groups can follow the great arc without needing every faction, model, or engagement represented at their own table.</p>
          </article>
        </div>
      </section>

      <section className="research-panel" id="research">
        <div>
          <p className="eyebrow">The work before the war</p>
          <h2>Research comes first.</h2>
          <p>
            Before alternate histories are written, each volume is being reduced
            to a sourced chronology, battle register, and dependency map. Nagash
            is the first volume under review.
          </p>
        </div>
        <dl className="research-stats">
          <div>
            <dt>5</dt>
            <dd>Narrative volumes</dd>
          </div>
          <div>
            <dt>5</dt>
            <dd>Rules volumes</dd>
          </div>
          <div>
            <dt>I</dt>
            <dd>Volume in review</dd>
          </div>
        </dl>
      </section>

      <section className="prelude" id="prelude">
        <p className="eyebrow">Before Nagash rises</p>
        <h2>There was already a war in Bretonnia.</h2>
        <p>
          Groups with a Bretonnian player will be able to begin with
          <em> The Revolt of Mallobaude</em>, a branching Civil War campaign that
          leads directly into the wider catastrophe.
        </p>
        <a
          className="text-link"
          href="https://jeremyglebe.com/site.whfb8.mallobaude-english-edition/"
        >
          Visit the Bretonnian Civil War prelude →
        </a>
      </section>

      <footer>
        <p>An unofficial fan project for Warhammer Fantasy Battles 8th Edition.</p>
        <p>Research edition · Work in progress</p>
      </footer>
    </main>
  );
}
