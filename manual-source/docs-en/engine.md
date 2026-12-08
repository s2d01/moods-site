# Engine: Discovery and Trajectory

![The MOODS Engine during playback, showing waveforms and layer controls](immagini/engine.jpg)

*Illustrative frame from the MOODS video. Control placement may differ between builds.*

## Choose a source and a mode

| If you want to… | Use… |
| --- | --- |
| Explore combinations without going outside the sounds in your project | **Discovery** with that project selected as **Source**. |
| Build a longer sonic journey | **Trajectory**. The selected project guides the Engine, but it can draw on other eligible Archive sounds. |

**Full Library** is a separate Source choice. To compare the modes, keep the same project, Library and output device. Compare what you hear, not whether the same files play.

## What the Engine controls do

**Density** changes how full the scene feels, **Random** changes selection variability, **Dark** changes tonal colour, and **Rate** changes how quickly the scene evolves.

**Drift** controls how those four values change automatically over time:

- **Off**: stops automatic changes. You can still adjust all four controls by hand.
- **Slow**: changes all four values gradually.
- **Medium**: changes all four values faster.
- **Hybrid**: changes **Density** and **Dark** more slowly than **Random** and **Rate**.

In beta 0.1.3, Drift works in **Trajectory**. In **Discovery**, progressive scene building bypasses this automatic variation even though the control is visible.

**Lock** keeps the current trio playing without replacing its sounds. Use it when you find a combination you want to keep: turn on **Lock**, click **Save Patch** (the tray icon with the downward arrow next to **Record**), name the trio, and click **Save**. Find it again in [Patches](patch-e-registrazione.md#how-do-i-save-a-combination-to-recall-in-moods). Turn off **Lock** to let the sounds change again.

**Stop** halts the Engine and resets the timer. **Pause** pauses playback and the timer.

## Under the hood

### Harmonic Grace

**Harmonic Grace** helps MOODS choose sounds that work well together in both **Discovery** and **Trajectory**. When the key of a sound is known, the engine compares it with the scene’s tonal centre. Discovery can set aside or give less weight to sounds that are a poor fit. In Trajectory, tonal fit is weighed alongside the scene’s timbre and movement.

It doesn’t retune your files or require everything to be in the same key. An unpitched rustle, for instance, can sit beside a pitched drone.

### The audio engine (DSP)

Musical selection decides **what plays and when it changes**. The audio engine, built on macOS **AVAudioEngine**, handles **how it plays**. When a sound changes, the outgoing and incoming sounds overlap briefly: one fades out as the other fades in. A texture can give way to the next one while the drone underneath keeps playing.

Each layer’s level and stereo position are handled separately before the final mix. A crossfade between two sounds is different from one at the join of a single loop: you can set the latter in the **File Editor** without rewriting the original audio file. Use **Record** to [save the stereo mix as WAV or CAF](patch-e-registrazione.md) and bring it into your DAW.

## Do I need local AI?

No. **Archive**, **Discovery** and **Trajectory** work without Ollama. The **semantic prompt** is optional: describe the scene you want to hear, for example “a dark foundation with slow movement,” and the model interprets your request to guide sound selection and Engine settings. MOODS uses your Library; it doesn’t generate new audio.

The verified baseline for the prompt is **Gemma 3 with 4 billion parameters** (`gemma3:4b` in Ollama). In the **Engine**, click **Local AI** next to **Send** to choose from the models already installed in Ollama. If you’ve just added one, click **Check Again** to refresh the list. Other models are selectable, but their responses may vary.
