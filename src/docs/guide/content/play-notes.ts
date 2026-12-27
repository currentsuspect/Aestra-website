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
          "Press `Space` once to start, and again to stop. In beta.1 typed notes stay silent until the song has played once.",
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
          "Press `Space` once to start and again to stop, as above, then play.",
        ] },
      ],
    },
    {
      id: "plugin-windows",
      title: "When a plugin's window is open",
      blocks: [
        { p: "Some synths, Vital for example, listen to your computer keyboard themselves while their window is in front. In beta.1 a note can then keep sounding until you press **Stop**. Click on Aestra, outside the plugin's window, before you play notes from the computer keyboard." },
      ],
    },
  ],
  fixes: [
    ["I play and hear nothing", "Press `Space` once so the song runs, then try again. After pressing **Stop** twice you need to do it again. Also check that the right row is selected and not muted."],
    ["The letters do something else, such as adding markers", "Typed notes are off. Press `Caps Lock` until you see a note name under **KEY**."],
    ["A note won't stop", "Press **Stop** at the top, then click on Aestra outside the plugin's window before you play again."],
    ["Notes arrive late", "Choose a smaller **Buffer** in **Settings…**, then **Audio**. See [First start and sound](/docs/sound-setup#buffer)."],
  ],
} satisfies GuideContent;
