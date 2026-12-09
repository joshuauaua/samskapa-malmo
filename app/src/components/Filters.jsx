import { POST_TYPES, AUDIENCES, ORG_TYPES, DISTRICTS } from '../data/sampleData.js';

function SingleChoice({ label, options, value, onPick }) {
  return (
    <div className="col gap-8">
      <div className="label">{label}</div>
      <div className="row gap-6 wrap">
        {['Alla', ...options].map((opt) => {
          const v = opt === 'Alla' ? null : opt;
          return (
            <button key={opt} className="pill" aria-pressed={value === v} onClick={() => onPick(v)}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Filters({ filters, onChange, onReset }) {
  const toggleAudience = (a) =>
    onChange({
      audiences: filters.audiences.includes(a) ? filters.audiences.filter((x) => x !== a) : [...filters.audiences, a],
    });

  return (
    <aside aria-label="Filter" className="filters">
      <div className="col gap-6">
        <label htmlFor="search" className="label">
          Sök
        </label>
        <input
          id="search"
          type="search"
          className="input"
          placeholder="Namn eller beskrivning"
          value={filters.query}
          onChange={(e) => onChange({ query: e.target.value })}
        />
      </div>

      <SingleChoice label="Typ" options={POST_TYPES} value={filters.type} onPick={(type) => onChange({ type })} />

      <div className="col gap-8">
        <div className="label">
          Främsta målgrupp <span className="hint">(välj en eller flera)</span>
        </div>
        <div className="row gap-6 wrap">
          {AUDIENCES.map((a) => (
            <button key={a} className="pill" aria-pressed={filters.audiences.includes(a)} onClick={() => toggleAudience(a)}>
              {a}
            </button>
          ))}
        </div>
      </div>

      <SingleChoice
        label="Typ av organisation"
        options={ORG_TYPES}
        value={filters.orgType}
        onPick={(orgType) => onChange({ orgType })}
      />

      <div className="col gap-6">
        <label htmlFor="district" className="label">
          Stadsdel
        </label>
        <select id="district" className="input" value={filters.district} onChange={(e) => onChange({ district: e.target.value })}>
          <option value="alla">Alla stadsdelar</option>
          {DISTRICTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <button className="btn-link" onClick={onReset}>
        Rensa alla filter
      </button>
    </aside>
  );
}
