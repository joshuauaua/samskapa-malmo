// Texts come from the section "Webbtexter till startsidan" in the brief.

export default function StartPage({ isPublic, onExplore, onJoin }) {
  return (
    <main className="page page-start">
      <section className="col gap-16">
        <h1 className="hero-title">Samskapa Malmö</h1>
        <div className="hero-sub">Initiativ för ett mer rättvist och hållbart Malmö</div>
        <p className="lead">
          Samskapa Malmö är en arena för lärande, samverkan och gemensam handlingskraft för alla som arbetar för ett mer
          rättvist, inkluderande och hållbart Malmö. Här möts människor från föreningsliv, sociala rörelser, Malmö stad,
          akademi och enskilda initiativ. De sista åren har varit utmanande, då krafter i samhället motverkar det som vi i
          nätverket strävar mot. Det är viktigare än någonsin att vi kommer samman nu.
        </p>
        <div className="row gap-12 wrap">
          <button className="btn btn-primary btn-lg" onClick={onExplore}>
            Utforska nätverkskartan
          </button>
          {isPublic && (
            <button className="btn btn-outline btn-lg" onClick={onJoin}>
              Gå med i nätverket
            </button>
          )}
        </div>
      </section>

      <section className="grid-3">
        <div className="card col gap-8">
          <h2 className="h-card">Hitta varandra</h2>
          <p className="body-sm">
            På nätverkskartan visar aktörer i Malmö vad de gör: organisationer, initiativ och event i hela Malmö. De som
            är med är öppna för kontakt och möjliga samarbeten. Sök på stadsdel, målgrupp eller fråga och se vilka som
            redan är igång.
          </p>
        </div>
        <div className="card col gap-8">
          <h2 className="h-card">Träffas</h2>
          <p className="body-sm">
            På Samskapa Malmös träffar kan du lyfta dina egna frågor, bjuda in andra att tänka och agera tillsammans och
            bygga relationer som kan leda till nya samarbeten. Det är ett lärandenätverk som brinner för samskapande, så
            du får verktyg och kunskap om samskapande arbetssätt i praktiken. Som aktör i nätverket blir du inbjuden till
            träffar och får tillgång till vår kunskapsbank via hemsidan.
          </p>
        </div>
        <div className="card col gap-8">
          <h2 className="h-card">Gå med</h2>
          <p className="body-sm">
            Nätverket är öppet för alla som står bakom syftet. Det är gratis, och du deltar så mycket du själv kan och
            vill. Berätta vad du gör och bli en del av gemenskapen.
          </p>
        </div>
      </section>

      <section className="next-meeting">
        <div className="col gap-6 grow">
          <div className="eyebrow">NÄSTA TRÄFF</div>
          <h2 className="h-section">Onsdag 9 december kl. 13.00–16.00 på STPLN</h2>
          <p className="body-sm">
            Samverkan mellan forskning och praktik. Forskningsmiljöer vid Malmö universitet presenterar sig, vi samtalar
            och nätverkar och avslutar med en workshop. Gratis. Anmäl dig senast 5 december.
          </p>
        </div>
        <a className="btn btn-primary btn-lg" href="https://mau.confetti.events/samskapa-malmo">
          Läs mer och anmäl dig
        </a>
      </section>

      <section className="col gap-10 narrow">
        <h2 className="h-section">Vad nätverkskartan är och inte är</h2>
        <p className="body">
          Nätverkskartan är inte en passiv förteckning. Den som är med vill på något sätt lära, utforska och pröva
          tillsammans med andra i nätverket. Därför går man med i nätverket innan man lägger upp något.
        </p>
      </section>

      <section className="col gap-10 narrow">
        <h2 className="h-section">Vilka står bakom</h2>
        <p className="body">
          Initiativtagare är Malmö universitet, Malmö Ideella, Coompanion Skåne, STPLN, Förändringsakademin och Media
          Evolution.
        </p>
        <div className="note">Stäms av.</div>
      </section>

      <section className="quote">
        <div className="quote-text">Vilken utmaning vi än möter så är svaret klart: Tillsammans!</div>
        <div className="quote-source">Fritt efter Margaret Wheatley</div>
      </section>
    </main>
  );
}
