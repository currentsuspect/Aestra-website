---
version: Unreleased
date: Dec 2026 – present
status: active
order: 0
---
Everything since v0.8.3-alpha, on its way to the public beta on 25 December 2026: one selection across the whole app, a clip editor that slices and rearranges audio without touching the file, sessions you cannot lose, Aestra's own file and project browser, and a long list of fixes. About 80 merges since v0.8.3-alpha.

- **shot**: /changelog/unreleased/clip-editor.png | The clip editor: slices you can repeat, reverse or remove, without ever changing the file.
- **shot**: /changelog/unreleased/versions.png | Versions: save a version, then try an alt from it without losing the main mix.
- **shot**: /changelog/unreleased/recovery.png | If Aestra closes unexpectedly, your work is still there: recover the newest autosave.
- **new**: The public beta — free, on Windows and Linux, like the rest of Aestra.
- **new**: An installer for Windows that needs no admin rights, and a single AppImage for Linux.
- **new**: One selection across the whole app: what you pick in the Arsenal, the timeline, the mixer or the browser is the same thing everywhere, and it looks the same everywhere.
- **new**: The clip editor, rebuilt: slice audio by hand, by grid or by drum hits, then repeat, reverse, move or remove each piece. Nothing touches the file, every step can be undone, and pieces show on the timeline.
- **new**: Send a sliced clip to the Arsenal as pads, or bounce it to a new clip, straight from the editor.
- **new**: Sessions you cannot lose: autosave every 30 seconds by default, saves checked before they replace your project, and unfinished takes recovered after a crash.
- **new**: Versions, the close prompt and crash recovery are one place now: see every version, try an alt, and recover your newest work after a crash.
- **new**: Aestra's own project browser and file picker: open, import and audition files without the system dialog.
- **new**: Browse a folder in the Arsenal and the whole kit loads into a sampler.
- **new**: Muse suggests the next bar in the piano roll: preview an idea, and keep it with Tab.
- **new**: Automation editing: right-click menus, Delete, box select and group drag.
- **new**: The first step of the new mixer: quieter strips that are easier to read.
- **new**: Denoise and Bounce in Place run in the background; the button you pressed shows the progress.
- **new**: Plugins you have not used before ask once before they load.
- **new**: On Linux, plugin windows open inside Aestra under Wayland as well as X11.
- **new**: Panels open and close with motion, popups always draw above the panels, and every menu works the same way.
- **new**: Projects load faster and show the Aestra mark while they open; new projects start on 16 bars.
- **fix**: Undo can no longer leave a ghost pattern that made Save crash.
- **fix**: Undoing a new track keeps redo, and a fresh project opens without unsaved changes.
- **fix**: Muting, soloing, renaming and duplicating are all undoable now.
- **fix**: Edits made while playing are heard once, with no replayed hits, and notes carry on after a live pattern edit.
- **fix**: Going to the Arsenal no longer stops a song that is playing, and the Arsenal keeps playing when its window is hidden.
- **fix**: A slow sandboxed plugin on Windows answers on time instead of dropping out.
- **fix**: Fixed four memory errors in track rows and menus that could crash the app.
- **fix**: Ctrl+S always saves, a second click closes a menu, and deep menus stay inside the window.
- **perf**: Autosaves and plugin snapshots happen off the interface thread, so saving never stutters the app.
