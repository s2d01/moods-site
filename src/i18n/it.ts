import type { PageCopy } from "./en";

export const it = {
  meta: {
    title: "MOODS — Sound design generativo",
    description: "Uno strumento macOS per creare ambienti sonori in evoluzione a partire da archivi audio curati.",
  },
  header: {
    homeLabel: "Home MOODS",
    languageLabel: "Seleziona la lingua",
  },
  hero: {
    eyebrow: "Uno strumento di sound design generativo",
    title: "Suono senza una timeline fissa.",
    description: "Uno strumento flessibile per ambienti sonori in evoluzione e senza ripetizioni.",
    action: "Early access",
    audience: "Per sound designer e artisti",
  },
  system: {
    eyebrow: "01 / Il sistema",
    title: "Tre ruoli. Un unico campo in evoluzione.",
    description: "Testo segnaposto per descrivere una sorgente viva di audio selezionato.",
    roles: [
      { name: "Foundation", description: "Testo segnaposto per profondità, continuità e base sonora." },
      { name: "Motion", description: "Testo segnaposto per variazione, deriva e cambiamento graduale." },
      { name: "Detail", description: "Testo segnaposto per piccoli eventi e trame che emergono." },
    ],
  },
  workflow: {
    eyebrow: "02 / Dall’archivio all’atmosfera",
    title: "Dall’archivio all’atmosfera.",
    description: "Testo segnaposto per trasformare audio selezionato in un ambiente sonoro mutevole.",
    steps: [
      { name: "Curate", description: "Testo segnaposto per raccogliere e organizzare il materiale audio." },
      { name: "Shape", description: "Testo segnaposto per guidare densità, variazione e movimento." },
      { name: "Generate", description: "Testo segnaposto per lasciare evolvere i livelli sonori nel tempo." },
    ],
  },
  interface: {
    eyebrow: "03 / Dentro lo strumento",
    title: "Dentro lo strumento.",
    description: "Qui verranno aggiunte le immagini dell’interfaccia.",
  },
  uses: {
    eyebrow: "04 / Dove può andare",
    title: "Dove può andare.",
    description: "Testo segnaposto sui diversi contesti in cui può essere usato MOODS.",
    items: [
      { name: "Sound design e composizione", description: "Testo segnaposto per creare trame e materiale compositivo." },
      { name: "Installazioni e arte visiva", description: "Testo segnaposto per ambienti sonori in mostre e performance." },
      { name: "Ascolto profondo", description: "Testo segnaposto per concentrazione, presenza e ascolto attento." },
      { name: "Stream e spazi pubblici", description: "Testo segnaposto per mantenere il suono nel tempo." },
    ],
  },
  quote: {
    eyebrow: "Una nota sulla percezione",
    original: "“Avvolge non solo il nostro senso dell’udito, ma anche il tatto e la vista, facendoci sprofondare in una dimensione cosmica dove il tempo resta sospeso.”",
    translation: "",
    attribution: "Yves Lebreton",
  },
  earlyAccess: {
    eyebrow: "05 / Early access",
    title: "Partecipa alla prossima fase.",
    description: "Lascia i tuoi dati per ricevere notizie sulle prossime beta e sugli aggiornamenti principali di MOODS.",
    nameLabel: "Nome",
    namePlaceholder: "Il tuo nome",
    emailLabel: "Email",
    emailPlaceholder: "Il tuo indirizzo email",
    interestLabel: "Mi interessa come",
    interestPlaceholder: "Seleziona un’opzione",
    interestOptions: ["Sound designer", "Artista", "Compositore", "Altro"],
    submitLabel: "Richiedi l’accesso",
    submitNote: "L’invio sarà attivato quando sarà configurata la destinazione.",
  },
  footer: {
    brand: "MOODS by S2D01",
  },
} satisfies PageCopy;
