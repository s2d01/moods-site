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
    subtitle: ["Sound without a timeline.", "Your sounds, evolving."],
    action: "Early Access",
    audience: "Create evolving soundscapes from your own audio files.",
  },
  system: {
    eyebrow: "One evolving field",
    title: "Three roles.",
    description: "MOODS combines sounds from your library in three layers. Each plays a different role in the scene.",
    roles: [
      { name: "L0 · Foundation", description: "A drone or pad holds the scene together as the other layers change." },
      { name: "L1 · Motion", description: "A granular texture or a slow pulse sets the scene in motion." },
      { name: "L2 · Detail", description: "A rustle or distant sound emerges from the mix, then gives way." },
    ],
  },
  workflow: {
    eyebrow: "From archive to atmosphere",
    title: "Source to space.",
    description: "Start with your library. Decide how you want the scene to sound, then let it evolve.",
    steps: [
      { name: "Choose", description: "Audition your files in Archive and gather the ones you want to work with in Projects." },
      { name: "Shape", description: "Adjust density, variation, tone and the pace of changes to give the scene the character you want." },
      { name: "Let it evolve", description: "Press Play. MOODS combines and alternates your sounds, crossfading from one file to the next." },
    ],
  },
  interface: {
    eyebrow: "Inside the instrument",
    title: "Explore another dimension.",
    gallery: [
      { label: "Engine", alt: "MOODS sound generation engine interface" },
      { label: "Library", alt: "MOODS audio library browser" },
      { label: "Analyzer Lab", alt: "MOODS Analyzer Lab interface" },
      { label: "File Editor", alt: "MOODS audio file editor and waveform" },
      { label: "Projects", alt: "MOODS Projects view showing sounds organised by layer" },
      { label: "Edit Tags", alt: "MOODS Edit Curation window for editing a sound’s role and tags" },
    ],
  },
  uses: {
    eyebrow: "Where it can go",
    title: "Where sound takes shape.",
    description: "In the studio, in a gallery or in a shared space, the sounds you choose give each scene its character.",
    items: [
      { name: "Sound design and composition", description: "Combine your sounds, try unexpected pairings and record what you want to use in a piece of music, a video or a performance." },
      { name: "Visual art and installations", description: "Give a projection, an exhibition or a visual artwork an evolving soundscape that keeps changing as visitors come, linger and move on." },
      { name: "Deep listening", description: "Create unhurried listening sessions for headphones or a dedicated space, including for yoga, meditation or relaxation." },
      { name: "Streaming and public spaces", description: "Keep sound going through a live stream, in a spa or at an installation in a public square without looping the same track." },
    ],
  },
  quote: {
    eyebrow: "A note on perception",
    original: "",
    translation: "It surrounds not only our sense of hearing, but also touch and sight, drawing us into a cosmic dimension where time is suspended.",
    attribution: "Yves Lebreton",
  },
  listen: {
    title: "Listen to MOODS",
    description: "A session generated with MOODS. Dark pads and floating textures that shift gradually.",
    detail: "Full session · 7 hr 43 min",
    action: "Listen on YouTube",
  },
  earlyAccess: {
    title: "Early Access",
    description: "Sign up to hear when the next MOODS beta opens.",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "Your email address",
    interestLabel: "I am interested as",
    interestPlaceholder: "Select one",
    interestOptions: [
      "Musician / Producer",
      "Sound Designer",
      "Installation Artist",
      "Visual Artist",
      "Filmmaker / Video Creator",
      "Wellness / Yoga / Deep Listening",
      "Gallery / Museum / Cultural Space",
      "Hospitality / Public Space",
      "Developer",
      "Listener / Other",
    ],
    submitLabel: "Join the Early Access List",
    submitNote: "We’ll email you when the next beta opens. No spam.",
    purchaseNote: "One-time purchase planned. No monthly or yearly subscription.",
    previewNote: "Preview only. Sign-ups are off.",
  },
  footer: {
    brand: "MOODS by S2D01",
  },
} as const;

export type PageCopy = typeof en;
