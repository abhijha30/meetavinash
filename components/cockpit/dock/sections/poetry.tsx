import { POETRY_BOOK, POETRY_PIECES } from '@/lib/data/poetry'

export default function PoetryDockSection() {
  return (
    <div className="dock-poetry">
      <div className="dock-poetry-book">
        <span className="dock-poetry-tag">{POETRY_BOOK.format}</span>
        <h3>
          {POETRY_BOOK.title} <span>· {POETRY_BOOK.romanized}</span>
        </h3>
        <p className="dock-lead">{POETRY_BOOK.note}</p>
      </div>
      <ol className="dock-poetry-list">
        {POETRY_PIECES.map((piece) => (
          <li key={piece.id} className="dock-poetry-entry">
            <div className="dock-poetry-meta">
              <span>{piece.index}</span>
              <h4>
                {piece.title} <em>({piece.subtitle})</em>
              </h4>
              <span>{piece.theme}</span>
            </div>
            <blockquote lang="hi">
              {piece.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </blockquote>
            <p className="dock-poetry-translation">{piece.translation}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
