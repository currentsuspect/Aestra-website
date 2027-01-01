import type { GuideContent } from "../types";

export default {
  end: "Your computer keyboard, or a MIDI keyboard, playing the sound you selected.",
  sections: [
    {
      id: "computer-keyboard",
      title: "With your computer keyboard",
      blocks: [
        { steps: [
          "In Arsenal, click the row you want to play.",
          "Look under **KEY** at the top. If it says **C3** or another note, typed notes are on. If it says **Off**, press `Caps Lock`.",
          "Play. The bottom row of letters is one [[octave]] and the top row is the next one up.",
        ] },
        { keys: [
          ["`Z` `X` `C` `V` `B` `N` `M`", "White keys of the lower octave: C, D, E, F, G, A, B."],
          ["`S` `D` `G` `H` `J`", "Black keys of the lower octave."],
          ["`Q` `W` `E` `R` `T` `Y` `U`", "White keys of the octave above. `I`, `O` and `P` carry on upwards."],
          ["`2` `3` `5` `6` `7`", "Black keys of the octave above. `9` and `0` carry on upwards."],
          ["`Shift+Up` `Shift+Down`", "Move the whole keyboard an octave up or down."],
          ["`Caps Lock`", "Turn typed notes off, so letters work as shortcuts again. Press it again to turn them on."],
        ] },
        { note: "When the piano roll is open the layout is different: `A` `S` `D` `F` `G` `H` `J` `K` `L` are the white keys, `W` `E` `T` `Y` `U` `O` `P` the black ones, and `Z` and `X` change the octave." },
      ],
    },
    {
      id: "midi-keyboard",
      title: "With a MIDI keyboard",
      blocks: [
        { steps: [
          "Plug it in. Aestra opens every MIDI keyboard it finds, and looks again when you connect one later. There is nothing to set up.",
          "In Arsenal, click the row you want to play.",
          "Play. You don't have to press Play first.",
        ] },
      ],
    },
    {
      id: "plugin-windows",
      title: "When a plugin's window is open",
      blocks: [
        { p: "Some synths, Vital for example, listen to your computer keyboard themselves while their window is in front. Your letters then play that synth, whichever row is selected. Click on Aestra, outside the plugin's window, to play the row you chose." },
      ],
    },
    {
      id: "record",
      title: "Keep what you play",
      blocks: [
        { p: "Aestra can record your notes and put them on the Timeline as a clip. See [Record the notes you play](/docs/recording#notes)." },
      ],
    },
  ],
  fixes: [
    ["I play and hear nothing", "Check that the right row is selected, that it has a sound or an instrument, and that it isn't muted. Then try [Test sound](/docs/sound-setup#choose-device)."],
    ["The letters do something else, such as adding markers", "Typed notes are off. Press `Caps Lock` until you see a note name under **KEY**."],
    ["A note won't stop", "Press **Stop** at the top."],
    ["Notes arrive late", "Choose a smaller **Buffer** in **Settings…**, then **Audio**. See [First start and sound](/docs/sound-setup#buffer)."],
  ],
} satisfies GuideContent;
