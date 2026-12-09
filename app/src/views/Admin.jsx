import { useState } from 'react';
import { statusOf } from '../lib/posts.js';

/**
 * Approve posts. The admin does not edit texts: a post is approved, sent back
 * to the member with a comment, or removed if it breaks the terms.
 */
export default function Admin({ posts, onApprove, onReturn, onRemove }) {
  const [returnId, setReturnId] = useState(null);
  const [comment, setComment] = useState('');

  const rows = [...posts].sort((a, b) => (a.status === 'pending' ? 0 : 1) - (b.status === 'pending' ? 0 : 1));

  return (
    <main className="page page-narrow">
      <div className="row gap-12 wrap space-between end">
        <div className="col gap-4">
          <h1 className="h-page">Godkänna poster</h1>
          <div className="small muted measure">
            Nya och ändrade poster syns först när de är godkända. Administratören ändrar inte i texten. Behöver något
            rättas skickas posten tillbaka till medlemmen med en kommentar.
          </div>
        </div>
        <button className="btn btn-outline">Ladda ner allt som Excel</button>
      </div>

      <div className="list-card">
        {rows.map((p) => {
          const status = statusOf(p);
          const pending = p.status === 'pending';
          return (
            <div key={p.id} className="list-row list-row-stack">
              <div className="row gap-12 wrap space-between center">
                <div className="col gap-4 grow">
                  <div className="strong">{p.name}</div>
                  <div className="small muted">
                    {p.type} · {p.org} · <span className={`status status-${status.tone}`}>{status.text}</span>
                  </div>
                </div>
                <div className="row gap-8 wrap">
                  {pending && (
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        onApprove(p.id);
                        setReturnId(null);
                      }}
                    >
                      Godkänn
                    </button>
                  )}
                  {pending && (
                    <button
                      className="btn btn-plain"
                      onClick={() => {
                        setReturnId(p.id);
                        setComment('');
                      }}
                    >
                      Skicka tillbaka
                    </button>
                  )}
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      onRemove(p.id);
                      setReturnId(null);
                    }}
                  >
                    Ta bort
                  </button>
                </div>
              </div>
              {returnId === p.id && (
                <div className="col gap-8">
                  <label htmlFor={`comment-${p.id}`} className="label">
                    Kommentar till medlemmen
                  </label>
                  <textarea
                    id={`comment-${p.id}`}
                    rows={2}
                    className="input"
                    placeholder="Vad behöver ändras?"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                  <div className="row gap-8 wrap">
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        onReturn(p.id, comment.trim());
                        setReturnId(null);
                        setComment('');
                      }}
                    >
                      Skicka tillbaka med kommentar
                    </button>
                    <button className="btn btn-plain" onClick={() => setReturnId(null)}>
                      Avbryt
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="note">
        Ta bort används för poster som bryter mot villkoren. Excel-filen innehåller personuppgifter och används bara i
        nätverkets arbete.
      </div>
    </main>
  );
}
