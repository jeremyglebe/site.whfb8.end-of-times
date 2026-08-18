import type { Metadata } from "next";
import Link from "next/link";
import {
  battles,
  chapterOne,
  chronology,
  openQuestions,
} from "../../../lib/research/nagash";

export const metadata: Metadata = {
  title: "Nagash Research — An Accursed Alliance | The End of Times",
  description:
    "A sourced chronology and battle register for the first chapter of Warhammer: The End Times — Nagash.",
  openGraph: {
    title: "Nagash Research — An Accursed Alliance",
    description:
      "The first sourced chronology and battle register for The End of Times branching campaign.",
    images: [],
  },
  twitter: {
    title: "Nagash Research — An Accursed Alliance",
    description:
      "The first sourced chronology and battle register for The End of Times branching campaign.",
    images: [],
  },
};

function Sources({ sources }: { sources: { source: string; pages: string }[] }) {
  return (
    <ul className="source-list" aria-label="Source references">
      {sources.map((source) => (
        <li key={`${source.source}-${source.pages}`}>
          {source.source} · {source.pages}
        </li>
      ))}
    </ul>
  );
}

export default function NagashResearch() {
  return (
    <main className="research-page">
      <nav className="research-nav" aria-label="Research navigation">
        <Link className="wordmark" href="/">
          <span className="wordmark-mark">E·T</span>
          <span>The End of Times</span>
        </Link>
        <Link href="/">← Project home</Link>
      </nav>

      <header className="research-hero">
        <div>
          <p className="eyebrow">Volume I · Research ledger</p>
          <h1>Nagash</h1>
          <p className="research-deck">Chapter 1 · {chapterOne.title}</p>
        </div>
        <dl>
          <div>
            <dt>Date band</dt>
            <dd>{chapterOne.dateBand}</dd>
          </div>
          <div>
            <dt>Current scope</dt>
            <dd>{chronology.length} chronology entries · {battles.length} battle records</dd>
          </div>
        </dl>
      </header>

      <section className="research-summary">
        <p>{chapterOne.scope}</p>
        <p className="status-note">{chapterOne.status}</p>
      </section>

      <section className="ledger-section" aria-labelledby="chronology-title">
        <div className="ledger-heading">
          <p className="eyebrow">Canonical sequence</p>
          <h2 id="chronology-title">Chronology</h2>
          <p>Concise research summaries, not reproduced book text. PDF page references point to the private source archive.</p>
        </div>
        <div className="chronology-list">
          {chronology.map((event) => (
            <article className="chronology-entry" key={event.id}>
              <div className="entry-index">
                <span>{event.order}</span>
                <small>{event.id}</small>
              </div>
              <div className="entry-body">
                <h3>{event.title}</h3>
                <p>{event.summary}</p>
                <div className="consequence">
                  <strong>Campaign consequence</strong>
                  <p>{event.consequence}</p>
                </div>
                <Sources sources={event.sources} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ledger-section" aria-labelledby="battles-title">
        <div className="ledger-heading">
          <p className="eyebrow">Playability audit</p>
          <h2 id="battles-title">Battle register</h2>
          <p>Each record separates the canonical result from the role it might eventually play in a branching campaign.</p>
        </div>
        <div className="battle-grid">
          {battles.map((battle) => (
            <article className="battle-card" key={battle.id}>
              <div className="battle-card-header">
                <span>{battle.id}</span>
                <h3>{battle.title}</h3>
                <p>{battle.location}</p>
              </div>
              <dl>
                <div>
                  <dt>Sides</dt>
                  <dd>{battle.sides}</dd>
                </div>
                <div>
                  <dt>Canonical result</dt>
                  <dd>{battle.result}</dd>
                </div>
                <div>
                  <dt>Campaign function</dt>
                  <dd>{battle.campaignFunction}</dd>
                </div>
                <div>
                  <dt>Official support</dt>
                  <dd>{battle.rulesSupport}</dd>
                </div>
              </dl>
              <Sources sources={battle.sources} />
            </article>
          ))}
        </div>
      </section>

      <section className="questions-panel" aria-labelledby="questions-title">
        <p className="eyebrow">Held open deliberately</p>
        <h2 id="questions-title">Questions before branching</h2>
        <ol>
          {openQuestions.map((question) => <li key={question}>{question}</li>)}
        </ol>
      </section>

      <footer>
        <p>Private scans remain outside this repository.</p>
        <p>Research pass 1 · Chapter 1</p>
      </footer>
    </main>
  );
}
