# Problemi e diagnostica

## Non sento niente o manca un layer

1. Controlla **Output Device** nell’Engine.
2. Ascolta in **Archive** un file per ciascuna cartella **L0**, **L1** e **L2** del progetto. Annota se una cartella è vuota o un file non si sente.
3. Verifica che il progetto sia selezionato come **Source**. In **Discovery** ascolta circa **90 secondi**: i layer entrano in successione. È un tempo di prova, non una scadenza garantita di ingresso.
4. Premi **Stop** e confronta con **Trajectory**, mantenendo il progetto e l’uscita audio. Per un confronto pulito, non cambiare i controlli e non usare il prompt AI.

## Come esporto la diagnostica audio?

Dopo aver provato entrambi i modi nella **stessa sessione**, premi **Stop** e scegli **MOODS → Export audio diagnostics…**. Esporta una sola volta, prima di chiudere l’app, e controlla il file `moods-audio-diagnostic.log` prima di condividerlo.

Se stai provando la beta, **rispondi all’email con cui l’hai ricevuta**. Se non hai quell’email, scrivi a [moods@s2d01.org](mailto:moods@s2d01.org). Usa la graffetta per allegare `moods-audio-diagnostic.log` come file, invece di incollarlo nel messaggio.

Per accompagnare il log bastano: **versione di MOODS, modello di Mac, versione di macOS, uscita audio, sorgente e cosa hai sentito**. Se manca un layer, scrivi quale e dopo quanto tempo hai fatto il controllo.
