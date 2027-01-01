import type { GuideContent } from "../types";

export default {
  end: "A balance where you can hear every part, with effects where you want them.",
  sections: [
    {
      id: "open",
      title: "Open the mixer",
      blocks: [
        { p: "Press `F3`. Every sound in Arsenal and every audio track has a channel here, and all of them end in **MASTER** on the right." },
        { shot: { src: "mixer", w: 800, h: 402, alt: "The mixer while a song plays: a channel for each sound, the effects on the first one, and the master channel on the right." } },
      ],
    },
    {
      id: "balance",
      title: "Set the levels",
      blocks: [
        { steps: [
          "Play your song and pull every fader down a little, so there is room.",
          "Bring up the most important part first, often the drums or the voice.",
          "Bring up the others one at a time until you can hear each one without it covering the first.",
          "Use the round control above the fader to move a sound to the left or right. Keep the kick and the bass in the middle.",
          "Watch **PEAK** under **MASTER**. Keep it below 0, so the loudest moments don't distort.",
        ] },
        { keys: [
          ["**M**", "[[mute|Mutes]] the channel."],
          ["**S**", "Plays only this channel, called [[solo]]."],
          ["**IN**", "Lets you hear the microphone or instrument plugged into this channel."],
          ["**Wide**, **Normal**, **Narrow**", "How much space each channel takes on the screen."],
        ] },
      ],
    },
    {
      id: "effects",
      title: "Add effects",
      blocks: [
        { steps: [
          "Press **+ insert** on a channel. Type to search, or choose from the list.",
          "Click its name on the channel to open its window. Change things while the song plays.",
          "Compare with and without it: the round power button beside its name under **Inserts** switches it off and on. Aestra's own effects also have one at the top right of their window.",
        ] },
        { p: "Good first ones:" },
        { keys: [
          ["**Aestra EQ**", "Makes some pitches louder or quieter. Turn down the low end of everything except the kick and the bass."],
          ["**Aestra Compressor**", "Brings loud and quiet moments closer together. Useful on a voice."],
          ["**Aestra Delay**", "Echoes."],
          ["**Aestra Limit**", "Put it last on **MASTER** to stop peaks from going over."],
        ] },
      ],
    },
    {
      id: "automate",
      title: "Make a knob move by itself",
      blocks: [
        { p: "Right-click a knob on one of Aestra's own effects and choose **Automate**. A lane opens under the track on the Timeline, and you draw how the knob moves during the song. Right-click the knob again for **Show automation** and **Clear automation**. Effects on **MASTER** and other makers' plugins can't do this yet." },
      ],
    },
    {
      id: "master",
      title: "Read the numbers on MASTER",
      blocks: [
        { keys: [
          ["**INT**", "How loud the song has been on average, in LUFS, the unit streaming services use."],
          ["**SHORT**", "How loud the last few seconds were."],
          ["**PEAK**", "The loudest single moment."],
          ["**CORRELATION**", "Near +1 means it will still sound right on one speaker, such as a phone. Below 0, some of it may vanish there."],
        ] },
      ],
    },
  ],
  fixes: [
    ["I can't find a channel", "There may be more of them than fit. Drag the strip of colours at the top of the mixer, or choose **Narrow**."],
    ["I changed a fader and nothing happened", "You may be on another part's channel. Press **S** on it to hear which sound it is."],
    ["It sounds distorted", "Look at **PEAK** under **MASTER**. If it is above 0, turn the channels down, not only **MASTER**."],
  ],
} satisfies GuideContent;
