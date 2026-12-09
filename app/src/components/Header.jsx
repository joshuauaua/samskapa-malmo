export default function Header({ mode, view, pendingCount, onNavigate }) {
  const tabs = [
    ['start', 'Om Samskapa Malmö'],
    ['map', 'Nätverkskartan'],
  ];
  if (mode === 'public') tabs.push(['join', 'Gå med eller logga in']);
  if (mode === 'member') tabs.push(['members', 'Medlemmar'], ['mine', 'Mina sidor']);
  if (mode === 'admin')
    tabs.push(['members', 'Medlemmar'], ['admin', pendingCount ? `Godkänna poster (${pendingCount})` : 'Godkänna poster']);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="col gap-2">
          <div className="logo">Samskapa Malmö</div>
          <div className="small muted">Initiativ för ett mer rättvist och hållbart Malmö</div>
        </div>
        <nav aria-label="Meny" className="row gap-8 wrap">
          {tabs.map(([v, label]) => (
            <button key={v} className="tab" aria-pressed={view === v} onClick={() => onNavigate(v)}>
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
