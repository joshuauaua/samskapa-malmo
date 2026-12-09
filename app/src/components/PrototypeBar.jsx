const BRIEF_URL = 'https://claude.ai/artifact/3niKqq71MxZrXkZpUJffxK';

const MODES = [
  ['public', 'Besökare'],
  ['member', 'Medlem'],
  ['admin', 'Administratör'],
];

/** Top bars that only exist in the prototype: link to the brief and a switch for who is looking. */
export default function PrototypeBar({ mode, onPickMode }) {
  return (
    <>
      <div className="brief-bar">
        <strong>Brief:</strong>{' '}
        <a href={BRIEF_URL} target="_blank" rel="noopener">
          Läs briefen för webbsidan och nätverkskartan
        </a>{' '}
        ·{' '}
        <span lang="en">
          Project brief (in Swedish):{' '}
          <a href={BRIEF_URL} target="_blank" rel="noopener">
            claude.ai/artifact/3niKqq71MxZrXkZpUJffxK
          </a>
        </span>
      </div>
      <div className="prototype-bar">
        <span>
          Prototyp. Inget sparas på riktigt. Några poster bygger på verkliga initiativ, men texterna är utkast som de
          inte har godkänt. <strong>Visa sidan som:</strong>
        </span>
        <div role="group" aria-label="Visa sidan som" className="row gap-6">
          {MODES.map(([m, label]) => (
            <button key={m} className="mode-btn" aria-pressed={mode === m} onClick={() => onPickMode(m)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
