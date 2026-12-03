export const en = {
  meta: {
    title: "MOODS — Generative sound design",
    description: "A macOS instrument for shaping evolving sound environments from curated audio archives.",
  },
  header: {
    homeLabel: "MOODS home",
    languageLabel: "Select language",
  },
  // Eyebrow and gallery label strings are kept for possible reuse; they are not currently rendered.
  hero: {
    eyebrow: "A generative sound instrument",
    title: "MOODS",
    subtitle: ["Sound without a timeline.", "Environments that never repeat."],
    action: "Early access",
    audience: "Explore another dimension.",
  },
  system: {
    eyebrow: "One evolving field",
    title: "Three roles.",
    description: "Placeholder copy about shaping a living source of curated audio.",
    roles: [
      { name: "Foundation", description: "Placeholder for depth, continuity and the underlying sound bed." },
      { name: "Motion", description: "Placeholder for variation, drift and gradual change." },
      { name: "Detail", description: "Placeholder for small events and emerging textures." },
    ],
  },
  workflow: {
    eyebrow: "From archive to atmosphere",
    title: "Source to space.",
    description: "Placeholder copy about turning selected audio into a changing sonic environment.",
    steps: [
      { name: "Curate", description: "Placeholder for gathering and organizing source material." },
      { name: "Shape", description: "Placeholder for guiding density, variation and movement." },
      { name: "Generate", description: "Placeholder for letting layered sound unfold over time." },
    ],
  },
  interface: {
    eyebrow: "Inside the instrument",
    title: "A place to explore.",
    gallery: [
      { label: "Engine", alt: "MOODS sound generation engine interface" },
      { label: "Library", alt: "MOODS audio library browser" },
      { label: "Analysis", alt: "MOODS Analyzer Lab interface" },
      { label: "Editing", alt: "MOODS audio file editor and waveform" },
    ],
  },
  uses: {
    eyebrow: "Where it can go",
    title: "Made for.",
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
    original: "",
    translation: "It surrounds not only our sense of hearing, but also touch and sight, drawing us into a cosmic dimension where time is suspended.",
    attribution: "Yves Lebreton",
  },
  earlyAccess: {
    eyebrow: "A first invitation",
    title: "Early access.",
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
