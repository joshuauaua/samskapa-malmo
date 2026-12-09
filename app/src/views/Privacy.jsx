import { MEMBER_TERMS } from '../data/sampleData.js';

/** Privacy text and member terms. Both are proposals in the brief. */
export default function Privacy() {
  return (
    <main className="page page-text">
      <section className="text-section">
        <h1 className="h-page">Så hanterar vi dina personuppgifter</h1>
        <div className="note">Förslag på text. Läses av någon som kan GDPR innan sidan lanseras.</div>
        <p>
          <strong>Vem ansvarar?</strong> [ANSVARIG ORGANISATION] ansvarar för uppgifterna. Kontakt: [E-POST].
        </p>
        <p>
          <strong>Vad sparar vi?</strong> Ditt namn och din e-postadress. Om du vill också telefon, organisation och en
          kort text om dig. Dessutom det du själv lägger upp på nätverkskartan.
        </p>
        <p>
          <strong>Varför?</strong> För att du ska kunna vara med i nätverket Samskapa Malmö: logga in, lägga upp poster,
          bli kontaktad av andra medlemmar och få inbjudningar till nätverkets träffar. Vi behandlar uppgifterna med ditt
          samtycke.
        </p>
        <p>
          <strong>Vem ser uppgifterna?</strong> Andra inloggade medlemmar ser ditt namn och dina kontaktuppgifter. Det du
          lägger upp på nätverkskartan syns för alla, men inte dina kontaktuppgifter. Administratören ser allt. Vi säljer
          inte uppgifter och lämnar dem inte vidare.
        </p>
        <p>
          <strong>Hur länge?</strong> Så länge du är medlem. En gång om året ber vi dig bekräfta att uppgifterna stämmer.
        </p>
        <p>
          <strong>Dina rättigheter.</strong> Du kan när som helst se, ändra och ta bort dina uppgifter under Mina sidor,
          eller ta bort hela ditt konto. Då tar du också tillbaka ditt samtycke. Du kan be om en kopia av dina uppgifter.
          Om du är missnöjd kan du klaga hos Integritetsskyddsmyndigheten (IMY).
        </p>
      </section>

      <section className="text-section">
        <h2 className="h-text">Villkor för medlemmar</h2>
        <div className="note">Förslag.</div>
        <p>När jag går med i Samskapa Malmö lovar jag att:</p>
        <ol className="terms-list terms-list-lg">
          {MEMBER_TERMS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <p>Administratören kan säga nej till poster som bryter mot villkoren, och ta bort dem.</p>
      </section>
    </main>
  );
}
