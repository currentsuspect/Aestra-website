import type { GuideContent } from "../types";

export default {
  end: "The keys for the things you do most.",
  need: "Letters only work as shortcuts where Aestra isn't using them to play notes. `Caps Lock` turns [typed notes](/docs/play-notes) on and off. The ones marked with a star need typed notes off.",
  sections: [
    {
      id: "everywhere",
      title: "Everywhere",
      blocks: [
        { keys: [
          ["`Space`", "Play and stop"],
          ["`R` *", "Get ready to record"],
          ["`Ctrl+S`", "Save"],
          ["`Ctrl+Z`", "Undo"],
          ["`Ctrl+Y` or `Ctrl+Shift+Z`", "Redo"],
          ["`Ctrl+H`", "Versions"],
          ["`F3`", "Open or close the mixer"],
          ["`F4`", "Show or hide the browser"],
          ["`F6`", "Open or close Arsenal"],
          ["`F7`", "Open or close the piano roll"],
          ["`F12`", "Performance numbers"],
          ["`Caps Lock`", "Typed notes on or off"],
          ["`Shift+Up` `Shift+Down`", "Typed notes an octave up or down"],
        ] },
      ],
    },
    {
      id: "timeline",
      title: "On the Timeline",
      blocks: [
        { keys: [
          ["`1` `2` `3` `4`", "Select, Draw, Split, Mute"],
          ["`5` `6` `7` `8`", "Stretch, Brush, Slip, Erase"],
          ["`Ctrl+D`", "Duplicate the clip right after itself"],
          ["`Ctrl+X` `Ctrl+C` `Ctrl+V`", "Cut, copy, paste. With a part marked on the ruler, everything in it"],
          ["`Ctrl+A`", "Select every clip"],
          ["`Delete`", "Delete the selected clips"],
          ["`Enter`", "Open the selected clip"],
          ["`Left` `Right`", "Nudge the selected clips. Hold `Shift` for smaller steps"],
          ["`A`", "Show the automation of the selected track"],
          ["`M`", "Add a marker"],
          ["`Alt+Left` `Alt+Right`", "Previous or next marker"],
          ["`Alt`+click a clip", "Mute it"],
          ["`Ctrl`+wheel", "Zoom"],
          ["`Shift`+wheel", "Move sideways"],
          ["`Alt`+wheel", "Track height"],
        ] },
      ],
    },
    {
      id: "arsenal",
      title: "In Arsenal",
      blocks: [
        { keys: [
          ["`Ctrl+D`", "Duplicate the selected steps, or the selected row"],
          ["`Ctrl+Shift+D`", "Duplicate the row with its notes"],
        ] },
      ],
    },
    {
      id: "piano-roll",
      title: "In the piano roll",
      blocks: [
        { p: "Press `F1` in the piano roll to see this list there." },
        { keys: [
          ["Drag", "Draw a note, and keep dragging for its length"],
          ["`Shift`+drag", "Paint a run of notes"],
          ["`Ctrl`+drag", "Select with a box, whichever tool you use"],
          ["`Alt`+drag", "Copy the selected notes"],
          ["`Alt`+click a faint note", "Write for the sound it belongs to"],
          ["Hold `Alt`", "Ignore snap while dragging"],
          ["`Alt`+wheel", "Change velocity under the pointer"],
          ["Right-click", "Erase"],
          ["`Q`", "Line up note starts with the grid"],
          ["`Ctrl+G` `Ctrl+Shift+G`", "Join notes, or split them by the grid"],
          ["`Ctrl+L`", "Stretch notes until they touch"],
          ["`Ctrl+D`", "Repeat the selection"],
          ["`Left` `Right`", "Move by the grid"],
          ["`Up` `Down`", "Change pitch"],
          ["`Shift+Left` `Shift+Right`", "Change length by the grid"],
          ["`Shift+Up` `Shift+Down`", "Jump an octave"],
          ["`Tab`", "Show an idea from Muse"],
        ] },
      ],
    },
  ],
} satisfies GuideContent;
