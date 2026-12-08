# Troubleshooting and diagnostics

## I can't hear anything, or a layer is missing

1. Check **Output Device** in the Engine.
2. In **Archive**, audition a file from each of the project's **L0**, **L1** and **L2** folders. Note any empty folder or file that doesn't play.
3. Confirm that the project is selected as **Source**. Listen in **Discovery** for about **90 seconds**: layers enter in sequence. That's a suggested listening window, not a guaranteed entry time.
4. Press **Stop** and compare with **Trajectory**, keeping the same project and output. For a clean comparison, leave the controls unchanged and do not enter an AI prompt.

## How do I export audio diagnostics?

After trying both modes in the **same session**, press **Stop** and choose **MOODS → Export audio diagnostics…**. Export once before quitting, and review the `moods-audio-diagnostic.log` file before sharing it.

If you’re testing the beta, **reply to the email that delivered it**. If you don’t have that email, write to [moods@s2d01.org](mailto:moods@s2d01.org). Use the paperclip to attach `moods-audio-diagnostic.log` as a file rather than pasting it into the message.

With the log, include the **MOODS version, Mac model, macOS version, output device, selected Source and what you heard**. If a layer is missing, say which one and how long you listened before checking.
