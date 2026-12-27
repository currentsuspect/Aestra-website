import type { GuideContent } from "../types";

export default {
  end: "Your own instruments and effects working inside Aestra.",
  need: "Plugins in **VST3** or **CLAP** format, made for the system you use and already installed. Support for them is still new. The ones tested most are Surge XT, Vital, Dexed, TAL-NoiseMaker, Airwindows and LSP.",
  sections: [
    {
      id: "find",
      title: "Find them",
      blocks: [
        { steps: [
          "Open the **Plugins** tab in the browser on the left. Aestra looks for plugins by itself when it starts.",
          "Use the search, or the filters: **FX** for effects, **Inst** for instruments, and **VST3** or **CLAP** for the format.",
          "If you installed one while Aestra was open, press **Scan**.",
        ] },
        { shot: { src: "plugins", w: 1060, h: 406, alt: "The Plugins tab beside the mixer, where the list for adding an effect is open.", caption: "Number 4 is the list you get when you add an effect in the mixer.", pins: [[252, 25], [252, 150], [178, 108], [566, 56]] } },
        { p: "Aestra looks in these folders:" },
        { keys: [
          ["Windows", "`C:\\Program Files\\Common Files\\VST3` and `C:\\Program Files\\Common Files\\CLAP`"],
          ["Linux", "`/usr/lib/vst3`, `/usr/lib/clap`, the same two in `/usr/local/lib`, and `.vst3` and `.clap` in your home folder"],
        ] },
      ],
    },
    {
      id: "instrument",
      title: "Play an instrument plugin",
      blocks: [
        { steps: [
          "In Arsenal, press **+ Add a sound** and choose **MIDI**. A new row appears.",
          "Drag the instrument from the **Plugins** tab onto that row.",
          "If Aestra asks **Allow third-party plugin?**, that is because it isn't in one of the system's plugin folders. Allow it if you know where it came from.",
          "Play it with [your keyboard](/docs/play-notes), or press `F7` and [write notes](/docs/piano-roll).",
        ] },
        { note: "Drop the plugin on the row itself. In beta.1, dropping it on the empty space below replaces the sound of the row you had selected. `Ctrl+Z` takes it back." },
      ],
    },
    {
      id: "effect",
      title: "Add an effect",
      blocks: [
        { steps: [
          "Press `F3` to open the [mixer](/docs/mixer).",
          "On the channel you want to change, press **+ insert**.",
          "Choose an effect. Aestra's own are first. `Tab` or **Browse everything** shows your plugins too.",
        ] },
      ],
    },
    {
      id: "stops",
      title: "If a plugin stops working",
      blocks: [
        { p: "Aestra runs plugins outside itself, so one that crashes shouldn't take your song with it. In beta.1 nothing on the screen tells you. You notice because the sound changes or goes quiet." },
        { steps: [
          "Choose **File**, then **Save as…**, and save under a new name, so your last good file stays as it was.",
          "Close Aestra and open the song again. The plugin starts fresh.",
          "If it stops again, take it out and tell me which one it was, from the [Recovery page](/recovery).",
        ] },
        { next: "Aestra tells you which plugin stopped, and a **Restart** button brings it back with its last saved settings." },
      ],
    },
  ],
  fixes: [
    ["My plugin isn't in the list", "Check that it is VST3 or CLAP. The older VST2 format, which is a **.dll** file on Windows, doesn't load. Then check the folders above and press **Scan**."],
    ["Aestra says it couldn't load it", "The message gives the reason. Most often it was made for another system, or it needs its own app or licence first."],
    ["A synth I just added sounds out of tune with the rest", "In beta.1 a plugin you add can play too high until the song is opened again. Save, then open the song again. The fix is planned for beta.2."],
    ["A note keeps sounding", "Press **Stop**. Then click on Aestra, outside the plugin's window, before you play from the computer keyboard. [More about this](/docs/play-notes#plugin-windows)."],
    ["The sound crackles when I add plugins", "Choose a bigger [Buffer](/docs/sound-setup#buffer)."],
  ],
} satisfies GuideContent;
