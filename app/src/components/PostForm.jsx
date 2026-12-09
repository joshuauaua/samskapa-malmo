import { AUDIENCES, CURRENT_MEMBER } from '../data/sampleData.js';

// In the prototype only type and name are kept; the other fields show what the
// real form will ask for. Lists below are examples (see the brief).
const FORM_ORG_TYPES = ['Idéburen sektor', 'Offentlig', 'Samverkansinitiativ', 'Forskning', 'Enskilt initiativ', 'Annat'];
const FORM_DISTRICTS = ['Rosengård', 'Möllevången', 'Sofielund', 'Lindängen', 'Hyllie', 'Centrum', 'Hela Malmö'];
const CONNECTION_CHOICES = [
  'Samverkan Södra Innerstaden',
  'Mötesplats Hyllie',
  'Lindängens utvecklingsgrupp',
  'Nätverket Stad och hälsa',
];

export default function PostForm({ title, form, onChange, onSubmit, onCancel }) {
  const isOrg = form.type === 'Organisation';
  const isEvent = form.type === 'Event';

  return (
    <form
      className="post-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <h2 className="h-step">{title}</h2>
      <p className="body-xs">
        Lägg upp sådant som bidrar till ett hållbart och rättvist Malmö. Skriv om verksamheten, inte om enskilda personer.
      </p>

      <div className="form-row">
        <div className="field">
          <label htmlFor="f-type" className="label">
            Typ
          </label>
          <select id="f-type" className="input" value={form.type} onChange={(e) => onChange({ type: e.target.value })}>
            <option value="Organisation">Organisation</option>
            <option value="Initiativ">Initiativ</option>
            <option value="Event">Event</option>
          </select>
        </div>
        <div className="field grow-2">
          <label htmlFor="f-name" className="label">
            Namn eller titel
          </label>
          <input
            id="f-name"
            className="input"
            placeholder="Till exempel Grannfest på torget"
            value={form.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-desc" className="label">
          Beskrivning
        </label>
        <textarea id="f-desc" rows={3} className="input" placeholder="Vad gör ni, för vem och hur kan man vara med?" />
      </div>

      <fieldset className="fieldset">
        <legend className="label">Främsta målgrupp (en eller flera)</legend>
        <div className="row gap-16 wrap">
          {AUDIENCES.map((a) => (
            <label key={a} className="check-inline">
              <input type="checkbox" /> {a}
            </label>
          ))}
        </div>
      </fieldset>

      {isOrg ? (
        <div className="field narrow-field">
          <label htmlFor="f-orgtype" className="label">
            Typ av organisation
          </label>
          <select id="f-orgtype" className="input">
            {FORM_ORG_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      ) : (
        <div className="field narrow-field">
          <label htmlFor="f-belongs" className="label">
            Hör till organisation <span className="hint">(frivilligt)</span>
          </label>
          <select id="f-belongs" className="input">
            <option>{CURRENT_MEMBER.org}</option>
            <option>Ingen organisation</option>
          </select>
        </div>
      )}

      <div className="form-row">
        <fieldset className="fieldset field">
          <legend className="label">
            Stadsdel <span className="hint">(välj en eller flera)</span>
          </legend>
          <div className="row gap-4-14 wrap">
            {FORM_DISTRICTS.map((d) => (
              <label key={d} className="check-inline">
                <input type="checkbox" defaultChecked={d === 'Rosengård'} /> {d}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field">
          <label htmlFor="f-address" className="label">
            Adress <span className="hint">(frivilligt)</span>
          </label>
          <input id="f-address" className="input" />
        </div>
      </div>

      {isEvent && (
        <>
          <div className="form-row">
            <div className="field">
              <label htmlFor="f-start" className="label">
                Start
              </label>
              <input id="f-start" type="datetime-local" className="input" />
            </div>
            <div className="field">
              <label htmlFor="f-end" className="label">
                Slut
              </label>
              <input id="f-end" type="datetime-local" className="input" />
            </div>
          </div>
          <div className="note">Eventet döljs på nätverkskartan två veckor efter att det har varit.</div>
        </>
      )}

      <div className="field">
        <label htmlFor="f-web" className="label">
          Webb och sociala medier
        </label>
        <input id="f-web" className="input" placeholder="https://" />
      </div>

      {!isEvent && (
        <fieldset className="fieldset fieldset-boxed">
          <legend className="label">Samarbetar med (frivilligt)</legend>
          <div className="row gap-16 wrap">
            {CONNECTION_CHOICES.map((c) => (
              <label key={c} className="check-inline">
                <input type="checkbox" /> {c}
              </label>
            ))}
          </div>
          <div className="note">
            Den andra får en fråga och säger ja eller nej. Kopplingen syns först när den andra har sagt ja.
          </div>
        </fieldset>
      )}

      <div className="info-neutral">
        <strong>Kontaktperson:</strong> du, {CURRENT_MEMBER.name}. Namn, e-post och telefon syns bara för inloggade
        medlemmar, inte publikt.
      </div>

      <div className="row gap-12 wrap">
        <button type="submit" className="btn btn-primary">
          Skicka för godkännande
        </button>
        <button type="button" className="btn btn-plain" onClick={onCancel}>
          Avbryt
        </button>
      </div>
    </form>
  );
}
