import type { GuideContent } from "../types";

export default {
  end: "Your loop turned into a song, with parts that come in, change and stop.",
  need: "At least one [[clip]] on the Timeline. [Your first beat](/docs/first-beat) shows how to put one there.",
  sections: [
    {
      id: "look",
      title: "What you are looking at",
      blocks: [
        { shot: { src: "timeline", w: 1366, h: 360, alt: "The Timeline with four copies of a pattern on the first track and two sounds on tracks below.", pins: [[332, 85], [530, 85], [460, 193], [610, 150], [374, 262]] } },
        { legend: [
          "Tools: **Select**, **Draw**, **Split** and **Mute**. The name of the one you are using is beside them.",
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
          "Drag a sound from the browser onto the empty space under your tracks. It gets a track of its own.",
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
          ["Right-drag on the ruler", "Set the part that loops. A plain right-click on the ruler clears it."],
          ["`Ctrl`+wheel", "Zoom in and out. The wheel over the ruler does the same."],
          ["`Shift`+wheel", "Move sideways."],
          ["`Alt`+wheel", "Make tracks taller or shorter."],
          ["**Fit song**", "Show the whole song at once."],
          ["`M`", "Add a marker at the playhead. `Alt+Left` and `Alt+Right` jump between markers."],
        ] },
      ],
    },
    {
      id: "beta2",
      title: "Four more tools",
      blocks: [
        { next: "The tools at the top also have **Stretch**, **Brush**, **Slip** and **Erase**, and loops follow the tempo of your song. If you don't see them, you have beta.1." },
      ],
    },
  ],
  fixes: [
    ["I made a pattern clip longer, split it, and the second half is silent", "That is a mistake in beta.1. Press `Ctrl+Z`, put the clip back to its first length, repeat it with `Ctrl+D`, and split one of the copies."],
    ["A clip disappeared when I right-clicked it", "Right-click deletes. Press `Ctrl+Z`."],
    ["Clips won't go where I want", "Change **SNAP** at the top to something smaller, or to **None**."],
    ["I changed one clip and all of them changed", "They share one pattern. Press `Ctrl+Z`, then use **Make unique** first."],
    ["The letters and numbers don't work", "Click an empty part of the Timeline first, so it is listening to your keyboard."],
  ],
} satisfies GuideContent;
