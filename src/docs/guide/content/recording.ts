import type { GuideContent } from "../types";

export default {
  end: "A [[take]] of your voice, your instrument or the notes you play, in time with your song.",
  need: "For sound: a microphone or an audio interface, chosen as **Input** in [Settings, Audio](/docs/sound-setup#choose-device). Wear headphones, so the microphone doesn't pick up the song.",
  sections: [
    {
      id: "record",
      title: "Record a take",
      blocks: [
        { steps: [
          "On the Timeline, press **+ Track** at the top right. A new track appears under the others.",
          "Press **R** on that track. It turns red, which means this track will record. This is called [[record-arm|arming]] it.",
          "Click the ruler where you want to begin.",
          "Press the round **Record** button at the top. Nothing is recorded yet; Aestra is only ready.",
          "Press `Space`. The song plays and your take is recorded.",
          "Press `Space` again to stop. Your take is on the track as a clip named **Take 1**.",
        ] },
        { shot: { src: "record", w: 1366, h: 420, alt: "Recording on Track 4 while the song plays. The R on the track and the Record button are red.", pins: [[1270, 103], [474, 344], [560, 178], [132, 38], [50, 38]] } },
      ],
    },
    {
      id: "notes",
      title: "Record the notes you play",
      blocks: [
        { steps: [
          "In Arsenal, click the row you want to play. It needs a sound or an [instrument](/docs/plugins).",
          "Press **Timeline** at the top, and click the ruler where you want to begin.",
          "Press the round **Record** button. Point at it to read what it will record.",
          "Press `Space` and play, on your [computer keyboard or a MIDI keyboard](/docs/play-notes).",
          "Press `Space` again to stop. Your notes are a clip on the Timeline. Double-click it to change them.",
        ] },
        { p: "If a track has **R** on as well, one take records both." },
      ],
    },
    {
      id: "in-time",
      title: "Help with timing",
      blocks: [
        { keys: [
          ["**Count-in**", "A few clicks before recording starts."],
          ["The metronome, beside **Loop record**", "A click on every beat while you play."],
          ["**Loop record**", "Records the looped part again and again and keeps every pass."],
          ["**Punch**", "Keeps only what you record inside the loop. Right-drag on the ruler to set it, and start playing a little before."],
        ] },
        { p: "All four are under **RECORD** at the top." },
      ],
    },
    {
      id: "hear-yourself",
      title: "Hear yourself while you record",
      blocks: [
        { p: "Right-click **R** on the track to turn input monitoring on. Use headphones for this. With speakers the microphone hears itself and it can howl." },
        { p: "If your voice comes back late, choose a smaller [Buffer](/docs/sound-setup#buffer)." },
      ],
    },
    {
      id: "files",
      title: "Where the recording is",
      blocks: [
        { p: "Every take is a sound file in **Recordings**, inside your **Aestra** folder in Documents. If you delete the clip, `Ctrl+Z` brings it back." },
      ],
    },
  ],
  fixes: [
    ["I pressed Record and nothing happened", "Press `Space` as well. **Record** gets Aestra ready, and playing starts it."],
    ["The song played, but there is no clip", "Aestra tells you why when you stop. For sound, check that **R** was red on a track, and that **Input** is set in **Settings…**, then **Audio**. For notes, check that the row you selected has a sound loaded."],
    ["The take is there but it is silent", "The wrong input is chosen, or the microphone is muted by a switch or by your system. Try another **Input**."],
    ["I can hear the song in my recording", "The microphone heard your speakers. Use headphones."],
  ],
} satisfies GuideContent;
