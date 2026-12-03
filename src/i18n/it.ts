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
  // Eyebrow and gallery label strings are kept for possible reuse; they are not currently rendered.
  hero: {
    eyebrow: "Uno strumento sonoro generativo",
    title: "MOODS",
    subtitle: ["Suono senza timeline.", "Ambienti che non si ripetono."],
    action: "Early access",
    audience: "Esplora un'altra dimensione.",
  },
  system: {
    eyebrow: "Un campo in evoluzione",
    title: "Tre ruoli.",
    description: "Testo segnaposto per descrivere una sorgente viva di audio selezionato.",
    roles: [
      { name: "Foundation", description: "Testo segnaposto per profondità, continuità e base sonora." },
      { name: "Motion", description: "Testo segnaposto per variazione, deriva e cambiamento graduale." },
      { name: "Detail", description: "Testo segnaposto per piccoli eventi e trame che emergono." },
    ],
  },
  workflow: {
    eyebrow: "Dal suono all’ambiente",
    title: "Materiale vivo.",
    description: "Testo segnaposto per trasformare audio selezionato in un ambiente sonoro mutevole.",
    steps: [
      { name: "Curate", description: "Testo segnaposto per raccogliere e organizzare il materiale audio." },
      { name: "Shape", description: "Testo segnaposto per guidare densità, variazione e movimento." },
      { name: "Generate", description: "Testo segnaposto per lasciare evolvere i livelli sonori nel tempo." },
    ],
  },
  interface: {
    eyebrow: "Dentro lo strumento",
    title: "Un luogo da esplorare.",
    gallery: [
      { label: "Motore", alt: "Interfaccia del motore di generazione sonora MOODS" },
      { label: "Libreria", alt: "Esplorazione della libreria audio di MOODS" },
      { label: "Analisi", alt: "Interfaccia di MOODS Analyzer Lab" },
      { label: "Modifica", alt: "Editor audio MOODS con forma d’onda" },
    ],
  },
  uses: {
    eyebrow: "Dove può andare",
    title: "Pensato per.",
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
    eyebrow: "Un primo invito",
    title: "Early access.",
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
