import type { GuideContent } from "../types";

export default {
  end: "A two bar drum beat, playing in a loop and placed at the start of a song.",
  need: "Three drum sounds on your computer: a kick, a hat and a snare or clap. The beta doesn't come with a sound library, so use your own files. WAV, MP3 and FLAC all work. You can also open the demo song from the **File** menu: its sounds then show in the browser under **Packs**.",
  sections: [
    {
      id: "find-your-sounds",
      title: "Show Aestra your sounds",
      blocks: [
        { steps: [
          "Press **Arsenal** at the top. This is the [[step sequencer]], where beats are made. A new project has one row, **Sampler 1**, and one [[pattern]], two [[bar|bars]] long.",
          "On the left, open the **Sounds** tab. Press the small place button under the search box and choose **+ Add a folder…**, then **Choose a Folder…**",
          "Go to the folder that holds your sounds and press **Add to Places**. It stays in that menu from now on.",
          "Click a sound to hear it.",
        ] },
      ],
    },
    {
      id: "load-and-switch-on",
      title: "Make the beat",
      blocks: [
        { steps: [
          "Drag your kick from the browser onto **Sampler 1**. You can also drag it straight from a folder on your computer.",
          "Drag the hat and the snare onto the empty space below. Each one gets a row of its own.",
          "Click steps to switch them on. Each step is a quarter of a beat, and the numbers above them count the beats. Start with the kick on steps 1, 9, 17 and 25 and the snare on 5, 13, 21 and 29. Put the hat on every second step.",
          "Press `Space`. The pattern plays in a loop, and you can keep changing it while it plays.",
          "Set the speed: double-click the number under **TEMPO**, type a new one and press `Enter`.",
        ] },
        { shot: { src: "arsenal", w: 1366, h: 520, alt: "Arsenal with a kick, a hat, a snare and a keys sound, each on its own row of 32 steps.", caption: "The browser on the left, one row for each sound, and the steps. Steps that are on are white.", pins: [[262, 252], [262, 476], [572, 252], [28, 90], [296, 68]] } },
        { note: "Clicking a step that is on switches it off. `Ctrl+Z` takes back anything." },
      ],
    },
    {
      id: "place",
      title: "Put it in a song",
      blocks: [
        { steps: [
          "Press **Place in timeline**. Aestra tells you where it went, such as bar 1 on Track 1.",
          "Press **Timeline** at the top. Your pattern is there as a [[clip]].",
          "Click the clip, then press `Ctrl+D` to add a copy right after it. Do it a few times.",
          "Press `Ctrl+S` and [save your song](/docs/save-and-versions).",
        ] },
        { p: "Every copy is the same pattern. Change it in Arsenal and all of them change." },
      ],
    },
    {
      id: "more-sounds",
      title: "Add something to play notes on",
      blocks: [
        { p: "Press **+ Add a sound** below the rows:" },
        { keys: [
          ["**Sampler**", "One sound on steps. Good for drums."],
          ["**808**", "One sound that also plays higher and lower notes, with slides. Load a bass sound into it."],
          ["**MIDI**", "Notes and chords. Drag an instrument from the **Plugins** tab onto its row. See [Use your plugins](/docs/plugins)."],
          ["**Audio**", "One longer recording or loop."],
        ] },
        { p: "Next: [write melodies and chords](/docs/piano-roll)." },
      ],
    },
  ],
  fixes: [
    ["The browser says Nothing here yet", "It is looking in a folder with no sounds. Press the place button under the search box and add the folder where yours are."],
    ["Nothing plays when I press Space", "Check that steps are switched on, that no row has **M** lit, and that no other row has **S** lit. Then try [Test sound](/docs/sound-setup#choose-device)."],
    ["I dropped a sound on the wrong row and it replaced what was there", "Press `Ctrl+Z`, then drop it on the empty space below the rows."],
    ["I want another row with the same sound", "Click the row and press `Ctrl+D`. `Ctrl+Shift+D` copies its notes as well."],
    ["I want to delete a row", "Right-click it and choose **Delete unit**. Aestra calls each row a unit."],
  ],
} satisfies GuideContent;
