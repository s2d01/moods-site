# Engine: Discovery e Trajectory

![Engine di MOODS in riproduzione, con forme d’onda e controlli dei layer](immagini/engine.jpg)

*Fotogramma dimostrativo dal video di MOODS. La disposizione dei comandi può variare con la build.*

## Scegli la sorgente e la modalità

| Vuoi… | Usa… |
| --- | --- |
| Esplorare le combinazioni di un progetto senza uscire dai suoni che vi hai messo | **Discovery** con quel progetto in **Source**. |
| Costruire un percorso sonoro più lungo | **Trajectory**. Il progetto scelto orienta la selezione, ma possono entrare altri suoni idonei dell’Archive. |

**Full Library** è una sorgente distinta. Per confrontare i due modi, mantieni lo stesso progetto, la stessa libreria e la stessa uscita audio: confronta quello che senti, non la coincidenza dei file scelti.

## Cosa fanno i comandi dell’Engine

**Density** cambia la densità della scena, **Random** la variabilità, **Dark** il colore sonoro e **Rate** il ritmo dei cambiamenti.

**Drift** controlla come variano automaticamente nel tempo quei quattro valori:

- **Off**: ferma la variazione automatica. I quattro comandi restano utilizzabili a mano.
- **Slow**: fa variare lentamente tutti e quattro i valori.
- **Medium**: li fa variare più rapidamente.
- **Hybrid**: fa variare **Density** e **Dark** più lentamente di **Random** e **Rate**.

Nella beta 0.1.3, Drift è disponibile in **Trajectory**. In **Discovery** la costruzione progressiva della scena salta questa variazione automatica, anche se il selettore è visibile.

**Lock** lascia suonare la triade corrente senza sostituirne i suoni. È utile quando trovi una combinazione che vuoi conservare: attiva **Lock**, premi **Save Patch** (l’icona del vassoio con la freccia verso il basso, accanto a **Record**), dai un nome alla triade e premi **Save**. La ritrovi in [Patches](patch-e-registrazione.md#come-salvo-una-combinazione-per-ritrovarla-in-moods). Premi di nuovo **Lock** per riprendere i cambi.

Premi **Stop** per fermare l’Engine e azzerare il timer. **Pause** mette in pausa sia l’ascolto sia il timer.

## Sotto il cofano

### Harmonic Grace

**Harmonic Grace** aiuta MOODS a scegliere suoni che stanno bene insieme, sia in **Discovery** sia in **Trajectory**. Quando la tonalità dei suoni è nota, il motore la confronta con il centro tonale della scena. In Discovery può scartare o dare meno priorità ai suoni poco compatibili; in Trajectory la compatibilità conta insieme al timbro e al movimento della scena.

Non cambia l’intonazione dei file e non impone che tutto abbia la stessa tonalità. Un fruscio senza una nota riconoscibile, per esempio, può trovare spazio accanto a un drone intonato.

### Il motore audio (DSP)

La selezione musicale decide **cosa suona e quando cambia**. Il motore audio, basato su **AVAudioEngine** di macOS, decide **come riprodurlo**. Quando cambia un suono, il motore fa sovrapporre per un tratto quello in uscita e quello in ingresso: uno sfuma mentre l’altro entra. Così, per esempio, una texture può lasciare il posto alla successiva mentre il drone di base continua a suonare.

Ogni layer ha livelli di volume e posizione nello stereo gestiti separatamente prima del mix finale. Sono due cose diverse la dissolvenza tra due suoni e quella alla giunzione di un singolo loop: quest’ultima si può impostare nel **File Editor**, senza riscrivere il file originale. Con **Record** puoi [salvare il mix stereo in WAV o CAF](patch-e-registrazione.md) e portarlo nella tua DAW.

## Serve l’AI locale?

No. **Archive**, **Discovery** e **Trajectory** si usano senza Ollama. Il **prompt semantico** è facoltativo: descrivi la scena che vuoi sentire, per esempio «una base scura e un movimento lento», e il modello interpreta la richiesta per orientare la scelta dei suoni e le impostazioni dell’Engine. MOODS usa la tua libreria, non genera nuovo audio.

Il modello di riferimento verificato per il prompt è **Gemma 3 da 4 miliardi di parametri** (`gemma3:4b` in Ollama). Nell’**Engine**, premi **Local AI**, accanto a **Send**, per scegliere tra i modelli già installati in Ollama. Se ne hai appena aggiunto uno, premi **Check Again** per aggiornare l’elenco. Gli altri modelli sono selezionabili, ma possono rispondere diversamente.
