import type { Language } from '../i18n/ui'

/** One question in the catalogue, with its answer and optional cross-reference. */
export interface FaqEntry {
  readonly id: string
  readonly question: string
  readonly answer: string
  /** Related answer, rendered as a cross-reference beneath the answer. */
  readonly also?: {
    readonly label: string
    readonly href: string
  }
}

/** One moment of the trip, rendered as a catalogue group. */
export interface FaqGroup {
  readonly id: string
  readonly title: string
  readonly intro: string
  readonly entries: readonly FaqEntry[]
}

/** FAQ page copy for one language. */
export interface FaqCopy {
  readonly title: string
  readonly lead: string
  readonly answersLabel: string
  readonly sectionsLabel: string
  readonly accountLabel: string
  readonly accountValue: string
  readonly indexLabel: string
  readonly indexAria: string
  readonly questionsLabel: string
  readonly alsoLabel: string
  readonly backToIndex: string
  readonly closingTitle: string
  readonly closingLead: string
  readonly closingCta: string
  readonly closingNote: string
  readonly groups: readonly FaqGroup[]
}

/** FAQ copy, keyed by language. Facts follow PRODUCT.md only. */
export const faqCopy: Record<Language, FaqCopy> = {
  it: {
    title: 'Domande frequenti.',
    lead: 'Le risposte che servono prima di aprire l’app, raccolte per momento del viaggio. Se una domanda porta a un’altra, trovi il collegamento sotto la risposta.',
    answersLabel: 'Risposte',
    sectionsLabel: 'Sezioni',
    accountLabel: 'Account',
    accountValue: 'Nessuno',
    indexLabel: 'Indice',
    indexAria: 'Indice delle domande',
    questionsLabel: 'domande',
    alsoLabel: 'Vedi anche',
    backToIndex: 'Torna all’indice',
    closingTitle: 'Il prossimo viaggio, già diviso.',
    closingLead: 'Apri l’app: l’esempio Roma–Firenze è già pronto.',
    closingCta: 'Apri Riparti',
    closingNote: 'Nessun account. Nessun cookie.',
    groups: [
      {
        id: 'before',
        title: 'Prima di partire',
        intro:
          'Come si apre un viaggio, chi inviti e cosa resta salvato quando chiudi la pagina.',
        entries: [
          {
            id: 'account',
            question: 'Serve un account per usare Riparti?',
            answer:
              'No. Apri l’app, aggiungi le tratte e condividi il link. Il viaggio resta nel browser e non viene salvato su un server.',
            also: {
              label: 'I miei dati finiscono online?',
              href: '#q-data',
            },
          },
          {
            id: 'start',
            question: 'Come si apre un viaggio?',
            answer:
              'Apri l’app: l’esempio Roma–Firenze, con Alice, Bob e Carol e una tratta, è già pronto. Cambia i passeggeri e aggiungi le tratte del tuo viaggio.',
            also: {
              label: 'E se un passeggero sale o scende a metà strada?',
              href: '#q-riders',
            },
          },
          {
            id: 'past',
            question: 'Posso dividere un viaggio già fatto?',
            answer:
              'Sì. Inserisci le tratte percorse e indica chi era in macchina su ciascuna: il conto segue il viaggio reale, non una media.',
            also: {
              label: 'Come viene calcolata la quota di ogni passeggero?',
              href: '#q-math',
            },
          },
        ],
      },
      {
        id: 'trip',
        title: 'Il viaggio',
        intro: 'Tratte, passeggeri a bordo e scelta del percorso.',
        entries: [
          {
            id: 'round-trip',
            question: 'Come funziona l’andata e ritorno?',
            answer:
              'Segna la tratta come andata e ritorno: distanza e pedaggi vengono raddoppiati nel conto.',
            also: {
              label: 'Come viene calcolata la quota di ogni passeggero?',
              href: '#q-math',
            },
          },
          {
            id: 'riders',
            question: 'E se un passeggero sale o scende a metà strada?',
            answer:
              'Ogni tratta ha i suoi passeggeri: spunta chi era in macchina su quella tratta. Chi sale a metà paga solo le tratte che fa.',
            also: {
              label: 'Perché il totale non cambia se cambio i passeggeri?',
              href: '#q-total',
            },
          },
          {
            id: 'route',
            question:
              'Posso scegliere tra il percorso veloce e quello senza pedaggi?',
            answer:
              'Sì. La ricerca degli indirizzi costruisce il percorso e l’editor confronta il più veloce con l’alternativa senza pedaggi, quando esiste. Il conto segue la strada che scegli.',
            also: {
              label: 'Cosa mostra il risultato?',
              href: '#q-result',
            },
          },
        ],
      },
      {
        id: 'bill',
        title: 'Il conto',
        intro: 'Come nasce ogni quota, al centesimo.',
        entries: [
          {
            id: 'math',
            question: 'Come viene calcolata la quota di ogni passeggero?',
            answer:
              'Ogni tratta ha distanza, consumo, prezzo del carburante e pedaggi. Il carburante si calcola sulla distanza effettiva, doppia in caso di andata e ritorno, e i pedaggi raddoppiano allo stesso modo. Il totale della tratta viene arrotondato una volta, in centesimi interi, e diviso in parti uguali tra chi era a bordo.',
            also: {
              label: 'E se la divisione non è esatta?',
              href: '#q-cents',
            },
          },
          {
            id: 'cents',
            question: 'E se la divisione non è esatta?',
            answer:
              'Gli importi sono in centesimi interi. I centesimi che avanzano vanno ai primi passeggeri, così la somma delle quote resta identica al totale.',
            also: {
              label: 'Come viene calcolata la quota di ogni passeggero?',
              href: '#q-math',
            },
          },
          {
            id: 'total',
            question: 'Perché il totale non cambia se cambio i passeggeri?',
            answer:
              'Il totale è il costo delle tratte: carburante e pedaggi non dipendono da chi paga. Cambiare i passeggeri cambia come il conto viene diviso, non quanto è costato il viaggio.',
            also: {
              label: 'E se un passeggero sale o scende a metà strada?',
              href: '#q-riders',
            },
          },
          {
            id: 'result',
            question: 'Cosa mostra il risultato?',
            answer:
              'Il totale del viaggio, il totale di ogni passeggero e il dettaglio di ogni tratta, con la parte di carburante e quella di pedaggi.',
            also: {
              label: 'Come condivido il conto con gli altri?',
              href: '#q-share',
            },
          },
        ],
      },
      {
        id: 'share',
        title: 'Condivisione',
        intro: 'Un link che contiene il viaggio, senza account per chi lo apre.',
        entries: [
          {
            id: 'share',
            question: 'Come condivido il conto con gli altri?',
            answer:
              'Il viaggio diventa un link con la mappa e la divisione. Chi lo apre vede il riepilogo in sola lettura, senza account.',
            also: {
              label: 'Chi riceve il link può modificare il viaggio?',
              href: '#q-readonly',
            },
          },
          {
            id: 'readonly',
            question: 'Chi riceve il link può modificare il viaggio?',
            answer:
              'No: il riepilogo è in sola lettura. Per cambiare tratte o passeggeri serve l’editor, e le modifiche restano nel browser di chi lo usa.',
            also: {
              label: 'Come si apre un viaggio?',
              href: '#q-start',
            },
          },
        ],
      },
      {
        id: 'privacy',
        title: 'Privacy e pagamenti',
        intro:
          'Cosa resta sul dispositivo, cosa viaggia nel link e cosa fa Riparti con i soldi.',
        entries: [
          {
            id: 'data',
            question: 'I miei dati finiscono online?',
            answer:
              'No. Niente cookie, niente tracciamento e nessun viaggio salvato su un server: il riepilogo viaggia dentro il link.',
            also: {
              label: 'Come condivido il conto con gli altri?',
              href: '#q-share',
            },
          },
          {
            id: 'payments',
            question: 'Riparti gestisce i pagamenti?',
            answer:
              'No. Se chi ha pagato ha un handle PayPal.Me, ogni richiesta si apre con l’importo già compilato. Il pagamento avviene su PayPal, fuori da Riparti.',
            also: {
              label: 'I miei dati finiscono online?',
              href: '#q-data',
            },
          },
          {
            id: 'storage',
            question: 'Dove viene salvato il viaggio?',
            answer:
              'Nel browser, e nel link quando lo condividi. Il link è la copia che puoi passare agli altri; Riparti non tiene un archivio dei viaggi.',
            also: {
              label: 'Serve un account per usare Riparti?',
              href: '#q-account',
            },
          },
        ],
      },
    ],
  },
  en: {
    title: 'Frequently asked questions.',
    lead: 'The answers you need before opening the app, grouped by moment of the trip. When one question leads to another, the link sits under the answer.',
    answersLabel: 'Answers',
    sectionsLabel: 'Sections',
    accountLabel: 'Account',
    accountValue: 'None',
    indexLabel: 'Contents',
    indexAria: 'Question index',
    questionsLabel: 'questions',
    alsoLabel: 'See also',
    backToIndex: 'Back to the contents',
    closingTitle: 'The next trip, already split.',
    closingLead: 'Open the app: the Rome–Florence example is already there.',
    closingCta: 'Open Riparti',
    closingNote: 'No account. No cookies.',
    groups: [
      {
        id: 'before',
        title: 'Before the trip',
        intro:
          'How a trip starts, who you invite, and what stays saved when you close the page.',
        entries: [
          {
            id: 'account',
            question: 'Do I need an account to use Riparti?',
            answer:
              'No. Open the app, add the legs and share the link. The trip stays in your browser and is not saved on a server.',
            also: {
              label: 'Does my data go online?',
              href: '#q-data',
            },
          },
          {
            id: 'start',
            question: 'How do I start a trip?',
            answer:
              'Open the app: the Rome–Florence example, with Alice, Bob and Carol and one leg, is already there. Change the passengers and add the legs of your trip.',
            also: {
              label: 'What if a passenger joins or leaves halfway?',
              href: '#q-riders',
            },
          },
          {
            id: 'past',
            question: 'Can I split a trip I have already taken?',
            answer:
              'Yes. Add the legs you drove and tick who was in the car on each one: the bill follows the actual trip, not an average.',
            also: {
              label: 'How is each passenger’s share calculated?',
              href: '#q-math',
            },
          },
        ],
      },
      {
        id: 'trip',
        title: 'The trip',
        intro: 'Legs, passengers aboard, and the road you choose.',
        entries: [
          {
            id: 'round-trip',
            question: 'How does a return trip work?',
            answer:
              'Mark the leg as a return trip: distance and tolls are doubled in the calculation.',
            also: {
              label: 'How is each passenger’s share calculated?',
              href: '#q-math',
            },
          },
          {
            id: 'riders',
            question: 'What if a passenger joins or leaves halfway?',
            answer:
              'Each leg carries its own passengers: tick who was in the car on that leg. Anyone who joins halfway pays only for the legs they ride.',
            also: {
              label: 'Why doesn’t the total change when I change the passengers?',
              href: '#q-total',
            },
          },
          {
            id: 'route',
            question:
              'Can I choose between the fastest route and the toll-free one?',
            answer:
              'Yes. Address search builds the route and the editor compares the fastest with the toll-free alternative when one exists. The bill follows the road you pick.',
            also: {
              label: 'What does the result show?',
              href: '#q-result',
            },
          },
        ],
      },
      {
        id: 'bill',
        title: 'The bill',
        intro: 'How every share is made, down to the cent.',
        entries: [
          {
            id: 'math',
            question: 'How is each passenger’s share calculated?',
            answer:
              'Each leg carries its own distance, consumption, fuel price and tolls. Fuel is priced from the effective distance, doubled on a return trip, and tolls are doubled the same way. The leg total is rounded once, to whole cents, then split equally among the people aboard.',
            also: {
              label: 'What if the split isn’t exact?',
              href: '#q-cents',
            },
          },
          {
            id: 'cents',
            question: 'What if the split isn’t exact?',
            answer:
              'Amounts are whole cents. Leftover cents go to the first passengers, so the shares still add up to the total exactly.',
            also: {
              label: 'How is each passenger’s share calculated?',
              href: '#q-math',
            },
          },
          {
            id: 'total',
            question: 'Why doesn’t the total change when I change the passengers?',
            answer:
              'The total is the cost of the legs: fuel and tolls do not depend on who pays. Changing the passengers changes how the bill is divided, not what the trip cost.',
            also: {
              label: 'What if a passenger joins or leaves halfway?',
              href: '#q-riders',
            },
          },
          {
            id: 'result',
            question: 'What does the result show?',
            answer:
              'The trip total, each passenger’s total, and the per-leg breakdown with the fuel and toll shares.',
            also: {
              label: 'How do I share the bill with the others?',
              href: '#q-share',
            },
          },
        ],
      },
      {
        id: 'share',
        title: 'Sharing',
        intro: 'One link that carries the trip, with no account for whoever opens it.',
        entries: [
          {
            id: 'share',
            question: 'How do I share the bill with the others?',
            answer:
              'The trip becomes a link with the map and the split. Anyone who opens it sees a read-only summary, with no account.',
            also: {
              label: 'Can whoever receives the link change the trip?',
              href: '#q-readonly',
            },
          },
          {
            id: 'readonly',
            question: 'Can whoever receives the link change the trip?',
            answer:
              'No: the summary is read-only. Changing legs or passengers needs the editor, and the changes stay in that person’s browser.',
            also: {
              label: 'How do I start a trip?',
              href: '#q-start',
            },
          },
        ],
      },
      {
        id: 'privacy',
        title: 'Privacy and payments',
        intro:
          'What stays on the device, what travels in the link, and what Riparti does with money.',
        entries: [
          {
            id: 'data',
            question: 'Does my data go online?',
            answer:
              'No. No cookies, no tracking and no trip saved on a server: the summary travels inside the link.',
            also: {
              label: 'How do I share the bill with the others?',
              href: '#q-share',
            },
          },
          {
            id: 'payments',
            question: 'Does Riparti handle payments?',
            answer:
              'No. If the payer has a PayPal.Me handle, each request opens with the amount already filled in. The payment happens on PayPal, outside Riparti.',
            also: {
              label: 'Does my data go online?',
              href: '#q-data',
            },
          },
          {
            id: 'storage',
            question: 'Where is the trip saved?',
            answer:
              'In your browser, and in the link when you share it. The link is the copy you can pass on; Riparti keeps no archive of trips.',
            also: {
              label: 'Do I need an account to use Riparti?',
              href: '#q-account',
            },
          },
        ],
      },
    ],
  },
}
