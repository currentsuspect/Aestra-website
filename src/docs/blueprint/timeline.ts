import type { BlueprintFigure } from "./types";

/* The Timeline, from the ep01 session capture (public/sessions/timeline-ep01-<theme>.png,
   1366 x 738, one per theme; the layout is identical across themes). Rectangles were
   measured on the capture. Explanations describe what this capture shows and what the
   changelog says each control does; nothing here describes a feature that isn't shipped. */
export const TIMELINE: BlueprintFigure = {
  id: "timeline",
  view: "Timeline",
  src: (variant) => `/sessions/timeline-ep01-${variant}`,
  width: 1366,
  height: 738,
  alt: "Aestra's Timeline drawn as a blueprint: the menu and view switcher along the top, the transport bar, the library on the left, track headers, and twelve tracks of clips.",
  intro: {
    title: "The Timeline",
    body: [
      "This is where a song comes together. Each row is a [[track]], time runs from left to right, and the coloured blocks are the pieces of music on each track.",
      "Choose any outlined part of the screen to see what it does.",
    ],
  },
  parts: [
    {
      id: "views",
      index: "001",
      title: "Views",
      rect: [529, 4, 310, 25],
      body: [
        "Aestra has three main places to work, and this switch moves between them.",
        "The Arsenal is a [[step sequencer]] you play, for building beats and patterns. The Timeline is where you lay those parts out into a whole song. Audition is a place to listen to your [[mix]] and compare it with a [[reference track]].",
      ],
      related: ["clips", "library"],
      guides: [{ title: "Arsenal" }, { title: "Making your first beat" }],
    },
    {
      id: "transport",
      index: "002",
      title: "Play, stop and record",
      rect: [6, 36, 122, 48],
      body: [
        "The [[transport]] buttons. Play starts [[playback]] from the [[playhead]], stop halts it, and the red button records onto any track that is [[record-arm|armed]].",
        "Space starts and stops playback without reaching for the mouse.",
      ],
      related: ["position", "record", "ruler"],
      guides: [{ title: "Recording audio" }, { title: "Keyboard shortcuts" }],
    },
    {
      id: "position",
      index: "003",
      title: "Position and tempo",
      rect: [142, 36, 302, 48],
      body: [
        "Position shows where the playhead is, counted in [[bar|bars]] and beats (1.1.1 is the very start), with the time in minutes and seconds beside it.",
        "[[tempo|Tempo]] sets how fast the song plays, in beats per minute, and the [[time signature]] beside it says how many beats make a bar. This song runs at 64 BPM in 4/4.",
      ],
      related: ["transport", "ruler"],
      guides: [{ title: "Creating your first project" }],
    },
    {
      id: "record",
      index: "004",
      title: "Recording options",
      rect: [664, 36, 244, 48],
      body: [
        "How recording behaves. [[count-in|Count-in]] clicks you in before recording starts. [[loop record|Loop record]] keeps recording the same section, so you can play a part several times and keep the best [[take]]. The last button turns the [[metronome]] on and off.",
      ],
      related: ["transport", "headers"],
      guides: [{ title: "Recording audio" }],
    },
    {
      id: "panels",
      index: "005",
      title: "Panels",
      rect: [920, 36, 120, 48],
      body: [
        "Buttons that open Aestra's other panels next to the Timeline, such as the [[mixer]] and the [[piano roll]], so you can work on a part without leaving your song.",
      ],
      related: ["output", "clips"],
      guides: [{ title: "Mixer" }, { title: "Piano Roll" }],
    },
    {
      id: "output",
      index: "006",
      title: "Output and DSP load",
      rect: [1134, 36, 226, 48],
      body: [
        "OUTPUT is a [[meter]] for everything you hear: the sound leaving Aestra for your speakers or headphones.",
        "[[dsp load|DSP]] shows how hard your computer is working to make that sound. It turns amber when your computer is busy and red before the audio would break up. Here it's low, so your computer has plenty of room to spare.",
      ],
      related: ["panels", "transport"],
      guides: [{ title: "Audio configuration" }, { title: "Troubleshooting" }],
    },
    {
      id: "library",
      index: "007",
      title: "Library",
      rect: [0, 90, 260, 648],
      body: [
        "Your sounds, ready to use. The tabs switch between Sounds, Patterns and [[plugin|Plugins]], and the search box looks through all of them.",
        "Pick a [[sample]] to hear it before you use it. The panel at the bottom tells you about it: this one lasts 1 second, at a [[sample rate]] of 44.1 kHz, in [[mono]]. Drag it onto a track to use it in your song.",
      ],
      related: ["clips", "views"],
      guides: [{ title: "Working with samples" }],
    },
    {
      id: "tools",
      index: "008",
      title: "Tools and snap",
      rect: [266, 90, 310, 28],
      body: [
        "The tools decide what a click does on the Timeline: select, draw and the others in the group. The one in use is lit and named beside them; here it's Draw.",
        "[[snap|Snap]] makes clips land on the [[grid]]. Set to Bar, anything you place or move lines up with the start of a bar.",
      ],
      related: ["clips", "ruler"],
      guides: [{ title: "Arranging a track" }],
    },
    {
      id: "overview",
      index: "009",
      title: "Overview",
      rect: [469, 118, 888, 22],
      body: [
        "A small map of the whole song. The box marks the part you can see right now, so you always know where you are in a long [[arrangement]].",
      ],
      related: ["ruler", "clips"],
    },
    {
      id: "ruler",
      index: "010",
      title: "Ruler and playhead",
      rect: [469, 140, 888, 46],
      body: [
        "The numbers count the [[bar|bars]] of your song, and the ticks between them are beats.",
        "The marker at bar 1 is the [[playhead]]: the line showing where you are in the song. It's the same line in the Timeline, the piano roll and the Arsenal.",
      ],
      related: ["position", "transport", "overview"],
    },
    {
      id: "headers",
      index: "011",
      title: "Track headers",
      rect: [262, 186, 207, 552],
      body: [
        "One header for each [[track]]: its number, its name, and what it holds (audio, or notes from a [[pattern]]). The coloured edge matches the track's clips.",
        "M [[mute|mutes]] the track, S [[solo|solos]] it, and R [[record-arm|arms]] it for recording.",
      ],
      related: ["clips", "record"],
      guides: [{ title: "Mixer" }],
    },
    {
      id: "clips",
      index: "012",
      title: "Clips",
      rect: [470, 186, 886, 552],
      body: [
        "Each coloured block is a [[clip]]: a piece of music sitting on its track at the moment it plays. Its name runs along the top.",
        "Audio clips show a [[waveform]], like the vocal on track 9. Pattern clips show notes as short lines, like the piano on track 10. Move, copy and trim clips to build the song.",
      ],
      related: ["headers", "tools", "library"],
      guides: [{ title: "Arranging a track" }, { title: "Making your first beat" }],
    },
  ],
};
