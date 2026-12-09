import { useState } from 'react';
import { MEMBER_TERMS } from '../data/sampleData.js';

const STEPS = [
  'Skriv din e-post',
  'Du får ett mejl med en länk',
  'Skapa konto och godkänn villkoren',
  'Lägg upp organisation, initiativ eller event',
  'Administratören godkänner, sedan syns posten',
];

const FIRST_POST_CHOICES = [
  { type: 'Organisation', label: 'En organisation', text: 'Föreningen, verksamheten eller nätverket du är en del av.' },
  { type: 'Initiativ', label: 'Ett initiativ', text: 'Något ni gör eller driver, till exempel läxhjälp eller en odling.' },
  { type: 'Event', label: 'Ett event', text: 'Något som händer en viss dag, till exempel en träff eller en föreläsning.' },
];

// The membership terms shown in the sign-up form are a slightly shorter version
// of the full terms on the privacy page.
const SHORT_TERMS = [
  MEMBER_TERMS[0],
  MEMBER_TERMS[1],
  'Det jag lägger upp är sant och aktuellt och gäller verksamhet i Malmö.',
  MEMBER_TERMS[3],
  'Jag använder andra medlemmars kontaktuppgifter bara för kontakt och samarbete, inte för reklam eller massutskick.',
  MEMBER_TERMS[5],
  MEMBER_TERMS[6],
];

/**
 * Sign-up flow: e-mail → personal link (no password) → create account and accept terms
 * → choose what to post first. Logging in works the same way as step 1–2.
 */
export default function Join({ onShowPrivacy, onStartPost, onSkip }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [termsOk, setTermsOk] = useState(false);
  const [privacyOk, setPrivacyOk] = useState(false);
  const [warn, setWarn] = useState(false);
  const shownEmail = email.trim() || 'namn@exempel.se';

  const createAccount = () => {
    if (termsOk && privacyOk) {
      setStep(4);
      setWarn(false);
    } else {
      setWarn(true);
    }
  };

  return (
    <main className="page page-narrow">
      <div className="col gap-6">
        <h1 className="h-page">Gå med i Samskapa Malmö</h1>
        <p className="body">
          När du går med blir du en del av nätverket. Du kan visa vad du gör på nätverkskartan, du ser andra medlemmars
          kontaktuppgifter och du blir inbjuden till nätverkets träffar.
        </p>
      </div>

      <ol aria-label="Så går det till" className="steps">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const state = n === step ? 'now' : n < step ? 'done' : 'todo';
          return (
            <li key={n} className={`step step-${state}`} aria-current={n === step ? 'step' : undefined}>
              <span className="step-num">{n}</span>
              <span className="step-label">{label}</span>
            </li>
          );
        })}
      </ol>

      {step === 1 && (
        <section className="card col gap-14">
          <h2 className="h-step">1. Skriv din e-postadress</h2>
          <p className="body-sm">
            Vi skickar en personlig länk till dig. Du behöver inget lösenord. Är du redan medlem loggar du in på samma sätt.
          </p>
          <div className="row gap-12 wrap end">
            <div className="field grow">
              <label htmlFor="join-email" className="label">
                E-post
              </label>
              <input
                id="join-email"
                type="email"
                className="input"
                placeholder="namn@exempel.se"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button className="btn btn-primary" onClick={() => setStep(2)}>
              Skicka länk
            </button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="col gap-14">
          <h2 className="h-step">2. Du får ett mejl</h2>
          <p className="body-sm">Så här ser mejlet ut. Länken är personlig och gäller en kort tid.</p>
          <div className="mail">
            <div className="mail-head">
              <div>
                <strong>Från:</strong> Samskapa Malmö
              </div>
              <div>
                <strong>Till:</strong> {shownEmail}
              </div>
              <div>
                <strong>Ämne:</strong> Din länk till Samskapa Malmö
              </div>
            </div>
            <div className="mail-body">
              <div>Hej!</div>
              <div>
                Klicka på knappen för att gå med i Samskapa Malmö eller logga in. Om du inte har bett om det här mejlet kan
                du bortse från det.
              </div>
              <button className="btn btn-primary self-start" onClick={() => setStep(3)}>
                Öppna min personliga länk
              </button>
              <div className="note">Samskapa Malmö · Initiativ för ett mer rättvist och hållbart Malmö</div>
            </div>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="card col gap-18">
          <h2 className="h-step">3. Skapa ditt konto</h2>
          <div className="info-box">
            <strong>Så används dina uppgifter.</strong> Andra inloggade medlemmar ser ditt namn och dina kontaktuppgifter.
            Inget om dig visas publikt. Du kan när som helst ändra eller ta bort dina uppgifter.{' '}
            <button className="btn-link btn-link-inline" onClick={onShowPrivacy}>
              Läs hela texten
            </button>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="acc-name" className="label">
                Namn
              </label>
              <input id="acc-name" className="input" />
            </div>
            <div className="field">
              <label htmlFor="acc-email" className="label">
                E-post
              </label>
              <input id="acc-email" type="email" className="input input-readonly" value={shownEmail} readOnly />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="acc-phone" className="label">
                Telefon <span className="hint">(frivilligt)</span>
              </label>
              <input id="acc-phone" type="tel" className="input" />
            </div>
            <div className="field">
              <label htmlFor="acc-org" className="label">
                Organisation eller sammanhang <span className="hint">(frivilligt)</span>
              </label>
              <input id="acc-org" className="input" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="acc-about" className="label">
              Kort om mig och vad jag vill samarbeta kring <span className="hint">(frivilligt)</span>
            </label>
            <textarea id="acc-about" rows={3} className="input" />
          </div>

          <div className="terms-box">
            <div className="label">Villkor för medlemmar</div>
            <ol className="terms-list">
              {SHORT_TERMS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={termsOk}
              onChange={() => {
                setTermsOk((v) => !v);
                setWarn(false);
              }}
            />
            <span>Jag godkänner villkoren för medlemmar.</span>
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={privacyOk}
              onChange={() => {
                setPrivacyOk((v) => !v);
                setWarn(false);
              }}
            />
            <span>Jag har läst hur mina personuppgifter hanteras och säger ja till det.</span>
          </label>
          {warn && (
            <div role="alert" className="alert">
              Kryssa i båda rutorna för att gå vidare.
            </div>
          )}
          <button className="btn btn-primary self-start" onClick={createAccount}>
            Skapa konto och gå med
          </button>
        </section>
      )}

      {step === 4 && (
        <section className="card col gap-16">
          <div role="status" className="notice notice-ok">
            Välkommen! Du är nu medlem i Samskapa Malmö.
          </div>
          <h2 className="h-step">4. Lägg upp något som bidrar till ett hållbart och rättvist Malmö</h2>
          <p className="body-sm">
            Välj vad du vill börja med. Du kan lägga upp flera, nu eller senare. En administratör godkänner posten innan
            den syns på nätverkskartan.
          </p>
          <div className="choice-grid">
            {FIRST_POST_CHOICES.map((c) => (
              <button key={c.type} className="choice" onClick={() => onStartPost(c.type)}>
                <span className="choice-label">{c.label}</span>
                <span className="choice-text">{c.text}</span>
              </button>
            ))}
          </div>
          <button className="btn-link" onClick={onSkip}>
            Hoppa över, jag gör det senare
          </button>
        </section>
      )}
    </main>
  );
}
