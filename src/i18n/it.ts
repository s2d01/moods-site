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
    subtitle: ["Suono senza timeline.", "I tuoi suoni, in evoluzione."],
    action: "Early Access",
    audience: "Crea ambienti sonori in evoluzione con i tuoi file audio.",
  },
  system: {
    eyebrow: "Un campo in evoluzione",
    title: "Tre ruoli.",
    description: "MOODS combina i suoni della tua libreria in tre strati. Ognuno ha un compito nella scena.",
    roles: [
      { name: "L0 · Base", description: "Un drone o un pad dà continuità, mentre il resto cambia." },
      { name: "L1 · Movimento", description: "Una trama granulare o una pulsazione lenta mette in moto la scena." },
      { name: "L2 · Dettaglio", description: "Un fruscio o un suono lontano emerge dal mix e poi lascia spazio." },
    ],
  },
  workflow: {
    eyebrow: "Dal suono all’ambiente",
    title: "Materiale vivo.",
    description: "Parti dalla tua libreria. Decidi come vuoi che suoni la scena, poi lasciala evolvere.",
    steps: [
      { name: "Scegli", description: "Ascolta i tuoi file in Archive e raccogli in Projects quelli con cui vuoi lavorare." },
      { name: "Modella", description: "Regola densità, variazione, colore e ritmo dei cambiamenti per dare alla scena il carattere che cerchi." },
      { name: "Lascia evolvere", description: "Premi Play. MOODS combina e alterna i suoni, con dissolvenze che accompagnano i passaggi tra un file e l’altro." },
    ],
  },
  interface: {
    eyebrow: "Dentro lo strumento",
    title: "Esplora un’altra dimensione.",
    gallery: [
      { label: "Motore", alt: "Interfaccia del motore di generazione sonora MOODS" },
      { label: "Libreria", alt: "Esplorazione della libreria audio di MOODS" },
      { label: "Analyzer Lab", alt: "Interfaccia di MOODS Analyzer Lab" },
      { label: "File Editor", alt: "Editor audio MOODS con forma d’onda" },
      { label: "Progetti", alt: "Vista Progetti di MOODS con la selezione dei suoni per layer" },
      { label: "Ruoli e tag", alt: "Finestra Edit Curation di MOODS per modificare ruolo e tag di un suono" },
    ],
  },
  uses: {
    eyebrow: "Dove può andare",
    title: "Dove prende forma.",
    description: "In studio, in mostra o in uno spazio condiviso: il carattere del suono dipende dal materiale che scegli.",
    items: [
      { name: "Sound design e composizione", description: "Combina i tuoi suoni, prova accostamenti inattesi e registra quelli che vuoi portare in un brano, in un video o in una performance." },
      { name: "Arte visiva e installazioni", description: "Affianca a una proiezione, a una mostra o a un’opera visiva un paesaggio sonoro che continua a cambiare mentre il pubblico entra, si ferma e riparte." },
      { name: "Ascolto profondo", description: "Crea sessioni da ascoltare con calma, in cuffia o in uno spazio dedicato, anche per lo yoga, la meditazione o il rilassamento." },
      { name: "Streaming e spazi pubblici", description: "Dai continuità al suono di una diretta, di una spa o di un’installazione in piazza, senza mandare in loop la stessa traccia." },
    ],
  },
  quote: {
    eyebrow: "Una nota sulla percezione",
    original: "“Avvolge non solo il nostro senso dell’udito, ma anche il tatto e la vista, facendoci sprofondare in una dimensione cosmica dove il tempo resta sospeso.”",
    translation: "",
    attribution: "Yves Lebreton",
  },
  listen: {
    title: "Ascolta MOODS",
    description: "Una sessione generata con MOODS. Pad scuri e texture sospese che cambiano poco alla volta.",
    detail: "Sessione completa · 7 h 43 min",
    action: "Ascolta su YouTube",
  },
  earlyAccess: {
    title: "Early Access",
    description: "Iscriviti per sapere quando apre la prossima beta di MOODS.",
    nameLabel: "Nome",
    namePlaceholder: "Il tuo nome",
    emailLabel: "Email",
    emailPlaceholder: "Il tuo indirizzo email",
    interestLabel: "Mi interessa come",
    interestPlaceholder: "Seleziona un’opzione",
    interestOptions: [
      "Musicista / Producer",
      "Sound designer",
      "Artista di installazioni",
      "Artista visivo",
      "Videomaker / Creatore di video",
      "Benessere / Yoga / Ascolto profondo",
      "Galleria / Museo / Spazio culturale",
      "Ospitalità / Spazio pubblico",
      "Sviluppatore",
      "Ascoltatore / Altro",
    ],
    submitLabel: "Iscriviti all’Early Access",
    submitNote: "Ti avvisiamo via email quando apre la prossima beta. Niente spam.",
    purchaseNote: "Acquisto una tantum previsto. Nessun abbonamento mensile o annuale.",
    previewNote: "Solo anteprima. Le iscrizioni non sono attive.",
  },
  footer: {
    brand: "MOODS by S2D01",
  },
} satisfies PageCopy;
