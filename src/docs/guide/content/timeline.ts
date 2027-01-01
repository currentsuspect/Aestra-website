import type { GuideContent } from "../types";

export default {
  end: "Your loop turned into a song, with parts that come in, change and stop.",
  need: "At least one [[clip]] on the Timeline. [Your first beat](/docs/first-beat) shows how to put one there.",
  sections: [
    {
      id: "look",
      title: "What you are looking at",
      blocks: [
        { shot: { src: "timeline", w: 1366, h: 360, alt: "The Timeline with four copies of a pattern on the first track and two sounds on tracks below.", caption: "From the first beta. Yours has four more tools beside these.", pins: [[332, 85], [530, 85], [460, 193], [610, 150], [374, 262]] } },
        { legend: [
          "Tools: **Select**, **Draw**, **Split** and **Mute**, then [four more](/docs/timeline#more-tools).",
          "**SNAP** sets what clips jump to: a bar, a beat, or smaller. **None** lets you place them anywhere.",
          "The ruler counts [[bar|bars]]. Click it to move the [[playhead]].",
          "The loop. This part repeats while you play.",
          "Each [[track]] has **M** for [[mute]], **S** for [[solo]] and **R** for [recording](/docs/recording).",
        ] },
      ],
    },
    {
      id: "arrange",
      title: "Arrange your clips",
      blocks: [
        { steps: [
          "Press `1` for **Select**, then click a clip.",
          "Drag it to move it, along the song or to another track.",
          "Press `Ctrl+D` to add a copy right after it.",
          "Drag the right edge of a pattern clip to make it repeat for longer. It grows by whole repeats. Hold `Alt` to stop anywhere.",
          "Press `3` for **Split** and click a clip to cut it at the grid. Press `1` when you are done.",
          "Drag a sound from the browser onto the empty space under your tracks. It gets a track of its own. Files from a folder on your computer work too, several at once.",
        ] },
        { note: "Right-clicking a clip deletes it straight away. `Ctrl+Z` brings it back. The menu for a clip is behind the small lines at its top left corner." },
        { p: "That menu has **Open in piano roll**, **Cut**, **Copy**, **Duplicate**, **Mute**, **Bounce in Place**, **Make unique** and **Delete clip**." },
      ],
    },
    {
      id: "change-one",
      title: "Change one copy and leave the others",
      blocks: [
        { p: "Copies of a pattern stay the same as each other. To make one different:" },
        { steps: [
          "Open the menu at the clip's top left corner and choose **Make unique**.",
          "Double-click the clip and change its notes. The other copies keep theirs.",
        ] },
        { p: "A simple song can come from this alone: copy your beat eight times, make the last copy unique, and take the kick out of it." },
      ],
    },
    {
      id: "loop-and-view",
      title: "Loop a part, zoom and move around",
      blocks: [
        { keys: [
          ["Right-drag on the ruler", "Set the part that loops. Click the ruler outside it to clear it."],
          ["`Ctrl`+wheel", "Zoom in and out. The wheel over the ruler does the same."],
          ["`Shift`+wheel", "Move sideways."],
          ["`Alt`+wheel", "Make tracks taller or shorter."],
          ["**Fit song**", "Show the whole song at once."],
          ["`M`", "Add a marker at the playhead. `Alt+Left` and `Alt+Right` jump between markers."],
        ] },
      ],
    },
    {
      id: "more-tools",
      title: "Stretch, repeat, slide and erase",
      blocks: [
        { keys: [
          ["`5` **Stretch**", "Drag the end of an audio clip to make it longer or shorter. With **Keep pitch** on, it doesn't get higher or lower."],
          ["`6` **Brush**", "Drag a clip along its track to repeat it."],
          ["`7` **Slip**", "Drag inside a clip to move its sound. The clip stays where it is."],
          ["`8` **Erase**", "Click or drag over clips to remove them."],
        ] },
        { p: "Press `1` to go back to **Select**." },
      ],
    },
    {
      id: "loops",
      title: "Loops that fit your song",
      blocks: [
        { p: "Drop a loop on the Timeline and it takes your song's [[tempo]]. Change the tempo later and it follows, at the same pitch. Aestra knows a file is a loop when its name or the file itself says the tempo, such as \"drums 92 bpm\", and it is a whole number of beats long." },
      ],
    },
    {
      id: "move-a-part",
      title: "Move or copy a whole part",
      blocks: [
        { steps: [
          "Right-drag on the ruler over the part, such as your chorus.",
          "Press `Ctrl+C` to copy everything in it, on every track. `Ctrl+X` cuts it.",
          "Right-drag again where you want it to go, and press `Ctrl+V`.",
        ] },
        { p: "Right-click inside the part for **Add time**, **Clear clips here** and **Delete time**. Automation and markers aren't copied." },
      ],
    },
  ],
  fixes: [
    ["A clip disappeared when I right-clicked it", "Right-click deletes. Press `Ctrl+Z`."],
    ["Clips won't go where I want", "Change **SNAP** at the top to something smaller, or to **None**."],
    ["I changed one clip and all of them changed", "They share one pattern. Press `Ctrl+Z`, then use **Make unique** first."],
    ["The letters and numbers don't work", "Click an empty part of the Timeline first, so it is listening to your keyboard."],
  ],
} satisfies GuideContent;
