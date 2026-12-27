import type { GuideContent } from "../types";

export default {
  end: "A finished file you can send to anyone or upload.",
  need: "A song that is [saved](/docs/save-and-versions). In beta.1 the export of an unsaved song starts in Aestra's own folder, where it is hard to find.",
  sections: [
    {
      id: "export",
      title: "Export the whole song",
      blocks: [
        { steps: [
          "Choose **File**, then **Export**, then **Audio…**",
          "Keep **Full song** and **One file**.",
          "Check the name, and where it goes. The button next to the name says which folder it is. Press it to choose another.",
          "Choose the format. The table below helps.",
          "Press **Export**. When it is done Aestra shows where the file is.",
        ] },
        { shot: { src: "export", w: 562, h: 394, alt: "The Export window with choices for what to export, where to put it, and the format." } },
      ],
    },
    {
      id: "format",
      title: "Which format",
      blocks: [
        { keys: [
          ["**WAV**, 24-bit", "Full quality, big file. For uploading to a distributor, or for more work later."],
          ["**FLAC**", "Full quality, smaller file."],
          ["**MP3**", "A small file for sending in a chat."],
        ] },
        { p: "The next menu sets loudness. **As mixed** changes nothing. The numbers, such as -14 LUFS, turn the whole song up or down to that level. Leave it on **As mixed** if you aren't sure." },
        { p: "**Tail** adds seconds at the end, so echoes and reverb can fade out." },
      ],
    },
    {
      id: "stems",
      title: "One file for each part",
      blocks: [
        { p: "Someone who mixes your song will ask for stems, which are the parts as separate files. Choose **Stems + master** in place of **One file**. You get one WAV for each channel in the [mixer](/docs/mixer), named after it, and one for the whole song." },
        { p: "To export only a piece, choose **Loop** for the part that loops on the Timeline, or **Selection** for the clips you selected." },
      ],
    },
    {
      id: "midi",
      title: "Export notes as MIDI",
      blocks: [
        { p: "Choose **File**, then **Export**, then **Selected pattern as MIDI…** to take the notes of one pattern to another program." },
      ],
    },
  ],
  fixes: [
    ["I can't find the file", "It is beside your project, named after it with **_Export** at the end. If the song was never saved, save it and export again."],
    ["The end is cut off", "Make **Tail** longer."],
    ["The file is silent or a part is missing", "Look for a track or channel that is muted, or for one with **S** lit. Then listen to the song on the Timeline from the start."],
    ["It is quieter than other songs", "Finished songs have been through mastering. Put **Aestra Limit** on **MASTER** and raise it a little, or ask someone who masters."],
  ],
} satisfies GuideContent;
