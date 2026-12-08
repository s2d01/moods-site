# Il tuo primo ascolto

## La triade: base, movimento, dettaglio

In MOODS una **triade** è una combinazione di tre strati sonori, non un accordo di tre note. **L0**, **L1** e **L2** indicano il compito di un suono nella scena, non quanto deve essere forte o acuto. La base dà continuità, il movimento fa evolvere la scena e il dettaglio la rende riconoscibile senza occupare tutto lo spazio.

- **L0 · Base.** Scegli un suono stabile su cui costruire, ad esempio un drone morbido o un pad lento. Deve reggere anche da solo.
- **L1 · Movimento.** Scegli una texture che cambia o pulsa con discrezione. Deve dare vita a L0, non coprirlo.
- **L2 · Dettaglio.** Scegli un suono leggero, ad esempio un fruscio fine o una breve coda metallica. Aggiunge un particolare, senza diventare il protagonista.

### Prova a farli suonare insieme

**Tre strati non significano tre file.** Importa la tua libreria, poi scegli più suoni per ciascun ruolo: per esempio droni e pad in L0, trame granulari lente in L1 e fruscii sottili in L2. Così Discovery può variare le combinazioni senza perdere il carattere della scena. Con poco materiale, è più facile sentire ripetizioni. Per capire come MOODS valuta la compatibilità tonale dei suoni, vedi [Harmonic Grace](engine.md#harmonic-grace). Quando tutti e tre sono entrati, usa **Mute** per togliere e rimettere L1 o L2: se senti che manca il movimento o il dettaglio, ma la base resta chiara, i ruoli funzionano. Se uno strato copre gli altri, prova prima un file meno invadente.

### A cosa serve FX?

Quando nel **prompt AI** chiedi di includere anche un ambiente sonoro, per esempio «pioggia e tuoni», MOODS può scegliere le registrazioni corrispondenti dalla cartella **FX** del progetto e riprodurle su **L2**. Metti quindi in FX i *field recordings* che vuoi rendere disponibili al prompt. **FX non è un quarto strato** e non è una cartella da cui Discovery pesca a intervalli regolari.

**Esempio di scena mista:** metti un drone in **L0**, una texture granulare in **L1** e registrazioni di tuoni o pioggia in **L2**. Assegna quei file direttamente alla cartella **L2** del progetto: non devi chiedere una scena di sola pioggia, né passare da **FX**. Se vuoi che L2 alterni pioggia e tuoni, puoi dargli entrambe le registrazioni; se vuoi sentirli sovrapposti nello stesso strato, usa un file che li contenga entrambi.

Per il primo ascolto puoi lasciare vuota la cartella **FX**.

## 1. Apri MOODS

La beta 0.1.3 richiede **macOS 14 o successivo** e supporta Mac Intel e Apple Silicon. Estrai lo ZIP. In Finder seleziona `MOODS.app` e premi **⌘I** per verificare la versione. Chiudi eventuali altre copie di MOODS prima di aprirla. Se macOS blocca il primo avvio, annota il messaggio senza aggirare l’avviso.

## 2. Importa la tua libreria e prepara un progetto

1. Apri **Archive**. In **Library**, usa **+** per importare la cartella della tua libreria audio o aggiungere i tuoi file. Aspetta che compaiano nell’elenco.
2. Ascolta parte del materiale e scegli diversi suoni per ciascun ruolo. Non devi assegnare tutto quello che importi.
3. In **Projects**, crea un progetto con **+**. Prepara le cartelle **L0**, **L1** e **L2**; se mancano, aggiungile dal progetto. Dal menu contestuale dell’Archive assegna i file scelti alle rispettive cartelle. **FX** è facoltativa.

## 3. Fai partire una scena

Passa a **Engine**, controlla **Output Device** (cuffie, diffusori o scheda audio) e scegli il progetto in **Source**. Avvia **Discovery** con **Play**.

Non aspettarti tutti i suoni insieme: di norma entra prima **L0**, poi **L1**, poi **L2**. Per questa prima prova, ascolta circa **90 secondi**. Se manca un layer, [parti da questi controlli](diagnostica.md).

[Capisci la differenza tra Discovery e Trajectory](engine.md).
