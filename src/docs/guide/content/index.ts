import type { GuideContent } from "../types";
import install from "./install";
import soundSetup from "./sound-setup";
import firstBeat from "./first-beat";
import pianoRoll from "./piano-roll";
import playNotes from "./play-notes";
import timeline from "./timeline";
import recording from "./recording";
import plugins from "./plugins";
import mixer from "./mixer";
import saveAndVersions from "./save-and-versions";
import exportSong from "./export";
import shortcuts from "./shortcuts";
import troubleshooting from "./troubleshooting";

/** Every written page, by its slug in pages.json. */
export const CONTENT: Record<string, GuideContent> = {
  install,
  "sound-setup": soundSetup,
  "first-beat": firstBeat,
  "piano-roll": pianoRoll,
  "play-notes": playNotes,
  timeline,
  recording,
  plugins,
  mixer,
  "save-and-versions": saveAndVersions,
  export: exportSong,
  shortcuts,
  troubleshooting,
};
