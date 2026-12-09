import { useState } from 'react';
import { MEMBERS } from '../data/sampleData.js';

/** Member list. Only visible to logged-in members. */
export default function Members() {
  const [requested, setRequested] = useState([]);
  const toggle = (id) => setRequested((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  return (
    <main className="page page-narrow">
      <div className="col gap-4">
        <h1 className="h-page">Medlemmar</h1>
        <div className="small muted">
          Listan syns bara för inloggade medlemmar. Använd kontaktuppgifterna för kontakt och samarbete, inte för reklam
          eller massutskick.
        </div>
      </div>
      <div className="list-card">
        {MEMBERS.map((m) => {
          const asked = requested.includes(m.id);
          return (
            <div key={m.id} className="list-row">
              <div className="col gap-4 grow">
                <div className="strong">{m.name}</div>
                <div className="body-xs">{m.org}</div>
                <div className="body-xs">{m.about}</div>
                <div className="small muted">{m.email}</div>
              </div>
              <button className={asked ? 'btn btn-soft' : 'btn btn-outline'} onClick={() => toggle(m.id)}>
                {asked ? 'Förfrågan skickad' : 'Vi samarbetar'}
              </button>
            </div>
          );
        })}
      </div>
      <div className="note">En koppling till en person syns först när personen har sagt ja, och bara för medlemmar.</div>
    </main>
  );
}
