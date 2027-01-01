import type { GuideContent } from "../types";

export default {
  end: "A melody or chords you drew yourself, playing with your beat.",
  need: "A row in Arsenal that can play notes: a sampler with a melodic sound, or a **MIDI** row with an [instrument plugin](/docs/plugins).",
  sections: [
    {
      id: "open",
      title: "Open it",
      blocks: [
        { steps: [
          "In Arsenal, click the row you want to write for.",
          "Press `F7`. You can also right-click the row and choose **Open in piano roll**, or double-click a pattern clip on the Timeline.",
          "The name next to the pattern shows whose notes you are writing. Press it to switch to another sound.",
        ] },
        { shot: { src: "piano-roll", w: 1104, h: 652, alt: "The piano roll with a C minor chord in the first bar and an A flat chord in the second, with velocity lines below.", caption: "Time runs across and pitch runs up. Notes from your other sounds show behind, faintly.", pins: [[315, 22], [478, 22], [50, 275], [82, 565], [1074, 62]] } },
        { legend: [
          "Whose notes these are.",
          "**Draw**, **Select** and **Erase**.",
          "The keyboard. Higher notes are higher up.",
          "Lanes for **Velocity**, **Chance**, **Ratchet** and **Pan**.",
          "Settings for the notes you selected, and ideas from Muse.",
        ] },
      ],
    },
    {
      id: "write",
      title: "Write notes",
      blocks: [
        { steps: [
          "With **Draw** on, click an empty spot to place a note. Keep holding and drag to put it somewhere else.",
          "For a chord, place more notes above it at the same time.",
          "Drag a note to move it. Drag its right edge to change how long it lasts. The next note you place is as long as that one.",
          "Right-click a note to erase it.",
          "Press `Space` to listen while you work.",
        ] },
        { p: "To change a note of another sound, hold `Alt` and click its faint note. You are then writing for that sound." },
        { p: "If you click a note first, the next one you draw copies its velocity, pan, chance and ratchet." },
        { p: "Aestra reads what you wrote and shows its guess for the chord and the scale at the top, such as **Cm** and **C minor?**. In each bar, the rows that belong to its chord are tinted. The question mark means it is only a guess." },
      ],
    },
    {
      id: "shape",
      title: "Make it feel played",
      blocks: [
        { keys: [
          ["**Velocity**", "How hard the note is played. Drag its line in the lane below, or hold `Alt` over the note and turn the wheel."],
          ["**Chance**", "How often the note plays. At 50% it plays about half of the time."],
          ["**Ratchet**", "Splits one note into two, three or four quick ones."],
          ["**Pan**", "Moves the note to the left or right."],
        ] },
        { p: "Hold `Ctrl` and drag a box to select many notes. `Ctrl+D` repeats them, `Up` and `Down` change their pitch, and `Shift+Up` jumps an [[octave]]. Press `F1` to see every shortcut inside the piano roll." },
      ],
    },
    {
      id: "muse",
      title: "Ideas from Muse",
      blocks: [
        { p: "When you pause, Muse can suggest what comes next. `Tab` shows the first idea and `Esc` leaves it. Nothing is added unless you accept it. If you'd rather write alone, press **Off** next to **Muse**." },
      ],
    },
  ],
  fixes: [
    ["F7 opens the notes of another sound", "Pick the right one from the menu next to the pattern name."],
    ["Notes jump to the grid when I move them", "That is [[snap]]. Hold `Alt` while you drag to place a note freely."],
    ["I see notes but hear nothing", "Check that the row has a sound or an instrument loaded, and that it isn't muted. If you are playing on the keyboard, read [Play notes yourself](/docs/play-notes#computer-keyboard)."],
    ["The steps in Arsenal are gone and I see lines there now", "That row holds notes of different pitches, so Arsenal shows them as lines. Double-click them to edit."],
  ],
} satisfies GuideContent;
