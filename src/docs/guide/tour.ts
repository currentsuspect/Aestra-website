import type { Shot } from "./types";

/* The first look at the app on /docs: one real screenshot, with a number on each part. */

export const TOUR_SHOT: Shot = {
  src: "overview",
  w: 1366,
  h: 738,
  alt: "The whole Aestra window, with a short song on the Timeline and nine numbered parts.",
  caption: "The pictures in this guide are from the first beta, so a few buttons look different in yours.",
  pins: [[512, 28], [132, 40], [246, 420], [452, 103], [1290, 176], [374, 262], [884, 318], [1036, 68], [1118, 46]],
};

export const TOUR: { title: string; body: string }[] = [
  { title: "Arsenal, Timeline and Audition", body: "The three places you work. Arsenal is for [beats](/docs/first-beat), the Timeline is for the [whole song](/docs/timeline), and Audition is for listening to it." },
  { title: "Play, Stop and Record", body: "`Space` plays and stops. Beside them are where you are in the song, its [[tempo]] and its key." },
  { title: "The browser", body: "Your sounds, your [[pattern|patterns]] and your [plugins](/docs/plugins). Click a sound to hear it, and drag it to where you want it." },
  { title: "Tools and snap", body: "Select, draw, split and mute, and [four more](/docs/timeline#more-tools). [[snap|Snap]] decides what your clips line up with." },
  { title: "The ruler", body: "Counts [[bar|bars]]. Click it to move to another place in the song." },
  { title: "Tracks", body: "One row for each part. **M** silences it, **S** plays only that one, and **R** gets it ready to [record](/docs/recording)." },
  { title: "Clips", body: "Your song is made of these blocks. The patterns here come from Arsenal, and the other two are recorded sounds." },
  { title: "Panels", body: "Open the [mixer](/docs/mixer), Arsenal or the [piano roll](/docs/piano-roll) on top of what you are doing." },
  { title: "Output", body: "Shows the sound leaving Aestra. If it moves and you hear nothing, look at your [speakers](/docs/sound-setup)." },
];
