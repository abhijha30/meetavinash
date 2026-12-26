'use client'

import Link from 'next/link'
import { useState } from 'react'
import { POETRY_BOOK, POETRY_PIECES } from '@/lib/data/poetry'

type Props = {
  copy: {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    body: string
    bookLabel: string
    readCockpit: string
  }
}

export default function PoetrySection({ copy }: Props) {
  const [activeId, setActiveId] = useState<string>(POETRY_PIECES[0]?.id ?? 'safar')
  const active =
    POETRY_PIECES.find((piece) => piece.id === activeId) ?? POETRY_PIECES[0]

  return (
    <section
      id="poetry"
      className="poetry-scene"
      aria-labelledby="poetry-heading"
    >
      <div className="poetry-shell">
        <div className="poetry-header">
          <div>
            <p className="poetry-eyebrow">{copy.eyebrow}</p>
            <h2 id="poetry-heading">
              <span>{copy.titleLine1}</span>{' '}
              <strong>
                {copy.titleLine2}
                <span className="name-period">.</span>
              </strong>
            </h2>
          </div>
          <p className="poetry-lead">{copy.body}</p>
        </div>

        <div className="poetry-grid">
          <aside className="poetry-book-card">
            <span className="poetry-meta-label">{copy.bookLabel}</span>
            <h3 lang="hi">
              {POETRY_BOOK.title}
              <span>{POETRY_BOOK.romanized}</span>
            </h3>
            <p className="poetry-format">{POETRY_BOOK.format}</p>
            <p className="poetry-note">{POETRY_BOOK.note}</p>
            <div
              className="poetry-tabs"
              role="tablist"
              aria-label="Selected poems"
            >
              {POETRY_PIECES.map((piece) => {
                const selected = piece.id === active?.id
                return (
                  <button
                    key={piece.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={
                      selected ? 'poetry-tab poetry-tab-active' : 'poetry-tab'
                    }
                    onClick={() => setActiveId(piece.id)}
                  >
                    <span className="poetry-tab-index">{piece.index}</span>
                    <span className="poetry-tab-name" lang="hi">
                      {piece.title}
                    </span>
                    <span className="poetry-tab-theme">{piece.theme}</span>
                  </button>
                )
              })}
            </div>
            <Link className="poetry-cockpit-link" href="#play">
              {copy.readCockpit}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </aside>

          {active && (
            <article className="poetry-stage" aria-live="polite">
              <div className="poetry-stage-top">
                <span className="poetry-stage-index">
                  VERSE {active.index} // {active.theme.toUpperCase()}
                </span>
                <span className="poetry-stage-sub">{active.subtitle}</span>
              </div>
              <h3 className="poetry-stage-title" lang="hi">
                {active.title}
              </h3>
              <blockquote className="poetry-verses" lang="hi">
                {active.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </blockquote>
              <p className="poetry-translation">{active.translation}</p>
            </article>
          )}
        </div>
      </div>
    </section>
  )
}
