export const en = {
  meta: {
    title: "MOODS — Generative sound design",
    description: "A macOS instrument for shaping evolving sound environments from curated audio archives.",
  },
  header: {
    homeLabel: "MOODS home",
    languageLabel: "Select language",
  },
  hero: {
    eyebrow: "A generative sound design instrument",
    title: "Sound without a fixed timeline.",
    description: "A flexible instrument for evolving, non-repeating sound environments.",
    action: "Early access",
    audience: "For sound designers & artists",
  },
  system: {
    eyebrow: "01 / The system",
    title: "Three roles. One evolving field.",
    description: "Placeholder copy about shaping a living source of curated audio.",
    roles: [
      { name: "Foundation", description: "Placeholder for depth, continuity and the underlying sound bed." },
      { name: "Motion", description: "Placeholder for variation, drift and gradual change." },
      { name: "Detail", description: "Placeholder for small events and emerging textures." },
    ],
  },
  workflow: {
    eyebrow: "02 / From archive to atmosphere",
    title: "From archive to atmosphere.",
    description: "Placeholder copy about turning selected audio into a changing sonic environment.",
    steps: [
      { name: "Curate", description: "Placeholder for gathering and organizing source material." },
      { name: "Shape", description: "Placeholder for guiding density, variation and movement." },
      { name: "Generate", description: "Placeholder for letting layered sound unfold over time." },
    ],
  },
  interface: {
    eyebrow: "03 / Inside the instrument",
    title: "Inside the instrument.",
    description: "Interface images will be added here.",
  },
  uses: {
    eyebrow: "04 / Where it can go",
    title: "Where it can go.",
    description: "Placeholder copy about the different contexts MOODS can serve.",
    items: [
      { name: "Sound design & composition", description: "Placeholder for making textures and compositional material." },
      { name: "Installations & visual art", description: "Placeholder for evolving sound in exhibitions and performances." },
      { name: "Deep listening", description: "Placeholder for focus, presence and attentive listening." },
      { name: "Streams & public spaces", description: "Placeholder for maintaining sound over longer durations." },
    ],
  },
  quote: {
    eyebrow: "A note on perception",
    original: "“Avvolge non solo il nostro senso dell’udito, ma anche il tatto e la vista, facendoci sprofondare in una dimensione cosmica dove il tempo resta sospeso.”",
    translation: "“It surrounds not only our sense of hearing, but also touch and sight, drawing us into a cosmic dimension where time is suspended.”",
    attribution: "Yves Lebreton",
  },
  earlyAccess: {
    eyebrow: "05 / Early access",
    title: "Be there when the next wave opens.",
    description: "Leave your details to hear about upcoming beta access and major MOODS updates.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "Your email address",
    interestLabel: "I am interested as",
    interestPlaceholder: "Select one",
    interestOptions: ["Sound designer", "Artist", "Composer", "Other"],
    submitLabel: "Join early access",
    submitNote: "Submission will be enabled when the destination is configured.",
  },
  footer: {
    brand: "MOODS by S2D01",
  },
} as const;

export type PageCopy = typeof en;
