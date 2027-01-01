/* ── Glossary: plain-language meanings for the words music software takes for granted ──
   One entry per term, written for someone who has never opened a DAW. Each meaning
   says what the thing is, accurately, in everyday words; it doesn't dumb the idea
   down and it doesn't assume the reader already knows a neighbouring term.

   <Term> (src/components/Term.tsx) looks words up here, so a meaning is written once
   and reads the same on every page of the site. Keys are lower case; `aka` lists
   other spellings that should resolve to the same entry. */

export type GlossaryEntry = {
  /** The name shown at the top of the tooltip. */
  term: string;
  /** One or two short sentences. */
  meaning: string;
  aka?: string[];
};

export const GLOSSARY: Record<string, GlossaryEntry> = {
  daw: {
    term: "DAW",
    meaning: "Short for digital audio workstation: an app for recording, writing, arranging and mixing music on a computer. Aestra is one.",
  },
  playback: {
    term: "Playback",
    meaning: "When Aestra plays your music, from wherever the playhead is.",
  },
  playhead: {
    term: "Playhead",
    meaning: "The line showing where you currently are in your song. It moves while the music plays.",
  },
  transport: {
    term: "Transport",
    meaning: "The controls that move through your song: play, stop and record, the same idea as the buttons on a tape or media player.",
  },
  tempo: {
    term: "Tempo",
    meaning: "How fast the music goes, counted in beats per minute (BPM). 120 BPM means two beats every second.",
    aka: ["bpm"],
  },
  bar: {
    term: "Bar",
    meaning: "A short, repeating group of beats that music is counted in. In most songs a bar is four beats: one, two, three, four.",
    aka: ["bars", "measure"],
  },
  "time signature": {
    term: "Time signature",
    meaning: "How many beats make one bar. 4/4 means four beats to a bar, which is what most pop, hip hop and dance music uses.",
  },
  track: {
    term: "Track",
    meaning: "One horizontal row in your song that holds one part, such as the drums, the bass or a vocal. A song is built from many tracks played together.",
    aka: ["tracks"],
  },
  clip: {
    term: "Clip",
    meaning: "A block on a track that holds a piece of sound or a set of notes. You move, copy and trim clips to build the song.",
    aka: ["clips"],
  },
  pattern: {
    term: "Pattern",
    meaning: "A reusable block of notes, like a drum beat or a chord progression. Edit the pattern once and every copy of it changes too.",
    aka: ["patterns"],
  },
  sample: {
    term: "Sample",
    meaning: "A recorded sound saved as a file, such as a single drum hit, a vocal phrase or a loop, ready to place in your song.",
    aka: ["samples"],
  },
  waveform: {
    term: "Waveform",
    meaning: "A picture of a sound: taller shapes are louder, flat lines are quiet. It lets you see where things happen without listening.",
  },
  arrangement: {
    term: "Arrangement",
    meaning: "The order in which the parts of a song play out over time: intro, verse, chorus and so on.",
  },
  mute: {
    term: "Mute",
    meaning: "Silences a track without deleting it, so you can hear the song without that part.",
  },
  solo: {
    term: "Solo",
    meaning: "Plays only this track (and any others you solo) and silences the rest, so you can listen to one part on its own.",
  },
  "record-arm": {
    term: "Record-arm",
    meaning: "Marks a track as the one that will capture sound when you press record. Tracks that aren't armed are left alone.",
    aka: ["record arm", "arm"],
  },
  "count-in": {
    term: "Count-in",
    meaning: "A few clicks before recording starts, so you can get the timing in your head before you play.",
  },
  metronome: {
    term: "Metronome",
    meaning: "A steady click on every beat that helps you play in time.",
  },
  "loop record": {
    term: "Loop record",
    meaning: "Records the same section over and over, keeping every pass, so you can play a part several times and choose the best one.",
  },
  take: {
    term: "Take",
    meaning: "One recorded attempt at a part. Recording a line three times gives you three takes to choose from.",
    aka: ["takes"],
  },
  snap: {
    term: "Snap",
    meaning: "Makes things you place or move jump to the nearest line of the grid, so they start exactly on a beat or bar.",
  },
  grid: {
    term: "Grid",
    meaning: "The evenly spaced lines behind your song that mark bars and beats, like lines on music paper.",
  },
  quantization: {
    term: "Quantization",
    meaning: "Automatically lining notes up with a musical grid, so slightly early or late notes land exactly on the beat.",
    aka: ["quantize", "quantise"],
  },
  velocity: {
    term: "Velocity",
    meaning: "How hard a note is played. Higher velocity usually means louder and brighter, the way a piano key sounds when struck harder.",
  },
  routing: {
    term: "Routing",
    meaning: "Deciding where audio goes: which track feeds which mixer channel, and on to the speakers.",
  },
  mixer: {
    term: "Mixer",
    meaning: "Where you balance your tracks: how loud each one is, where it sits from left to right, and which effects it goes through.",
  },
  "piano roll": {
    term: "Piano roll",
    meaning: "An editor for notes. Pitch runs up the side like a piano keyboard and time runs across, so each note is a bar you can draw, move or stretch.",
  },
  octave: {
    term: "Octave",
    meaning: "The distance from one note to the next one with the same name, higher or lower: twelve keys on a piano.",
    aka: ["octaves"],
  },
  "step sequencer": {
    term: "Step sequencer",
    meaning: "A grid of buttons, one per step of a beat. Turn a step on and that sound plays there. It's the quickest way to program drums.",
  },
  "reference track": {
    term: "Reference track",
    meaning: "A finished song you admire, played next to your own mix so you can compare how they sound.",
  },
  mix: {
    term: "Mix",
    meaning: "The balance of all your tracks together: their volumes, positions and effects. Also the act of setting that balance.",
  },
  automation: {
    term: "Automation",
    meaning: "Changes you draw over time, such as a volume that rises in the chorus, which Aestra then plays back for you.",
  },
  plugin: {
    term: "Plugin",
    meaning: "A separate instrument or effect that loads inside Aestra, from Aestra itself or from another developer.",
    aka: ["plugins"],
  },
  effect: {
    term: "Effect",
    meaning: "Something that changes a sound as it passes through, such as echo (delay), room sound (reverb) or tone shaping (EQ).",
    aka: ["effects"],
  },
  dsp: {
    term: "DSP",
    meaning: "Digital signal processing: the maths your computer does to play, mix and process sound.",
  },
  "dsp load": {
    term: "DSP load",
    meaning: "How much of the time your computer has for sound it is using right now. Near 100%, it can't keep up and the audio breaks up.",
  },
  meter: {
    term: "Meter",
    meaning: "A live display of how loud the sound is. It helps you catch sound that is too quiet or loud enough to distort.",
    aka: ["level meter"],
  },
  "sample rate": {
    term: "Sample rate",
    meaning: "How many times per second a sound is measured to store it digitally. 44.1 kHz, the CD standard, is 44,100 times a second.",
    aka: ["khz"],
  },
  mono: {
    term: "Mono",
    meaning: "Sound stored as a single channel, so it's the same in both speakers. Stereo has two channels, left and right.",
  },
  stereo: {
    term: "Stereo",
    meaning: "Sound with two channels, left and right, so things can sit at different places between your speakers.",
  },
};

const INDEX: Record<string, string> = Object.fromEntries(
  Object.entries(GLOSSARY).flatMap(([key, e]) => [[key, key], ...(e.aka ?? []).map((a) => [a, key])]),
);

/** Finds the entry for a term or one of its other spellings, ignoring case. */
export const lookup = (word: string): GlossaryEntry | undefined => {
  const key = INDEX[word.trim().toLowerCase()];
  return key ? GLOSSARY[key] : undefined;
};
