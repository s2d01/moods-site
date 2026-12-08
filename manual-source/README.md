# Manuale MOODS 0.1.3 · sorgenti MkDocs

- `docs/` contiene i capitoli Markdown in italiano e `docs-en/` quelli in inglese. Mantieni gli stessi nomi di file nelle due lingue: il selettore apre il capitolo equivalente.
- `mkdocs.yml` e `mkdocs.en.yml` configurano le due edizioni. Installa le dipendenze in `requirements.txt` e lancia `./build-manuale.sh` su macOS. Il sito bilingue completo viene creato in `site/`.
- Per leggere il sito compilato senza terminale, apri `site/index.html`. La ricerca è separata per lingua.
- Dal progetto Astro, `npm run build:manual` rigenera le due edizioni e le copia in `public/manual/`. Le pagine pubbliche restano in `/manual/index.html` e `/manual/en/index.html`. Rigenerare in locale non pubblica il sito.
- Fonti della bozza: MOODS_BETA_0_1_3_QUICK_START.md e README_BETA_0_1_3_TESTERS.md, Git 12dd602f3ec0, già consegnate con la beta. Non contiene indirizzi privati o link di distribuzione.
- Primo ascolto · Triade e FX: confrontati Quick Start 0.1.3, `MOODS_DISCOVERY_RUNTIME.md` (§ Layer Roles), `MOODS_WORKFLOW.md` (Project Tree / Source Selected) e il codice del candidato `de01e3f`. Nel percorso del prompt AI per scene di soli FX, i candidati della cartella FX del progetto alimentano L2 (ShufflerView+AI.swift). Questo non documenta una quarta traccia né una rotazione automatica in Discovery.
- Immagini: fotogramma Engine tratto da moods-ui-video.mp4. Prima della pubblicazione confermare il materiale visivo della build e aggiungere due immagini utili: Archive con Projects e layer visibili; Patch e Record con i controlli ben leggibili.
- Per il collaudo COS provare anche domande non copiate dai titoli (“Come salvo quello che sto sentendo per montarlo in Ableton?”, “Come recupero le sorgenti del giro che ho salvato?”). Controllare se il passaggio cita il comando, non solo il paragrafo introduttivo. Non dare per scontato che l'import risolva il retrieval.
