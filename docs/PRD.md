# PRD: Samskapa Malmö website and Nätverkskartan

Product requirements: what the site does, for whom, and why. How it is built is in [TRD.md](TRD.md).

- **Source:** the Swedish brief by David Ershammar (snapshot in [archive/brief.md](archive/brief.md), live version at https://claude.ai/artifact/3niKqq71MxZrXkZpUJffxK). Where this PRD and the live brief disagree, the brief wins until this file is updated.
- **Status:** prototype. Last synced with the brief: 6 December 2026.
- **Language:** this document is in English. Everything users see on the site is in Swedish (see [Appendix: Swedish copy](#appendix-swedish-copy)).

## 1. Summary

A website for the network Samskapa Malmö, in two parts:

1. **A short landing page** about the network.
2. **Nätverkskartan** ("the network map"), where members list their own organisations, initiatives and events that contribute to a fairer and more sustainable Malmö. Despite the name it is a browsable directory, not a geographic map.

Anyone who wants to list something first joins the network: they create a personal account, accept the terms, and can then add one or more posts. Visitors can browse and filter Nätverkskartan without logging in. Logged-in members also see contact people and the member list. An admin approves posts before they are shown.

## 2. Background and goals

Samskapa Malmö is a network and an arena for learning, collaboration and shared action for everyone working towards a fairer, more inclusive and sustainable Malmö. It started in January 2025 and has gathered around 250 people (open question: 200 or 250) from the City of Malmö, civil society, academia, social movements and other organisations. Initiators: Malmö universitet, Malmö Ideella, Coompanion Skåne, STPLN, Förändringsakademin and Media Evolution.

**Goals for Nätverkskartan**

1. **Make visible** actors working towards the network's goal, across Malmö and across issues.
2. **Give value to the actors**: contact between initiatives, knowing more about each other, easier collaboration.
3. **Shorten the path to action.** Those listed are open to contact and concrete collaboration.
4. **Connect to the meetings.** The map is part of the network's regular physical meetings.
5. **Strengthen the community**, a learning community around shared issues.
6. **Strengthen collaboration** between civil society, social movements, individual initiatives and the public sector (especially the City of Malmö), and in time business.

**Non-goals.** Nätverkskartan is not:

- a passive register or a list of associations;
- a complete list of everything in Malmö (only those who chose to join);
- a place for advertising or sales;
- a replacement for meeting in person.

## 3. Users and roles

| Role | Who | Can do |
| --- | --- | --- |
| Visitor | Anyone, not logged in | Read the landing page, browse and filter Nätverkskartan, join |
| Member | Anyone who created an account and accepted the terms. Membership is personal and free. | Everything a visitor can, plus see contact people, the member list and collaborations; add, edit and delete their own posts and account |
| Admin | Appointed by the network (open question: who) | Approve posts or send them back with a comment; remove posts that break the terms; export everything as Excel |

A member can join without adding any posts. They are then in the member list and get invitations to meetings.

## 4. Site structure

A simple menu at the top. Every part is one click away.

| Part (Swedish menu name) | Contents | Visible to |
| --- | --- | --- |
| Startsida ("Om Samskapa Malmö") | Purpose, meetings, who is behind it, how to join. Deliberately short. | Everyone |
| Nätverkskartan | Posts with filters and search | Everyone |
| Medlemmar | Member list | Members |
| Mina sidor | My details and my posts | Members |
| Gå med | Sign-up | Everyone |
| Godkänna poster | New and changed posts waiting for approval | Admin |

## 5. Functional requirements

### 5.1 Joining and logging in

1. Enter e-mail address on Gå med.
2. Receive an e-mail with a personal link. No password.
3. Create the account: fill in personal details, read how the data is used, tick **two separate boxes**: accept the terms, and consent to the processing of personal data. Store when consent was given. The person is now a member.
4. Optionally add an organisation, initiative or event, now or later.
5. The admin approves the post, then it appears on Nätverkskartan.

Logging in later works the same way: enter e-mail, get a new link.

**Member terms** (proposal, to be confirmed): seven points accepted at sign-up. Exact Swedish text in the appendix. In short: support the network's purpose; equal value and rights of all people, nothing discriminatory, hateful or threatening; content is true, current, about Malmö, and the member has the right to post it; open to contact; use others' contact details only for collaboration, never marketing or mass mailing; no pure advertising or sales; keep details up to date.

### 5.2 Account fields ("Om mig")

| Field | Required | Visible to |
| --- | --- | --- |
| Name | Yes | Members |
| E-mail | Yes | Members |
| Phone | No | Members |
| Organisation or context | No | Members |
| Short text about me and what I want to collaborate on | No | Members |
| Accepted terms (with timestamp) | Yes | Admin only |
| Consent to personal data processing (with timestamp) | Yes | Admin only |

Nothing in the account is public. Ask only for what is needed.

### 5.3 Posts

A post is an **Organisation**, an **Initiative** (Initiativ) or an **Event**.

| Field | Applies to | Input | Visible to |
| --- | --- | --- | --- |
| Type | All | One of Organisation, Initiativ, Event | Everyone |
| Name or title | All | Free text | Everyone |
| Type of organisation | Organisation | One of: Offentlig, Samverkansinitiativ, Idéburen sektor, Forskning, Enskilt initiativ, Annat | Everyone |
| Main audience | All | One or more, e.g. Unga, Personer med psykisk ohälsa, Boende i området, Alla | Everyone |
| Description | All | Short free text | Everyone |
| Website and social media | All | Links | Everyone |
| District (stadsdel) | All | One or more from a list of Malmö districts, or Hela Malmö | Everyone |
| Address | All | Free text, optional | Everyone |
| Date and time | Events only | Start and end | Everyone |
| Belongs to organisation | Initiatives and events | Pick among my organisations, optional | Everyone |
| Collaborates with | Organisations and initiatives | Pick among other posts, see 5.4 | Members, once the other side said yes (open question) |
| Contact person | All | The member who created the post: name, e-mail, phone | Members |

- The option lists (type, audience, organisation type, district) are set by the admin and can change over time.
- A member can edit and delete their own posts at any time. No other member can change them.
- Every new or changed post waits for admin approval before it is shown.
- Events are hidden from Nätverkskartan **14 days** after they took place. The member still sees them in Mina sidor.

### 5.4 Collaborations (kopplingar)

- When adding an organisation or initiative, the member can pick other posts they collaborate with.
- The other side gets a request and says yes or no. The connection is shown only after a yes.
- Each organisation and initiative has a button "Visa samarbeten" that shows **at most 8** collaborators.
- Either side can remove a connection at any time.
- Connections to people in the member list: members only, only after the person said yes. **Later phase, not in the first prototype.**
- A full map of how the network hangs together comes later, when there are enough connections.

### 5.5 Nätverkskartan: browse, filter, sort

- **Filters**, freely combinable (e.g. "events for young people in Rosengård"): type, main audience, type of organisation, district.
- **Search** in name and description.
- **Sort:** A–Ö, newest, or date (soonest first) for events.
- **Everything from one organisation:** one click on an organisation shows all its initiatives and events.
- **Collaborations:** one click shows at most 8 collaborators.
- Visitors who want to reach a contact person see a prompt to join or log in. Website and social links are always public.

### 5.6 Admin

1. Is notified when a post is new or changed.
2. Approves it, or sends it back with a comment. **The admin never edits the member's text.**
3. Can remove posts that break the terms.
4. Can download everything as an Excel file. The file contains personal data and is used only for the network's work.

### 5.7 Public vs members only

| Content | Visitors | Members |
| --- | --- | --- |
| Landing page | Yes | Yes |
| Post fields: name, description, type, audience, district, address, date, web | Yes | Yes |
| Contact person: name, e-mail, phone | No | Yes |
| Member list | No | Yes |
| Connections between organisations and initiatives | No | Yes |
| Connections to people | No | Yes |
| Add, edit, delete own posts | No | Yes |

## 6. Privacy and GDPR

Name, e-mail and phone are personal data. Members control their own data. Where the data is stored is not decided yet, but must be decided **before testing starts**, because testers will enter real data.

- **Information first.** Explain use and visibility before any data is entered.
- **Separate, explicit consent**, distinct from accepting the terms, with a stored timestamp.
- **Data minimisation.** Only name and e-mail are required.
- **Nothing about a person is public.**
- **Own data only.** Members post about themselves and their own activities. A connection to a person is shown only after that person said yes.
- **No sensitive data.** Descriptions are about the activity, not about individuals' health, background or similar.
- **Self-service edit and delete**, including deleting the whole account, which deletes the personal data.
- **No stale data.** Once a year members are asked to confirm their details. No answer after a reminder: posts are hidden, and the account is removed after a period.
- **Opt-out of mailings.** Meeting invitations are part of membership but can be turned off.
- **Proposed constraints:** store data within the EU; no real personal data in the prototype or on GitHub.

The Swedish privacy text in the appendix is a proposal and must be reviewed by someone who knows GDPR before launch. The data controller is not decided.

## 7. Languages

Swedish now. Switching to English, and possibly Arabic, is planned. The language buttons are hidden during the prototype phase.

## 8. Phases and timeline

| Step | Content | Time |
| --- | --- | --- |
| 1. Brief and sketch | Purpose, content, terms, visibility | Done/ongoing |
| 2. Prototype | Landing page, sign-up and account, forms, own posts, Nätverkskartan with filters, member mode, approval | 2–4 working days |
| 3. Test | Testers create accounts and post; short survey or talk afterwards | 2 weeks, planned w. 3–4 2027 |
| 4. Adjust and launch | Texts, look, GDPR text, own domain | A few days to a week; launch w. 6–10 2027, together with the invitation to the March meeting |
| 5. Later | Connections to people, network map | Decided after test |

Hard dependencies:

- Data storage and GDPR handling decided before the test.
- The test can only start when the prototype is complete.

## 9. Open questions

Tracked in the working document (snapshot: [archive/arbetsdokument.md](archive/arbetsdokument.md), live: https://claude.ai/artifact/YBfwX6gDDvZf16AZDnj2ze). The ones that affect the build:

1. Who owns the site and is data controller? Affects where data is stored.
2. Who are the admins?
3. Domain name.
4. Are connections between actors public or members only? (The brief contradicts itself; the prototype shows them to members only.)
5. What happens to a member's posts when they delete their account?
6. Are the option lists (audiences, organisation types, districts) final? The districts are examples.
7. Are the seven terms final?
8. Is the knowledge bank ("kunskapsbank", mentioned on the landing page) part of the prototype?
9. Should the seven real example initiatives stay in the sample data before they have approved their texts?
10. Text fixes in the landing copy: the typo "Mamlmö" and the unfinished sentence "Många i Malmö …".

## Appendix: Swedish copy

Use these texts as written. Change them here (and in the live brief), not only in the code.

### Landing page

- **Rubrik:** Samskapa Malmö
- **Underrubrik:** Initiativ för ett mer rättvist och hållbart Malmö
- **Inledning:** Samskapa Malmö är en arena för lärande, samverkan och gemensam handlingskraft för alla som arbetar för ett mer rättvist, inkluderande och hållbart Malmö. Här möts människor från föreningsliv, sociala rörelser, Malmö stad, akademi och enskilda initiativ. De sista åren har varit utmanande då krafter i samhället motverkar det som vi i nätverket strävar mot. Det är viktigare än någonsin att vi kommer samman nu.
- **Hitta varandra:** På nätverkskartan visar aktörer i Mamlmö vad de gör: organisationer, initiativ och event i hela Malmö. De som är med är öppna för kontakt och möjliga samarbeten. Sök på stadsdel, målgrupp eller fråga och se vilka som redan är igång.
- **Träffas:** På Samskapa Malmös träffar kan du lyfta dina egna frågor, bjuda in andra att tänka och agera tillsammans och bygga relationer som kan leda till nya samarbeten.

  Det är ett lärandenätverk som brinner för samskapande - så du får verktyg och kunskap om samskapande arbetssätt i praktiken. Som aktör i nätverket blir du inbjuden till träffar och får tillgång till vår kunskapsbank via hemsidan. Många i Malmö …
- **Nästa träff:** Onsdag 9 december kl. 13.00–16.00 på STPLN. Tema: samverkan mellan forskning och praktik. Gratis, anmälan senast 5 december. [Läs mer och anmäl dig](https://mau.confetti.events/samskapa-malmo).
- **Gå med:** Nätverket är öppet för alla som står bakom syftet. Det är gratis, och du deltar så mycket du själv kan och vill. Gå med, berätta vad du gör och bli en del av gemenskapen.
- **Vilka står bakom:** Initiativtagare är Malmö universitet, Malmö Ideella, Coompanion Skåne, STPLN, Förändringsakademin och Media Evolution.
- **Citat (last on the page):** Vilken utmaning vi än möter så är svaret klart: Tillsammans! (Open question whether "Fritt efter Margaret Wheatley" stays under it; the prototype still shows it.)

### Member terms (proposal)

När jag går med i Samskapa Malmö lovar jag att:

1. Jag står bakom nätverkets syfte: att tillsammans bidra till ett mer rättvist, inkluderande och hållbart Malmö.
2. Jag står för alla människors lika värde och rättigheter. Jag lägger inte upp något som är diskriminerande, hatiskt eller hotfullt.
3. Det jag lägger upp är sant och aktuellt och gäller verksamhet i Malmö. Jag har rätt att lägga upp det för organisationens eller initiativets räkning.
4. Jag är öppen för kontakt och samarbete med andra i nätverket.
5. Jag använder andra medlemmars kontaktuppgifter bara för kontakt och samarbete i nätverkets anda. Jag använder dem inte för reklam eller massutskick och lämnar dem inte vidare.
6. Jag använder inte nätverkskartan för ren reklam eller försäljning.
7. Jag håller mina uppgifter aktuella och tar bort det som inte längre gäller.

### Privacy text (proposal, needs GDPR review)

> **Så hanterar vi dina personuppgifter**
>
> **Vem ansvarar?** \[ANSVARIG ORGANISATION\] ansvarar för uppgifterna. Kontakt: \[E-POST\].
>
> **Vad sparar vi?** Ditt namn och din e-postadress. Om du vill också telefon, organisation och en kort text om dig. Dessutom det du själv lägger upp på nätverkskartan.
>
> **Varför?** För att du ska kunna vara med i nätverket Samskapa Malmö: logga in, lägga upp poster, bli kontaktad av andra medlemmar och få inbjudningar till nätverkets träffar. Vi behandlar uppgifterna med ditt samtycke.
>
> **Vem ser uppgifterna?** Andra inloggade medlemmar ser ditt namn och dina kontaktuppgifter. Det du lägger upp på nätverkskartan syns för alla, men inte dina kontaktuppgifter. Administratören ser allt. Vi säljer inte uppgifter och lämnar dem inte vidare.
>
> **Hur länge?** Så länge du är medlem. En gång om året ber vi dig bekräfta att uppgifterna stämmer.
>
> **Dina rättigheter.** Du kan när som helst se, ändra och ta bort dina uppgifter under Mina sidor, eller ta bort hela ditt konto. Då tar du också tillbaka ditt samtycke. Du kan be om en kopia av dina uppgifter. Om du är missnöjd kan du klaga hos Integritetsskyddsmyndigheten (IMY).

Consent checkbox text: *Jag har läst hur mina personuppgifter hanteras och säger ja till det.*
