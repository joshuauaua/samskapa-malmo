import { useState } from 'react';
import { CURRENT_MEMBER } from '../data/sampleData.js';
import { statusOf } from '../lib/posts.js';
import PostForm from '../components/PostForm.jsx';

/** My pages: own details and own posts. Members only see and change their own things. */
export default function MyPages({
  posts,
  form,
  notice,
  onFormChange,
  onNewPost,
  onEditPost,
  onCloseForm,
  onSubmitForm,
  onDeletePost,
  onClearNotice,
}) {
  const [confirmId, setConfirmId] = useState(null);
  const editing = posts.find((p) => p.id === form.editId);

  return (
    <main className="page page-narrow">
      <div className="col gap-4">
        <h1 className="h-page">Mina sidor</h1>
        <div className="small muted">
          Inloggad som {CURRENT_MEMBER.name} · du ser och ändrar bara dina egna uppgifter och poster
        </div>
      </div>

      <section className="card col gap-12">
        <h2 className="h-step">
          Mina uppgifter <span className="hint">(syns bara för medlemmar)</span>
        </h2>
        <div className="detail-facts">
          <div>
            <div className="fact-label">Namn</div>
            <div>{CURRENT_MEMBER.name}</div>
          </div>
          <div>
            <div className="fact-label">E-post</div>
            <div>{CURRENT_MEMBER.email}</div>
          </div>
          <div>
            <div className="fact-label">Telefon</div>
            <div>{CURRENT_MEMBER.phone}</div>
          </div>
          <div>
            <div className="fact-label">Organisation</div>
            <div>{CURRENT_MEMBER.org}</div>
          </div>
        </div>
        <div className="row gap-10 wrap">
          <button className="btn btn-outline">Ändra mina uppgifter</button>
          <button className="btn btn-plain">Stäng av utskick</button>
          <button className="btn btn-danger">Ta bort mitt konto</button>
        </div>
      </section>

      <h2 className="h-step">Mina poster</h2>
      {notice === 'sent' && (
        <div role="status" className="notice notice-ok">
          Tack! Posten granskas av en administratör innan den syns på nätverkskartan.
        </div>
      )}
      {notice === 'deleted' && (
        <div role="status" className="notice notice-neutral">
          Posten är borttagen.
        </div>
      )}

      <div className="list-card">
        {posts.map((p) => {
          const status = statusOf(p);
          return (
            <div key={p.id} className="list-row">
              <div className="col gap-4 grow">
                <div className="strong">{p.name}</div>
                <div className="small muted">
                  {p.type} · <span className={`status status-${status.tone}`}>{status.text}</span>
                </div>
              </div>
              {confirmId === p.id ? (
                <div className="row gap-8 wrap center">
                  <span className="body-xs">Ta bort posten?</span>
                  <button
                    className="btn btn-danger-solid"
                    onClick={() => {
                      onDeletePost(p.id);
                      setConfirmId(null);
                    }}
                  >
                    Ja, ta bort
                  </button>
                  <button className="btn btn-plain" onClick={() => setConfirmId(null)}>
                    Avbryt
                  </button>
                </div>
              ) : (
                <div className="row gap-8 wrap">
                  <button
                    className="btn btn-outline"
                    onClick={() => {
                      setConfirmId(null);
                      onEditPost(p);
                    }}
                  >
                    Redigera
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      setConfirmId(p.id);
                      onClearNotice();
                    }}
                  >
                    Ta bort
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        className="btn btn-primary self-start"
        onClick={() => {
          setConfirmId(null);
          onNewPost();
        }}
      >
        + Lägg till organisation, initiativ eller event
      </button>

      {form.open && (
        <PostForm
          title={editing ? `Redigera: ${editing.name}` : 'Ny post'}
          form={form}
          onChange={onFormChange}
          onSubmit={onSubmitForm}
          onCancel={onCloseForm}
        />
      )}
    </main>
  );
}
